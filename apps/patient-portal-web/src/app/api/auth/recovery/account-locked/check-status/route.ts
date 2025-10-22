import { NextRequest, NextResponse } from 'next/server';
import { db } from '../../../../../../../lib/db';
import { failedLoginAttempts } from '../../../../../../../lib/schema';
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

    const lockoutRecord = await db.query.failedLoginAttempts.findFirst({
      where: eq(failedLoginAttempts.healthId, healthId),
    });

    if (!lockoutRecord) {
      return NextResponse.json({
        locked: false,
        message: 'No lockout record found',
      });
    }

    const now = new Date();
    
    if (lockoutRecord.lockedUntil && lockoutRecord.lockedUntil > now) {
      const minutesRemaining = Math.ceil((lockoutRecord.lockedUntil.getTime() - now.getTime()) / 60000);
      
      return NextResponse.json({
        locked: true,
        lockedUntil: lockoutRecord.lockedUntil.toISOString(),
        minutesRemaining,
        failedAttempts: lockoutRecord.failedAttempts,
      });
    }

    await db
      .update(failedLoginAttempts)
      .set({
        failedAttempts: 0,
        lockedUntil: null,
        updatedAt: now,
      })
      .where(eq(failedLoginAttempts.id, lockoutRecord.id));

    return NextResponse.json({
      locked: false,
      message: 'Lockout period expired, account unlocked',
    });
  } catch (error) {
    console.error('Check lockout status error:', error);
    return NextResponse.json(
      { error: 'An error occurred while checking lockout status' },
      { status: 500 }
    );
  }
}
