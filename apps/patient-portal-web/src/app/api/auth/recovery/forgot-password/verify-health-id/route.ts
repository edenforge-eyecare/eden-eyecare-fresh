import { NextRequest, NextResponse } from 'next/server';
import { db } from '../../../../../../../lib/db';
import { patient, failedLoginAttempts } from '../../../../../../../lib/schema';
import { eq } from 'drizzle-orm';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { healthId } = body;

    if (!healthId) {
      return NextResponse.json(
        { error: 'Health ID is required' },
        { status: 400 }
      );
    }

    const patientRecord = await db.query.patient.findFirst({
      where: eq(patient.upi, healthId),
      columns: {
        patientId: true,
        upi: true,
        phone: true,
        email: true,
        fullName: true,
      },
    });

    if (!patientRecord) {
      return NextResponse.json(
        { error: 'Health ID not found' },
        { status: 404 }
      );
    }

    const lockoutRecord = await db.query.failedLoginAttempts.findFirst({
      where: eq(failedLoginAttempts.healthId, healthId),
    });

    const now = new Date();
    if (lockoutRecord && lockoutRecord.lockedUntil && lockoutRecord.lockedUntil > now) {
      const minutesRemaining = Math.ceil((lockoutRecord.lockedUntil.getTime() - now.getTime()) / 60000);
      return NextResponse.json(
        {
          error: 'Account is locked',
          locked: true,
          minutesRemaining,
          lockedUntil: lockoutRecord.lockedUntil.toISOString(),
        },
        { status: 423 }
      );
    }

    const hasEmail = !!patientRecord.email;
    const hasPhone = !!patientRecord.phone;

    if (!hasEmail && !hasPhone) {
      return NextResponse.json(
        {
          success: false,
          noContact: true,
          message: 'No contact information on file',
        },
        { status: 200 }
      );
    }

    const maskedEmail = hasEmail && patientRecord.email
      ? patientRecord.email.replace(/(.{2})(.*)(@.*)/, '$1***$3')
      : null;

    const maskedPhone = hasPhone && patientRecord.phone
      ? patientRecord.phone.replace(/(\d{2})(\d+)(\d{2})/, '$1***$3')
      : null;

    return NextResponse.json({
      success: true,
      patientId: patientRecord.patientId,
      healthId: patientRecord.upi,
      hasEmail,
      hasPhone,
      maskedEmail,
      maskedPhone,
    });
  } catch (error) {
    console.error('Health ID verification error:', error);
    return NextResponse.json(
      { error: 'An error occurred during verification' },
      { status: 500 }
    );
  }
}
