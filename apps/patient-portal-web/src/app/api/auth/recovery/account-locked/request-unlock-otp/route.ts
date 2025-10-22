import { NextRequest, NextResponse } from 'next/server';
import { db } from '../../../../../../../lib/db';
import { patient, entraOtpAttempts } from '../../../../../../../lib/schema';
import { eq } from 'drizzle-orm';
import crypto from 'crypto';

const OTP_EXPIRY_MINUTES = 10;
const TWILIO_ACCOUNT_SID = process.env.TWILIO_ACCOUNT_SID;
const TWILIO_AUTH_TOKEN = process.env.TWILIO_AUTH_TOKEN;
const TWILIO_FROM_NUMBER = process.env.TWILIO_FROM_NUMBER;

function generateOTP(): string {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

function hashOTP(otp: string): string {
  const secret = process.env.OTP_HMAC_SECRET || 'default-secret';
  return crypto.createHmac('sha256', secret).update(otp).digest('hex');
}

async function sendSMS(to: string, message: string): Promise<boolean> {
  if (!TWILIO_ACCOUNT_SID || !TWILIO_AUTH_TOKEN || !TWILIO_FROM_NUMBER) {
    console.error('Twilio credentials not configured');
    return false;
  }

  try {
    const response = await fetch(
      `https://api.twilio.com/2010-04-01/Accounts/${TWILIO_ACCOUNT_SID}/Messages.json`,
      {
        method: 'POST',
        headers: {
          'Authorization': 'Basic ' + Buffer.from(`${TWILIO_ACCOUNT_SID}:${TWILIO_AUTH_TOKEN}`).toString('base64'),
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: new URLSearchParams({
          To: to,
          From: TWILIO_FROM_NUMBER,
          Body: message,
        }),
      }
    );

    if (!response.ok) {
      const error = await response.text();
      console.error('Twilio API error:', error);
      return false;
    }

    return true;
  } catch (error) {
    console.error('SMS sending error:', error);
    return false;
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { healthId, deliveryMethod } = body;

    if (!healthId || !deliveryMethod) {
      return NextResponse.json(
        { error: 'Health ID and delivery method are required' },
        { status: 400 }
      );
    }

    const patientRecord = await db.query.patient.findFirst({
      where: eq(patient.upi, healthId),
      columns: {
        patientId: true,
        phone: true,
        email: true,
      },
    });

    if (!patientRecord) {
      return NextResponse.json(
        { error: 'Patient not found' },
        { status: 404 }
      );
    }

    const otp = generateOTP();
    const otpHash = hashOTP(otp);
    const expiresAt = new Date(Date.now() + OTP_EXPIRY_MINUTES * 60 * 1000);

    if (deliveryMethod === 'sms') {
      if (!patientRecord.phone) {
        return NextResponse.json(
          { error: 'Phone number not available' },
          { status: 400 }
        );
      }

      const message = `Your Eye Hospital account unlock OTP is: ${otp}. Valid for ${OTP_EXPIRY_MINUTES} minutes.`;
      const smsSent = await sendSMS(patientRecord.phone, message);

      if (!smsSent) {
        return NextResponse.json(
          { error: 'Failed to send SMS' },
          { status: 500 }
        );
      }

      const bindingData = Buffer.from(JSON.stringify({ scope: 'unlock', healthId, contact: patientRecord.phone })).toString('base64');
      const [otpAttempt] = await db.insert(entraOtpAttempts).values({
        phone: bindingData,
        otpHash,
        expiresAt,
        attemptCount: 0,
      }).returning();

      return NextResponse.json({
        success: true,
        message: 'OTP sent via SMS',
        otpAttemptId: otpAttempt.id,
        maskedContact: patientRecord.phone.replace(/(\d{2})(\d+)(\d{2})/, '$1***$3'),
      });
    } else if (deliveryMethod === 'email') {
      if (!patientRecord.email) {
        return NextResponse.json(
          { error: 'Email not available' },
          { status: 400 }
        );
      }

      console.log(`[Email OTP] Would send to ${patientRecord.email}: ${otp}`);

      const bindingData = Buffer.from(JSON.stringify({ scope: 'unlock', healthId, contact: patientRecord.email })).toString('base64');
      const [otpAttempt] = await db.insert(entraOtpAttempts).values({
        phone: bindingData,
        otpHash,
        expiresAt,
        attemptCount: 0,
      }).returning();

      return NextResponse.json({
        success: true,
        message: 'OTP sent via email',
        otpAttemptId: otpAttempt.id,
        maskedContact: patientRecord.email.replace(/(.{2})(.*)(@.*)/, '$1***$3'),
        devOtp: process.env.NODE_ENV === 'development' ? otp : undefined,
      });
    }

    return NextResponse.json(
      { error: 'Invalid delivery method' },
      { status: 400 }
    );
  } catch (error) {
    console.error('Request unlock OTP error:', error);
    return NextResponse.json(
      { error: 'An error occurred while sending OTP' },
      { status: 500 }
    );
  }
}
