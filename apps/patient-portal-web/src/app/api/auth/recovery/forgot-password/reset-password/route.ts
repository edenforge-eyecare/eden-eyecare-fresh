import { NextRequest, NextResponse } from 'next/server';
import { db } from '../../../../../../../lib/db';
import { patient, users, credentials, failedLoginAttempts, entraOtpAttempts } from '../../../../../../../lib/schema';
import { eq, and, gt } from 'drizzle-orm';
import { hash } from '@node-rs/argon2';
import crypto from 'crypto';

const ARGON2_PEPPER = process.env.ARGON2_PEPPER || 'default-pepper';

async function hashPassword(password: string): Promise<{ hash: string; salt: string }> {
  const salt = crypto.randomBytes(16).toString('hex');
  const pepperedPassword = password + ARGON2_PEPPER;
  const passwordHash = await hash(pepperedPassword, {
    memoryCost: 19456,
    timeCost: 2,
    outputLen: 32,
    parallelism: 1,
  });

  return { hash: passwordHash, salt };
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { patientId, healthId, newPassword, resetToken } = body;

    if (!patientId || !healthId || !newPassword || !resetToken) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      );
    }

    if (newPassword.length < 8) {
      return NextResponse.json(
        { error: 'Password must be at least 8 characters long' },
        { status: 400 }
      );
    }

    const resetTokenHash = crypto.createHash('sha256').update(resetToken).digest('hex');
    const now = new Date();

    const tokenRecord = await db.query.entraOtpAttempts.findFirst({
      where: and(
        eq(entraOtpAttempts.phone, `reset_${patientId}`),
        eq(entraOtpAttempts.otpHash, resetTokenHash),
        gt(entraOtpAttempts.expiresAt, now)
      ),
    });

    if (!tokenRecord) {
      return NextResponse.json(
        { error: 'Invalid or expired reset token' },
        { status: 400 }
      );
    }

    const patientRecord = await db.query.patient.findFirst({
      where: eq(patient.patientId, patientId),
      columns: {
        patientId: true,
        upi: true,
      },
    });

    if (!patientRecord || patientRecord.upi !== healthId) {
      return NextResponse.json(
        { error: 'Invalid patient information' },
        { status: 400 }
      );
    }

    const userRecord = await db.query.users.findFirst({
      where: eq(users.patientId, patientId),
    });

    if (!userRecord) {
      return NextResponse.json(
        { error: 'User account not found' },
        { status: 404 }
      );
    }

    const { hash: passwordHash, salt } = await hashPassword(newPassword);

    const existingCredential = await db.query.credentials.findFirst({
      where: eq(credentials.userId, userRecord.userId),
    });

    if (existingCredential) {
      await db
        .update(credentials)
        .set({
          passwordHash,
          passwordSalt: salt,
          lastUsedAt: new Date(),
        })
        .where(eq(credentials.credentialId, existingCredential.credentialId));
    } else {
      await db.insert(credentials).values({
        userId: userRecord.userId,
        credentialType: 'password',
        passwordHash,
        passwordSalt: salt,
      });
    }

    await db
      .delete(failedLoginAttempts)
      .where(eq(failedLoginAttempts.healthId, healthId));

    return NextResponse.json({
      success: true,
      message: 'Password reset successfully',
    });
  } catch (error) {
    console.error('Reset password error:', error);
    return NextResponse.json(
      { error: 'An error occurred while resetting password' },
      { status: 500 }
    );
  }
}
