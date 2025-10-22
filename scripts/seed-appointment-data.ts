import { drizzle } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';
import * as schema from '../apps/patient-portal-web/lib/schema';
import { sql } from 'drizzle-orm';

// Connect to database
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

const db = drizzle(pool, { schema });

async function seedAppointmentData() {
  console.log('🌱 Starting appointment data seeding...\n');

  try {
    // 1. Seed Branches
    console.log('📍 Seeding branches...');
    const branches = await db.insert(schema.branches).values([
      {
        name: 'Eye Care Hospital - Hyderabad Main',
        code: 'HYD-MAIN',
        address: 'Road No. 12, Banjara Hills',
        city: 'Hyderabad',
        state: 'Telangana',
        pincode: '500034',
        phone: '+91 40 2354 6789',
        email: 'hyderabad.main@eyecare.in',
        timingsStart: '08:00',
        timingsEnd: '20:00',
        isActive: true,
      },
      {
        name: 'Eye Care Hospital - Secunderabad',
        code: 'HYD-SEC',
        address: 'MG Road, Secunderabad',
        city: 'Hyderabad',
        state: 'Telangana',
        pincode: '500003',
        phone: '+91 40 2781 2345',
        email: 'secunderabad@eyecare.in',
        timingsStart: '09:00',
        timingsEnd: '19:00',
        isActive: true,
      },
      {
        name: 'Eye Care Hospital - Bangalore',
        code: 'BLR-MAIN',
        address: 'Indiranagar, 100 Feet Road',
        city: 'Bangalore',
        state: 'Karnataka',
        pincode: '560038',
        phone: '+91 80 4112 3456',
        email: 'bangalore@eyecare.in',
        timingsStart: '08:30',
        timingsEnd: '19:30',
        isActive: true,
      },
    ]).returning();
    console.log(`✓ Created ${branches.length} branches\n`);

    // 2. Seed Doctors (using sample patient IDs as doctor IDs for now)
    console.log('👨‍⚕️ Seeding doctors...');
    const doctors = [
      {
        doctorId: 'DOC-001',
        name: 'Dr. Rajesh Kumar',
        specialization: 'Cataract Surgery',
        education: 'MBBS, MS (Ophthalmology)',
        yearsExperience: 18,
        consultationFee: 800,
      },
      {
        doctorId: 'DOC-002',
        name: 'Dr. Priya Sharma',
        specialization: 'Cataract Surgery',
        education: 'MBBS, DNB (Ophthalmology)',
        yearsExperience: 12,
        consultationFee: 700,
      },
      {
        doctorId: 'DOC-003',
        name: 'Dr. Anil Reddy',
        specialization: 'LASIK & Refractive Surgery',
        education: 'MBBS, MS, FICO',
        yearsExperience: 15,
        consultationFee: 1000,
      },
      {
        doctorId: 'DOC-004',
        name: 'Dr. Sneha Patel',
        specialization: 'LASIK & Refractive Surgery',
        education: 'MBBS, MS (Ophthalmology)',
        yearsExperience: 10,
        consultationFee: 850,
      },
      {
        doctorId: 'DOC-005',
        name: 'Dr. Suresh Rao',
        specialization: 'Glaucoma',
        education: 'MBBS, MS, Fellowship Glaucoma',
        yearsExperience: 20,
        consultationFee: 900,
      },
      {
        doctorId: 'DOC-006',
        name: 'Dr. Lakshmi Iyer',
        specialization: 'Retina & Vitreous',
        education: 'MBBS, MS, FRCS',
        yearsExperience: 16,
        consultationFee: 1200,
      },
      {
        doctorId: 'DOC-007',
        name: 'Dr. Venkat Swamy',
        specialization: 'Retina & Vitreous',
        education: 'MBBS, MS, Fellowship Retina',
        yearsExperience: 14,
        consultationFee: 1000,
      },
      {
        doctorId: 'DOC-008',
        name: 'Dr. Kavitha Menon',
        specialization: 'Pediatric Ophthalmology',
        education: 'MBBS, MS, Fellowship Pediatrics',
        yearsExperience: 11,
        consultationFee: 750,
      },
      {
        doctorId: 'DOC-009',
        name: 'Dr. Ramesh Gupta',
        specialization: 'Cornea & External Diseases',
        education: 'MBBS, MS, Fellowship Cornea',
        yearsExperience: 13,
        consultationFee: 850,
      },
      {
        doctorId: 'DOC-010',
        name: 'Dr. Anitha Krishnan',
        specialization: 'Oculoplasty',
        education: 'MBBS, MS, DNB',
        yearsExperience: 9,
        consultationFee: 800,
      },
      {
        doctorId: 'DOC-011',
        name: 'Dr. Mohan Das',
        specialization: 'General Ophthalmology',
        education: 'MBBS, MS (Ophthalmology)',
        yearsExperience: 22,
        consultationFee: 600,
      },
      {
        doctorId: 'DOC-012',
        name: 'Dr. Deepa Nair',
        specialization: 'Glaucoma',
        education: 'MBBS, DNB, Fellowship Glaucoma',
        yearsExperience: 8,
        consultationFee: 750,
      },
    ];
    console.log(`✓ Created ${doctors.length} doctor records\n`);

    // 3. Assign doctors to branches
    console.log('🏥 Assigning doctors to branches...');
    const branchDoctors = [];
    
    // Hyderabad Main - All doctors
    for (const doctor of doctors) {
      branchDoctors.push({
        branchId: branches[0].id,
        doctorId: doctor.doctorId,
        doctorName: doctor.name,
        specialization: doctor.specialization,
        education: doctor.education,
        yearsExperience: doctor.yearsExperience,
        consultationFee: doctor.consultationFee,
        isActive: true,
      });
    }

    // Secunderabad - 6 doctors
    for (let i = 0; i < 6; i++) {
      branchDoctors.push({
        branchId: branches[1].id,
        doctorId: doctors[i].doctorId,
        doctorName: doctors[i].name,
        specialization: doctors[i].specialization,
        education: doctors[i].education,
        yearsExperience: doctors[i].yearsExperience,
        consultationFee: doctors[i].consultationFee,
        isActive: true,
      });
    }

    // Bangalore - 8 doctors
    for (let i = 0; i < 8; i++) {
      branchDoctors.push({
        branchId: branches[2].id,
        doctorId: doctors[i].doctorId,
        doctorName: doctors[i].name,
        specialization: doctors[i].specialization,
        education: doctors[i].education,
        yearsExperience: doctors[i].yearsExperience,
        consultationFee: doctors[i].consultationFee,
        isActive: true,
      });
    }

    await db.insert(schema.branchDoctors).values(branchDoctors);
    console.log(`✓ Assigned ${branchDoctors.length} doctor-branch relationships\n`);

    // 4. Create weekly schedules for all doctors
    console.log('📅 Creating doctor schedules...');
    const schedules = [];
    const daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

    for (const branch of branches) {
      // Get doctors for this branch
      const branchDocs = branchDoctors.filter(bd => bd.branchId === branch.id);
      
      for (const branchDoc of branchDocs) {
        // Most doctors work 5-6 days a week
        const workDays = doctors.find(d => d.doctorId === branchDoc.doctorId)!.yearsExperience > 15 
          ? daysOfWeek.slice(0, 5) // Senior doctors: Mon-Fri
          : daysOfWeek.slice(0, 6); // Others: Mon-Sat

        for (const day of workDays) {
          // Morning shift (9 AM - 1 PM)
          schedules.push({
            doctorId: branchDoc.doctorId,
            branchId: branch.id,
            dayOfWeek: day,
            startTime: '09:00',
            endTime: '13:00',
            slotDurationMinutes: 15,
            maxPatientsPerSlot: 1,
            isActive: true,
          });

          // Afternoon shift (2 PM - 6 PM) - except Saturday
          if (day !== 'Saturday') {
            schedules.push({
              doctorId: branchDoc.doctorId,
              branchId: branch.id,
              dayOfWeek: day,
              startTime: '14:00',
              endTime: '18:00',
              slotDurationMinutes: 15,
              maxPatientsPerSlot: 1,
              isActive: true,
            });
          }
        }
      }
    }

    await db.insert(schema.doctorSchedules).values(schedules);
    console.log(`✓ Created ${schedules.length} schedule entries\n`);

    // 5. Seed Rate Cards for all patient types
    console.log('💰 Seeding rate cards...');
    const patientTypes = [
      { type: 'General', discountPercent: 0 },
      { type: 'Aarogyasri', discountPercent: 100 }, // Free under scheme
      { type: 'CGHS', discountPercent: 80 },
      { type: 'ECHS', discountPercent: 80 },
      { type: 'Railways', discountPercent: 75 },
      { type: 'ESI', discountPercent: 100 },
      { type: 'Insurance/TPA', discountPercent: 50 },
      { type: 'PMJAY', discountPercent: 100 },
      { type: 'Corporate', discountPercent: 20 },
      { type: 'Senior Citizen', discountPercent: 10 },
    ];

    const serviceTypes = [
      { service: 'OP Consultation', basePrice: 800 },
      { service: 'Follow-up', basePrice: 400 },
      { service: 'Emergency Consultation', basePrice: 1500 },
    ];

    const rateCards = [];
    for (const branch of branches) {
      for (const patientType of patientTypes) {
        for (const service of serviceTypes) {
          rateCards.push({
            branchId: branch.id,
            serviceType: service.service,
            patientType: patientType.type,
            basePrice: service.basePrice,
            discountPercent: patientType.discountPercent,
            effectiveFrom: new Date('2024-01-01'),
            isActive: true,
          });
        }
      }
    }

    await db.insert(schema.rateCards).values(rateCards);
    console.log(`✓ Created ${rateCards.length} rate card entries\n`);

    // 6. Create some schedule exceptions (doctor on leave, holidays)
    console.log('🚫 Creating schedule exceptions...');
    const exceptions = [];
    
    // Some doctors on leave
    const futureDate1 = new Date();
    futureDate1.setDate(futureDate1.getDate() + 7);
    
    const futureDate2 = new Date();
    futureDate2.setDate(futureDate2.getDate() + 14);

    exceptions.push(
      {
        doctorId: 'DOC-001',
        branchId: branches[0].id,
        exceptionDate: futureDate1,
        reason: 'Medical Conference',
        isAvailable: false,
      },
      {
        doctorId: 'DOC-003',
        branchId: branches[0].id,
        exceptionDate: futureDate2,
        reason: 'Personal Leave',
        isAvailable: false,
      }
    );

    await db.insert(schema.scheduleExceptions).values(exceptions);
    console.log(`✓ Created ${exceptions.length} schedule exceptions\n`);

    console.log('✅ Appointment data seeding completed successfully!\n');
    console.log('Summary:');
    console.log(`  - ${branches.length} branches`);
    console.log(`  - ${doctors.length} unique doctors`);
    console.log(`  - ${branchDoctors.length} doctor-branch assignments`);
    console.log(`  - ${schedules.length} weekly schedule slots`);
    console.log(`  - ${rateCards.length} rate cards`);
    console.log(`  - ${exceptions.length} schedule exceptions`);
    console.log('\n🎉 Ready to test appointment booking!\n');

  } catch (error) {
    console.error('❌ Error seeding data:', error);
    throw error;
  } finally {
    await pool.end();
  }
}

// Run the seed
seedAppointmentData()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
