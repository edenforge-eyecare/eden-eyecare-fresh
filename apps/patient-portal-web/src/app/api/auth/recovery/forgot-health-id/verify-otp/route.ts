import { NextRequest, NextResponse } from 'next/server';
import { db } from '../../../../../../../lib/db';
import { patient, entraOtpAttempts } from '../../../../../../../lib/schema';
import { eq, and, gt, desc } from 'drizzle-orm';
import crypto from 'crypto';

const MAX_OTP_ATTEMPTS = 3;

function hashOTP(otp: string): string {
  const secret = process.env.OTP_HMAC_SECRET || 'default-secret';
  return crypto.createHmac('sha256', secret).update(otp).digest('hex');
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { patientId, otp, otpAttemptId } = body;

    if (!patientId || !otp || !otpAttemptId) {
      return NextResponse.json(
        { error: 'Patient ID, OTP, and OTP attempt ID are required' },
        { status: 400 }
      );
    }

    const otpHash = hashOTP(otp);
    const now = new Date();

    const otpRecord = await db.query.entraOtpAttempts.findFirst({
      where: and(
        eq(entraOtpAttempts.id, otpAttemptId),
        eq(entraOtpAttempts.otpHash, otpHash),
        gt(entraOtpAttempts.expiresAt, now)
      ),
    });

    if (otpRecord) {
      try {
        const bindingData = JSON.parse(Buffer.from(otpRecord.phone, 'base64').toString('utf-8'));
        if (bindingData.scope !== 'healthid' || bindingData.patientId !== patientId) {
          return NextResponse.json(
            { error: 'Invalid OTP attempt' },
            { status: 400 }
          );
        }
      } catch {
        return NextResponse.json(
          { error: 'Invalid OTP attempt' },
          { status: 400 }
        );
      }
    }

    if (!otpRecord) {
      const existingOtpRecord = await db.query.entraOtpAttempts.findFirst({
        where: eq(entraOtpAttempts.id, otpAttemptId),
      });

      if (existingOtpRecord) {
        const newAttemptCount = (existingOtpRecord.attemptCount || 0) + 1;

        await db
          .update(entraOtpAttempts)
          .set({ attemptCount: newAttemptCount })
          .where(eq(entraOtpAttempts.id, existingOtpRecord.id));

        if (newAttemptCount >= MAX_OTP_ATTEMPTS) {
          return NextResponse.json(
            { 
              error: 'Maximum OTP attempts exceeded',
              maxAttemptsReached: true,
            },
            { status: 429 }
          );
        }

        return NextResponse.json(
          { 
            error: 'Invalid or expired OTP',
            attemptsRemaining: MAX_OTP_ATTEMPTS - newAttemptCount,
          },
          { status: 400 }
        );
      }

      return NextResponse.json(
        { error: 'Invalid or expired OTP' },
        { status: 400 }
      );
    }

    if ((otpRecord.attemptCount || 0) >= MAX_OTP_ATTEMPTS) {
      return NextResponse.json(
        { 
          error: 'Maximum OTP attempts exceeded',
          maxAttemptsReached: true,
        },
        { status: 429 }
      );
    }

    await db
      .update(entraOtpAttempts)
      .set({ verifiedAt: now })
      .where(eq(entraOtpAttempts.id, otpRecord.id));

    const patientRecord = await db.query.patient.findFirst({
      where: eq(patient.patientId, patientId),
      columns: {
        upi: true,
        fullName: true,
      },
    });

    if (!patientRecord || !patientRecord.upi) {
      return NextResponse.json(
        { error: 'Health ID not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      healthId: patientRecord.upi,
      patientName: patientRecord.fullName,
    });
  } catch (error) {
    console.error('Verify OTP error:', error);
    return NextResponse.json(
      { error: 'An error occurred during OTP verification' },
      { status: 500 }
    );
  }
}
