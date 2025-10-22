import { NextRequest, NextResponse } from "next/server";
import { db } from "../../../../../lib/db";
import { users, credentials } from "../../../../../lib/schema";
import { sql } from "drizzle-orm";

/**
 * Admin endpoint to fix accounts with mfa_enabled=true but no MFA credentials
 * This is a one-time cleanup script to fix data inconsistency issues
 */
export async function POST(req: NextRequest) {
  try {
    // Find all users with mfa_enabled=true
    const usersWithMfaEnabled = await db.execute(sql`
      SELECT user_id FROM users WHERE mfa_enabled = true
    `);

    if (usersWithMfaEnabled.rows.length === 0) {
      return NextResponse.json({
        success: true,
        message: "No users with MFA enabled found",
        fixed: 0,
      });
    }

    let fixedCount = 0;

    // Check each user for MFA credentials
    for (const userRow of usersWithMfaEnabled.rows) {
      const userId = (userRow as any).user_id;

      // Check if user has any MFA credentials
      const mfaCredentials = await db.execute(sql`
        SELECT credential_id FROM credentials 
        WHERE user_id = ${userId}::uuid 
        AND credential_type IN ('totp', 'sms', 'email')
        LIMIT 1
      `);

      // If no MFA credentials found, disable MFA for this user
      if (mfaCredentials.rows.length === 0) {
        await db.execute(sql`
          UPDATE users SET mfa_enabled = false WHERE user_id = ${userId}::uuid
        `);
        fixedCount++;
        console.log(`Fixed MFA for user ${userId} - disabled MFA (no credentials found)`);
      }
    }

    return NextResponse.json({
      success: true,
      message: `Fixed ${fixedCount} accounts with misconfigured MFA`,
      totalChecked: usersWithMfaEnabled.rows.length,
      fixed: fixedCount,
    });
  } catch (error) {
    console.error("MFA fix error:", error);
    return NextResponse.json(
      { 
        success: false, 
        error: error instanceof Error ? error.message : "Failed to fix MFA accounts" 
      },
      { status: 500 }
    );
  }
}
