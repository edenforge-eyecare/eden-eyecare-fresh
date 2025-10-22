import { NextRequest, NextResponse } from 'next/server';
import { db } from '../../../../../../../lib/db';
import { patient } from '../../../../../../../lib/schema';
import { eq, and } from 'drizzle-orm';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { contactType, contactValue, dateOfBirth } = body;

    if (!contactType || !contactValue || !dateOfBirth) {
      return NextResponse.json(
        { error: 'Contact type, contact value, and date of birth are required' },
        { status: 400 }
      );
    }

    const dob = new Date(dateOfBirth);

    let patientRecord;
    if (contactType === 'phone') {
      patientRecord = await db.query.patient.findFirst({
        where: and(
          eq(patient.phone, contactValue),
          eq(patient.dob, dob)
        ),
        columns: {
          patientId: true,
          upi: true,
          phone: true,
          email: true,
          fullName: true,
        },
      });
    } else if (contactType === 'email') {
      patientRecord = await db.query.patient.findFirst({
        where: and(
          eq(patient.email, contactValue),
          eq(patient.dob, dob)
        ),
        columns: {
          patientId: true,
          upi: true,
          phone: true,
          email: true,
          fullName: true,
        },
      });
    }

    if (!patientRecord) {
      return NextResponse.json(
        { error: 'No matching patient found with the provided information' },
        { status: 404 }
      );
    }

    if (!patientRecord.upi) {
      return NextResponse.json(
        { error: 'Patient does not have a Health ID assigned' },
        { status: 404 }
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
      hasEmail,
      hasPhone,
      maskedEmail,
      maskedPhone,
    });
  } catch (error) {
    console.error('Identity verification error:', error);
    return NextResponse.json(
      { error: 'An error occurred during identity verification' },
      { status: 500 }
    );
  }
}
