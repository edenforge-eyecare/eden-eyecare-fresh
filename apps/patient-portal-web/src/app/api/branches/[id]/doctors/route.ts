import { NextRequest, NextResponse } from 'next/server';

const APPOINTMENT_SERVICE_URL = process.env.APPOINTMENT_SERVICE_URL || 'http://localhost:8099';

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const response = await fetch(
      `${APPOINTMENT_SERVICE_URL}/api/branch/${params.id}/doctors`,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      }
    );

    const data = await response.json();
    
    if (data.success && data.data) {
      const transformedData = data.data.map((doctor: any) => ({
        doctorId: String(doctor.id),
        doctorName: doctor.fullName,
        specialization: doctor.specialty,
        education: doctor.qualification,
        yearsExperience: doctor.experienceYears,
        consultationFee: doctor.consultationFee,
        photoUrl: doctor.profilePhoto,
      }));
      
      return NextResponse.json({ 
        success: true, 
        data: transformedData 
      }, { status: 200 });
    }
    
    return NextResponse.json(data, { status: response.status });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: 'Failed to fetch doctors' },
      { status: 500 }
    );
  }
}
