-- Seed data for Eye Hospital Appointment System
-- Run this after: npm run db:push --force

-- ============================================
-- 1. SEED BRANCHES & CAPTURE IDs
-- ============================================
WITH inserted_branches AS (
  INSERT INTO branches (name, code, address, city, state, pincode, phone, email, timings_start, timings_end, is_active) VALUES
  ('Eye Care Hospital - Hyderabad Main', 'HYD-MAIN', 'Road No. 12, Banjara Hills', 'Hyderabad', 'Telangana', '500034', '+91 40 2354 6789', 'hyderabad.main@eyecare.in', '08:00', '20:00', true),
  ('Eye Care Hospital - Secunderabad', 'HYD-SEC', 'MG Road, Secunderabad', 'Hyderabad', 'Telangana', '500003', '+91 40 2781 2345', 'secunderabad@eyecare.in', '09:00', '19:00', true),
  ('Eye Care Hospital - Bangalore', 'BLR-MAIN', 'Indiranagar, 100 Feet Road', 'Bangalore', 'Karnataka', '560038', '+91 80 4112 3456', 'bangalore@eyecare.in', '08:30', '19:30', true)
  RETURNING id, code
)
SELECT * FROM inserted_branches;

-- ============================================
-- 2. SEED BRANCH DOCTORS (using branch codes)
-- ============================================
-- Hyderabad Main Branch - All 12 doctors
INSERT INTO branch_doctors (branch_id, doctor_id, doctor_name, specialization, education, years_experience, consultation_fee, is_active)
SELECT 
    b.id as branch_id,
    doc.doctor_id,
    doc.doctor_name,
    doc.specialization,
    doc.education,
    doc.years_experience,
    doc.consultation_fee,
    doc.is_active
FROM branches b
CROSS JOIN (VALUES
    -- Cataract Surgery
    ('DOC-001', 'Dr. Rajesh Kumar', 'Cataract Surgery', 'MBBS, MS (Ophthalmology)', 18, 800, true),
    ('DOC-002', 'Dr. Priya Sharma', 'Cataract Surgery', 'MBBS, DNB (Ophthalmology)', 12, 700, true),
    -- LASIK & Refractive Surgery
    ('DOC-003', 'Dr. Anil Reddy', 'LASIK & Refractive Surgery', 'MBBS, MS, FICO', 15, 1000, true),
    ('DOC-004', 'Dr. Sneha Patel', 'LASIK & Refractive Surgery', 'MBBS, MS (Ophthalmology)', 10, 850, true),
    -- Glaucoma
    ('DOC-005', 'Dr. Suresh Rao', 'Glaucoma', 'MBBS, MS, Fellowship Glaucoma', 20, 900, true),
    ('DOC-012', 'Dr. Deepa Nair', 'Glaucoma', 'MBBS, DNB, Fellowship Glaucoma', 8, 750, true),
    -- Retina & Vitreous
    ('DOC-006', 'Dr. Lakshmi Iyer', 'Retina & Vitreous', 'MBBS, MS, FRCS', 16, 1200, true),
    ('DOC-007', 'Dr. Venkat Swamy', 'Retina & Vitreous', 'MBBS, MS, Fellowship Retina', 14, 1000, true),
    -- Pediatric Ophthalmology
    ('DOC-008', 'Dr. Kavitha Menon', 'Pediatric Ophthalmology', 'MBBS, MS, Fellowship Pediatrics', 11, 750, true),
    -- Cornea & External Diseases
    ('DOC-009', 'Dr. Ramesh Gupta', 'Cornea & External Diseases', 'MBBS, MS, Fellowship Cornea', 13, 850, true),
    -- Oculoplasty
    ('DOC-010', 'Dr. Anitha Krishnan', 'Oculoplasty', 'MBBS, MS, DNB', 9, 800, true),
    -- General Ophthalmology
    ('DOC-011', 'Dr. Mohan Das', 'General Ophthalmology', 'MBBS, MS (Ophthalmology)', 22, 600, true)
) AS doc(doctor_id, doctor_name, specialization, education, years_experience, consultation_fee, is_active)
WHERE b.code = 'HYD-MAIN';

-- Secunderabad Branch - 6 doctors
INSERT INTO branch_doctors (branch_id, doctor_id, doctor_name, specialization, education, years_experience, consultation_fee, is_active)
SELECT 
    b.id as branch_id,
    doc.doctor_id,
    doc.doctor_name,
    doc.specialization,
    doc.education,
    doc.years_experience,
    doc.consultation_fee,
    doc.is_active
FROM branches b
CROSS JOIN (VALUES
    ('DOC-001', 'Dr. Rajesh Kumar', 'Cataract Surgery', 'MBBS, MS (Ophthalmology)', 18, 800, true),
    ('DOC-003', 'Dr. Anil Reddy', 'LASIK & Refractive Surgery', 'MBBS, MS, FICO', 15, 1000, true),
    ('DOC-005', 'Dr. Suresh Rao', 'Glaucoma', 'MBBS, MS, Fellowship Glaucoma', 20, 900, true),
    ('DOC-006', 'Dr. Lakshmi Iyer', 'Retina & Vitreous', 'MBBS, MS, FRCS', 16, 1200, true),
    ('DOC-008', 'Dr. Kavitha Menon', 'Pediatric Ophthalmology', 'MBBS, MS, Fellowship Pediatrics', 11, 750, true),
    ('DOC-011', 'Dr. Mohan Das', 'General Ophthalmology', 'MBBS, MS (Ophthalmology)', 22, 600, true)
) AS doc(doctor_id, doctor_name, specialization, education, years_experience, consultation_fee, is_active)
WHERE b.code = 'HYD-SEC';

-- Bangalore Branch - 8 doctors
INSERT INTO branch_doctors (branch_id, doctor_id, doctor_name, specialization, education, years_experience, consultation_fee, is_active)
SELECT 
    b.id as branch_id,
    doc.doctor_id,
    doc.doctor_name,
    doc.specialization,
    doc.education,
    doc.years_experience,
    doc.consultation_fee,
    doc.is_active
FROM branches b
CROSS JOIN (VALUES
    ('DOC-001', 'Dr. Rajesh Kumar', 'Cataract Surgery', 'MBBS, MS (Ophthalmology)', 18, 800, true),
    ('DOC-002', 'Dr. Priya Sharma', 'Cataract Surgery', 'MBBS, DNB (Ophthalmology)', 12, 700, true),
    ('DOC-003', 'Dr. Anil Reddy', 'LASIK & Refractive Surgery', 'MBBS, MS, FICO', 15, 1000, true),
    ('DOC-005', 'Dr. Suresh Rao', 'Glaucoma', 'MBBS, MS, Fellowship Glaucoma', 20, 900, true),
    ('DOC-006', 'Dr. Lakshmi Iyer', 'Retina & Vitreous', 'MBBS, MS, FRCS', 16, 1200, true),
    ('DOC-007', 'Dr. Venkat Swamy', 'Retina & Vitreous', 'MBBS, MS, Fellowship Retina', 14, 1000, true),
    ('DOC-009', 'Dr. Ramesh Gupta', 'Cornea & External Diseases', 'MBBS, MS, Fellowship Cornea', 13, 850, true),
    ('DOC-011', 'Dr. Mohan Das', 'General Ophthalmology', 'MBBS, MS (Ophthalmology)', 22, 600, true)
) AS doc(doctor_id, doctor_name, specialization, education, years_experience, consultation_fee, is_active)
WHERE b.code = 'BLR-MAIN';

-- ============================================
-- 3. SEED DOCTOR SCHEDULES (15-minute slots)
-- ============================================
-- Creating schedules for all doctors across all branches
-- Morning: 9 AM - 1 PM (4 hours = 16 slots of 15 min)
-- Afternoon: 2 PM - 6 PM (4 hours = 16 slots of 15 min)
-- Saturday: Only morning shift

INSERT INTO doctor_schedules (doctor_id, branch_id, day_of_week, start_time, end_time, slot_duration_minutes, max_patients_per_slot, is_active)
SELECT 
    bd.doctor_id,
    bd.branch_id,
    days.day,
    CASE 
        WHEN shifts.shift = 'morning' THEN '09:00'
        ELSE '14:00'
    END as start_time,
    CASE 
        WHEN shifts.shift = 'morning' THEN '13:00'
        ELSE '18:00'
    END as end_time,
    15 as slot_duration_minutes,
    1 as max_patients_per_slot,
    true as is_active
FROM 
    branch_doctors bd
CROSS JOIN 
    (VALUES ('Monday'), ('Tuesday'), ('Wednesday'), ('Thursday'), ('Friday'), ('Saturday')) days(day)
CROSS JOIN
    (VALUES ('morning'), ('afternoon')) shifts(shift)
WHERE 
    bd.is_active = true
    -- Saturday only has morning shift
    AND NOT (days.day = 'Saturday' AND shifts.shift = 'afternoon');

-- ============================================
-- 4. SEED RATE CARDS (All Patient Types)
-- ============================================
INSERT INTO rate_cards (branch_id, service_type, patient_type, base_price, discount_percent, effective_from, is_active)
SELECT 
    b.id as branch_id,
    service.type as service_type,
    patient.type as patient_type,
    service.price as base_price,
    patient.discount as discount_percent,
    '2024-01-01'::date as effective_from,
    true as is_active
FROM 
    branches b
CROSS JOIN
    (VALUES 
        ('OP Consultation', 800),
        ('Follow-up', 400),
        ('Emergency Consultation', 1500)
    ) service(type, price)
CROSS JOIN
    (VALUES 
        ('General', 0),
        ('Aarogyasri', 100),
        ('CGHS', 80),
        ('ECHS', 80),
        ('Railways', 75),
        ('ESI', 100),
        ('Insurance/TPA', 50),
        ('PMJAY', 100),
        ('Corporate', 20),
        ('Senior Citizen', 10)
    ) patient(type, discount)
WHERE b.is_active = true;

-- ============================================
-- 5. SEED SCHEDULE EXCEPTIONS (Sample)
-- ============================================
-- Some doctors on leave (future dates) - using branch codes for lookup
INSERT INTO schedule_exceptions (doctor_id, branch_id, exception_date, reason, is_available)
SELECT 
    'DOC-001',
    b.id,
    CURRENT_DATE + INTERVAL '7 days',
    'Medical Conference',
    false
FROM branches b WHERE b.code = 'HYD-MAIN'
UNION ALL
SELECT 
    'DOC-003',
    b.id,
    CURRENT_DATE + INTERVAL '14 days',
    'Personal Leave',
    false
FROM branches b WHERE b.code = 'HYD-MAIN'
UNION ALL
SELECT 
    'DOC-005',
    b.id,
    CURRENT_DATE + INTERVAL '10 days',
    'Training Program',
    false
FROM branches b WHERE b.code = 'HYD-SEC';

-- ============================================
-- VERIFICATION & SUMMARY
-- ============================================
DO $$
DECLARE
    v_branches INT;
    v_doctors INT;
    v_schedules INT;
    v_rates INT;
    v_exceptions INT;
BEGIN
    SELECT COUNT(*) INTO v_branches FROM branches WHERE is_active = true;
    SELECT COUNT(*) INTO v_doctors FROM branch_doctors WHERE is_active = true;
    SELECT COUNT(*) INTO v_schedules FROM doctor_schedules WHERE is_active = true;
    SELECT COUNT(*) INTO v_rates FROM rate_cards WHERE is_active = true;
    SELECT COUNT(*) INTO v_exceptions FROM schedule_exceptions;
    
    RAISE NOTICE '';
    RAISE NOTICE '✅ SEED DATA SUMMARY';
    RAISE NOTICE '==================';
    RAISE NOTICE 'Branches:         % active', v_branches;
    RAISE NOTICE 'Doctors:          % assignments', v_doctors;
    RAISE NOTICE 'Schedules:        % time slots', v_schedules;
    RAISE NOTICE 'Rate Cards:       % pricing rules', v_rates;
    RAISE NOTICE 'Exceptions:       % entries', v_exceptions;
    RAISE NOTICE '';
    RAISE NOTICE '🎉 Ready to test appointment booking!';
    RAISE NOTICE '';
END $$;
