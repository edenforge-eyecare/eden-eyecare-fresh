import { NextRequest, NextResponse } from 'next/server';

const APPOINTMENT_SERVICE_URL = process.env.APPOINTMENT_SERVICE_URL || 'http://localhost:8099';

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { searchParams } = new URL(request.url);
    const body = await request.json();
    
    const response = await fetch(
      `${APPOINTMENT_SERVICE_URL}/api/appointment/${params.id}/reschedule?${searchParams}`,
      {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(body),
      }
    );

    const data = await response.json();
    return NextResponse.json(data, { status: response.status });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: 'Failed to reschedule appointment' },
      { status: 500 }
    );
  }
}
