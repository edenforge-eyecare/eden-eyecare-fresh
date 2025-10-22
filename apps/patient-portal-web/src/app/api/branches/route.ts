import { NextRequest, NextResponse } from 'next/server';

const APPOINTMENT_SERVICE_URL = process.env.APPOINTMENT_SERVICE_URL || 'http://localhost:8099';

export async function GET() {
  try {
    const response = await fetch(`${APPOINTMENT_SERVICE_URL}/api/branch`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    const data = await response.json();
    
    if (data.success && data.data) {
      const transformedBranches = data.data.map((branch: any) => {
        const workingHoursParts = branch.workingHours?.split(' - ') || [];
        return {
          id: branch.id,
          name: branch.branchName,
          address: branch.address,
          city: branch.city,
          phone: branch.phone,
          timingsStart: workingHoursParts[0] || '09:00',
          timingsEnd: workingHoursParts[1] || '18:00',
          availableDoctorsCount: branch.availableDoctorsCount,
          isActive: true,
        };
      });

      return NextResponse.json(
        { success: true, data: transformedBranches },
        { status: 200 }
      );
    }

    return NextResponse.json(data, { status: response.status });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: 'Failed to fetch branches' },
      { status: 500 }
    );
  }
}
