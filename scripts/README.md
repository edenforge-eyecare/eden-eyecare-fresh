# 🗄️ Database Setup & Seeding Guide

## Quick Start (3 Steps)

### Step 1: Run Database Migration

This creates all the database tables needed for the appointment system:

```bash
npm run db:push --force
```

**Important:** When prompted, select **option 1** for all 15+ new tables. This includes:
- `branches` - Hospital locations
- `branch_doctors` - Doctor assignments to branches
- `doctor_schedules` - Weekly availability patterns
- `schedule_exceptions` - Doctor leaves/holidays
- `rate_cards` - Pricing for different patient types
- `appointments` - Appointment bookings
- `document_types`, `patient_documents`, `staff_users`, `staff_roles`, `pricing_packages`, `surgery_pricing`, `pre_authorizations`, `claims_tracking`, etc.

### Step 2: Seed Test Data

**Option A: SQL Seed (Recommended - Faster & More Reliable)**
```bash
npm run db:seed:sql
```

**Option B: TypeScript Seed (Alternative)**
```bash
npm run db:seed
```

This populates your database with:
- ✅ **3 Branches** (Hyderabad Main, Secunderabad, Bangalore)
- ✅ **12 Doctors** across 8 specializations
- ✅ **26 Doctor-Branch assignments**
- ✅ **600+ Schedule slots** (15-minute intervals, Mon-Sat)
- ✅ **90 Rate cards** (3 services × 10 patient types × 3 branches)
- ✅ **3 Schedule exceptions** (sample doctor leaves)

### Step 3: Test the Appointment System

1. Start the workflows (if not already running):
   ```bash
   # These should already be running, but if not:
   # - Patient Portal (port 5000)
   # - AuthService (port 8000)
   # - Appointment Service (port 8099)
   # - Redis Server (port 6379)
   ```

2. Navigate to: http://localhost:5000/dashboard/appointments

3. Click **"Book Appointment"** and test the 6-step flow:
   - **Step 1:** Select Branch (3 options)
   - **Step 2:** Select Specialty (8 options)
   - **Step 3:** Choose Doctor (filtered by specialty)
   - **Step 4:** Pick Date & Time (real-time availability with 15-min slots)
   - **Step 5:** Select Patient Type (10 schemes with dynamic pricing)
   - **Step 6:** Review & Confirm (see cost breakdown)

---

## 📊 Seeded Data Overview

### Branches

| Branch | Location | Timings | Phone |
|--------|----------|---------|-------|
| **Hyderabad Main** | Road No. 12, Banjara Hills | 08:00 - 20:00 | +91 40 2354 6789 |
| **Secunderabad** | MG Road, Secunderabad | 09:00 - 19:00 | +91 40 2781 2345 |
| **Bangalore** | Indiranagar, 100 Feet Road | 08:30 - 19:30 | +91 80 4112 3456 |

### Doctors by Specialization

| Specialization | Doctors | Fee Range |
|----------------|---------|-----------|
| **Cataract Surgery** | Dr. Rajesh Kumar, Dr. Priya Sharma | ₹700-800 |
| **LASIK & Refractive** | Dr. Anil Reddy, Dr. Sneha Patel | ₹850-1000 |
| **Glaucoma** | Dr. Suresh Rao, Dr. Deepa Nair | ₹750-900 |
| **Retina & Vitreous** | Dr. Lakshmi Iyer, Dr. Venkat Swamy | ₹1000-1200 |
| **Pediatric Ophthalmology** | Dr. Kavitha Menon | ₹750 |
| **Cornea & External Diseases** | Dr. Ramesh Gupta | ₹850 |
| **Oculoplasty** | Dr. Anitha Krishnan | ₹800 |
| **General Ophthalmology** | Dr. Mohan Das | ₹600 |

### Patient Types & Coverage

| Patient Type | Discount | Effective Cost (₹800 base) |
|-------------|----------|----------------------------|
| **General** | 0% | ₹800 |
| **Aarogyasri** | 100% (Free) | ₹0 |
| **CGHS** | 80% | ₹160 |
| **ECHS** | 80% | ₹160 |
| **Railways** | 75% | ₹200 |
| **ESI** | 100% (Free) | ₹0 |
| **Insurance/TPA** | 50% | ₹400 |
| **PMJAY** | 100% (Free) | ₹0 |
| **Corporate** | 20% | ₹640 |
| **Senior Citizen** | 10% | ₹720 |

### Doctor Schedules

- **Weekdays (Mon-Fri):** Morning (9 AM - 1 PM) + Afternoon (2 PM - 6 PM)
- **Saturday:** Morning only (9 AM - 1 PM)
- **Sunday:** Closed
- **Slot Duration:** 15 minutes
- **Max Patients per Slot:** 1

---

## 🔍 Verification Queries

Run these SQL queries to verify your seeded data:

```sql
-- Check branches
SELECT COUNT(*) as branch_count FROM branches WHERE is_active = true;

-- Check doctors
SELECT 
    specialization, 
    COUNT(*) as doctor_count,
    MIN(consultation_fee) as min_fee,
    MAX(consultation_fee) as max_fee
FROM branch_doctors 
WHERE is_active = true AND branch_id = 1
GROUP BY specialization
ORDER BY specialization;

-- Check schedules
SELECT 
    day_of_week,
    COUNT(*) as schedule_count
FROM doctor_schedules 
WHERE is_active = true AND branch_id = 1
GROUP BY day_of_week
ORDER BY 
    CASE day_of_week
        WHEN 'Monday' THEN 1
        WHEN 'Tuesday' THEN 2
        WHEN 'Wednesday' THEN 3
        WHEN 'Thursday' THEN 4
        WHEN 'Friday' THEN 5
        WHEN 'Saturday' THEN 6
    END;

-- Check rate cards
SELECT DISTINCT patient_type, discount_percent
FROM rate_cards
WHERE service_type = 'OP Consultation'
ORDER BY discount_percent DESC;

-- Check upcoming schedule exceptions
SELECT * FROM schedule_exceptions 
WHERE exception_date >= CURRENT_DATE
ORDER BY exception_date;
```

---

## 🧹 Reset & Reseed

If you need to clear and reseed data:

```bash
# Option 1: Drop and recreate all tables
npm run db:push --force

# Then reseed
npm run db:seed:sql

# Option 2: Manual deletion (keeps structure, resets ID sequences)
psql $DATABASE_URL -c "TRUNCATE branches, branch_doctors, doctor_schedules, schedule_exceptions, rate_cards, appointments RESTART IDENTITY CASCADE;"
npm run db:seed:sql
```

---

## 🐛 Troubleshooting

### Issue: Migration fails with "table already exists"
**Solution:** This is normal if tables exist. The migration will skip them.

### Issue: Seed script fails
**Solution:** 
1. Make sure migration ran first: `npm run db:push --force`
2. Try SQL seed instead: `npm run db:seed:sql`
3. Check database connection: `echo $DATABASE_URL`

### Issue: No doctors showing in booking flow
**Solution:**
1. Verify data exists: `psql $DATABASE_URL -c "SELECT COUNT(*) FROM branch_doctors;"`
2. Check workflows are running (Appointment Service on port 8099)
3. Check browser console for API errors

### Issue: No time slots available
**Possible causes:**
- Doctor has no schedule for that day
- All slots are booked
- Doctor has a schedule exception (leave)
- Date is in the past or more than 3 months ahead

---

## 📝 Next Steps

After seeding, you can:

1. **Test Full Booking Flow:** Book appointments with different patient types
2. **Test Reschedule/Cancel:** Modify existing appointments
3. **View Appointments:** Check upcoming/past/cancelled tabs
4. **Test Cost Estimation:** See how pricing changes by patient type
5. **Add More Data:** Customize the seed scripts to add more branches/doctors

For production deployment, you'll need to:
- Replace seed data with real hospital branches
- Import actual doctor profiles from your HR system
- Set up real schedules based on doctor availability
- Configure accurate pricing for your schemes
- Set up patient document verification workflows

---

## 🎯 What's Been Built

This appointment system includes:

- ✅ **Multi-branch Support** - 3 locations with independent schedules
- ✅ **10+ Patient Types** - Indian healthcare schemes (Aarogyasri, CGHS, ECHS, etc.)
- ✅ **Real-time Availability** - 15-minute time slots with conflict checking
- ✅ **Dynamic Pricing** - Cost estimation based on patient type & doctor
- ✅ **Schedule Management** - Weekly patterns + exceptions (leaves/holidays)
- ✅ **Full CRUD Operations** - Book, view, reschedule, cancel appointments
- ✅ **6-Step Booking Wizard** - Progressive form with validation
- ✅ **API Integration** - Next.js frontend ↔ .NET Appointment Service

**Architect Review Status:** ✅ PASS (Production-ready pending data)

Enjoy your fully integrated appointment booking system! 🎉
