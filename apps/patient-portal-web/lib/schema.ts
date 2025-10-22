import { pgTable, serial, varchar, text, timestamp, boolean, integer, decimal, uuid, jsonb, inet, uniqueIndex } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';
import { sql } from 'drizzle-orm';

// ============================================================================
// EXISTING TABLES (Keep as-is for backward compatibility)
// ============================================================================

// Main patient table (existing structure + CDC enhancements + Phase 1 UPI)
export const patient = pgTable('patient', {
  // Existing fields (DO NOT MODIFY)
  patientId: uuid('patient_id').primaryKey().default(sql`gen_random_uuid()`),
  
  // Phase 1: UPI (Unique Patient Identifier) - Canonical clinical entity identifier
  upi: text('upi').unique(),
  
  email: varchar('email', { length: 255 }),
  phone: varchar('phone', { length: 20 }).notNull(), // Primary phone for authentication (OTP)
  mobile: varchar('mobile', { length: 20 }), // User-entered mobile number (optional, can differ from auth phone)
  fullName: varchar('full_name', { length: 255 }),
  dob: timestamp('dob'),
  mrnEncrypted: text('mrn_encrypted'),
  status: varchar('status', { length: 50 }).notNull().default('active'),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
  
  // CDC De-Duplication Fields (NEW)
  firstName: varchar('first_name', { length: 100 }),
  lastName: varchar('last_name', { length: 100 }),
  middleName: varchar('middle_name', { length: 100 }),
  nameSuffix: varchar('name_suffix', { length: 20 }), // Mr, Mrs, Miss, Dr, etc.
  fullNameStandardized: varchar('full_name_standardized', { length: 255 }),
  phoneStandardized: varchar('phone_standardized', { length: 20 }),
  address: text('address'),
  addressLine1: varchar('address_line1', { length: 255 }),
  addressLine2: varchar('address_line2', { length: 255 }),
  city: varchar('city', { length: 100 }),
  state: varchar('state', { length: 100 }),
  postalCode: varchar('postal_code', { length: 20 }),
  country: varchar('country', { length: 100 }).default('India'),
  addressStandardized: text('address_standardized'),
  soundexLastName: varchar('soundex_last_name', { length: 10 }),
  blockingKey: varchar('blocking_key', { length: 100 }),
  
  // Entra External ID Integration (NEW)
  entraObjectId: varchar('entra_object_id', { length: 255 }).unique(),
  systemEmail: varchar('system_email', { length: 255 }), // Generated email if no real email
  emailVerifiedAt: timestamp('email_verified_at'),
  
  // Government ID Verification (NEW)
  govtIdType: varchar('govt_id_type', { length: 50 }), // aadhaar, passport, voter_id, driving_license, pan_card
  govtIdNumber: varchar('govt_id_number', { length: 100 }), // Government ID number
  govtIdVerified: boolean('govt_id_verified').default(false),
  trustLevel: varchar('trust_level', { length: 20 }).default('low'), // low, medium, high
  
  // Demographics (NEW)
  title: varchar('title', { length: 20 }), // Mr, Mrs, Ms, Dr, Prof
  gender: varchar('gender', { length: 20 }),
  guardianName: varchar('guardian_name', { length: 255 }), // For patients under 18
  emergencyContact: varchar('emergency_contact', { length: 255 }),
  emergencyPhone: varchar('emergency_phone', { length: 20 }),
  
  // Patient Classification & Visit Details (NEW)
  patientType: varchar('patient_type', { length: 50 }), // general, aarogyasri, ehs, cghs, echs, railways, aarogyabharata, camp, insurance, tpa
  sourceOfPatient: varchar('source_of_patient', { length: 50 }), // General, Referral
  referralName: varchar('referral_name', { length: 255 }), // Required if sourceOfPatient = Referral
  referralPhone: varchar('referral_phone', { length: 20 }), // Required if sourceOfPatient = Referral
  
  // Scheme-Specific Fields (for government schemes and insurance)
  schemeCardNumber: varchar('scheme_card_number', { length: 100 }), // Aarogyasri card, ECHS card, CGHS beneficiary ID, Railways employee ID, Insurance policy number
  schemeValidFrom: timestamp('scheme_valid_from'), // Scheme validity start date
  schemeValidTo: timestamp('scheme_valid_to'), // Scheme validity end date
  eligibilityStatus: varchar('eligibility_status', { length: 50 }).default('pending'), // pending, verified, documents_missing, expired
  dependentType: varchar('dependent_type', { length: 50 }), // For ECHS: self, spouse, child, parent
  employeeDesignation: varchar('employee_designation', { length: 100 }), // For Railways employees
  campName: varchar('camp_name', { length: 255 }), // For camp patients
  campDate: timestamp('camp_date'), // For camp patients
  
  // Medical & Personal Details (NEW)
  bloodGroup: varchar('blood_group', { length: 10 }), // A+, A-, B+, B-, O+, O-, AB+, AB-
  occupation: varchar('occupation', { length: 100 }),
  maritalStatus: varchar('marital_status', { length: 20 }), // Single, Married
  spouseName: varchar('spouse_name', { length: 255 }), // Required if maritalStatus = Married
  
  // Address Management (NEW)
  permanentAddress: jsonb('permanent_address'), // Structured permanent address: {"line1":"...","city":"...","state":"...","postalCode":"..."}
  
  // Insurance (NEW)
  insuranceProvider: varchar('insurance_provider', { length: 100 }),
  insuranceId: varchar('insurance_id', { length: 100 }),
  
  // Medical (NEW)
  medicalHistory: text('medical_history'),
  allergies: text('allergies'),
  
  // Security (NEW)
  recaptchaScore: decimal('recaptcha_score', { precision: 3, scale: 2 }),
  
  // Phase 1 PDF Requirements: EMPI & Verification (NEW)
  addresses: jsonb('addresses'), // Structured address data: [{"type":"home","line1":"...","city":"..."}]
  identifiers: jsonb('identifiers'), // Government IDs: [{"system":"SSN","value":"***"},{"system":"MRN","value":"12345"}]
  empiScore: decimal('empi_score', { precision: 5, scale: 2 }), // EMPI matching confidence score
  empiStatus: text('empi_status').default('unknown'), // 'unknown', 'verified', 'duplicate_suspected', 'merged'
  verifiedMethod: text('verified_method'), // How identity was verified: 'gov_id', 'biometric', 'staff_attestation'
  verifiedBy: uuid('verified_by'), // Staff user_id who verified identity
  verificationAt: timestamp('verification_at'), // When identity verification occurred
});

// Existing auth_identity table (keep as-is)
export const authIdentity = pgTable('auth_identity', {
  id: serial('id').primaryKey(),
  patientId: uuid('patient_id').notNull().references(() => patient.patientId),
  identityProvider: varchar('identity_provider', { length: 50 }).notNull(),
  providerUserId: varchar('provider_user_id', { length: 255 }).notNull(),
  accessToken: text('access_token'),
  refreshToken: text('refresh_token'),
  tokenExpiry: timestamp('token_expiry'),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

// Existing entra_otp_attempts table (keep as-is)
export const entraOtpAttempts = pgTable('entra_otp_attempts', {
  id: serial('id').primaryKey(),
  phone: varchar('phone', { length: 20 }).notNull(),
  otpHash: varchar('otp_hash', { length: 255 }).notNull(),
  expiresAt: timestamp('expires_at').notNull(),
  verifiedAt: timestamp('verified_at'),
  attemptCount: integer('attempt_count').default(0),
  ipAddress: inet('ip_address'),
  createdAt: timestamp('created_at').defaultNow(),
});

// Existing otp_attempt table (keep as-is)
export const otpAttempt = pgTable('otp_attempt', {
  id: serial('id').primaryKey(),
  phone: varchar('phone', { length: 20 }).notNull(),
  otpHash: varchar('otp_hash', { length: 255 }).notNull(),
  expiresAt: timestamp('expires_at').notNull(),
  verifiedAt: timestamp('verified_at'),
  attemptCount: integer('attempt_count').default(0),
  ipAddress: varchar('ip_address', { length: 45 }),
  createdAt: timestamp('created_at').defaultNow(),
});

// Existing link_token table (keep as-is)
export const linkToken = pgTable('link_token', {
  id: serial('id').primaryKey(),
  tokenHash: varchar('token_hash', { length: 255 }).notNull().unique(),
  patientId: uuid('patient_id').notNull().references(() => patient.patientId),
  expiresAt: timestamp('expires_at').notNull(),
  used: boolean('used').default(false),
  usedAt: timestamp('used_at'),
  verified: boolean('verified').default(false),
  createdAt: timestamp('created_at').defaultNow(),
});

// Phase 1 PDF: Flexible audit_log structure
export const auditLog = pgTable('audit_log', {
  id: serial('id').primaryKey(),
  patientId: uuid('patient_id'), // LEGACY: keep for backward compatibility
  action: varchar('action', { length: 100 }).notNull(),
  actor: varchar('actor', { length: 255 }), // AuthService compatibility: actor name/identifier
  actorId: uuid('actor_id'), // Phase 1: Changed from varchar to UUID
  actorType: varchar('actor_type', { length: 50 }), // Phase 1: 'user', 'system', 'staff'
  resourceType: varchar('resource_type', { length: 50 }), // Phase 1: 'patient', 'user', 'session', 'credential'
  resourceId: uuid('resource_id'), // Phase 1: UUID of the resource being audited
  ip: varchar('ip', { length: 45 }), // AuthService compatibility: maps to ipAddress
  ipAddress: varchar('ip_address', { length: 45 }), // LEGACY: keep for backward compatibility
  userAgent: varchar('user_agent', { length: 500 }), // AuthService compatibility: browser/client info
  details: text('details'), // AuthService compatibility: additional details
  metadata: jsonb('metadata'), // LEGACY: keep for backward compatibility
  meta: jsonb('meta'), // Phase 1: Flexible metadata storage
  timestamp: timestamp('timestamp').defaultNow(),
  createdAt: timestamp('created_at').defaultNow(), // AuthService compatibility
});

// ============================================================================
// NEW TABLES FOR HEALTHCARE & CDC COMPLIANCE
// ============================================================================

// Doctors table (NEW)
export const doctors = pgTable('doctors', {
  id: serial('id').primaryKey(),
  email: varchar('email', { length: 255 }).notNull().unique(),
  firstName: varchar('first_name', { length: 100 }).notNull(),
  lastName: varchar('last_name', { length: 100 }).notNull(),
  phone: varchar('phone', { length: 20 }),
  specialization: varchar('specialization', { length: 100 }).notNull(),
  licenseNumber: varchar('license_number', { length: 50 }).notNull().unique(),
  yearsExperience: integer('years_experience'),
  education: text('education'),
  profilePhoto: text('profile_photo'), // URL to doctor's photo
  rating: decimal('rating', { precision: 3, scale: 2 }), // Doctor rating (e.g., 4.85)
  consultationTypes: jsonb('consultation_types'), // ["in-person", "teleconsult"]
  isActive: boolean('is_active').default(true),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

// Appointments table (NEW)
export const appointments = pgTable('appointments', {
  id: serial('id').primaryKey(),
  patientId: uuid('patient_id').notNull().references(() => patient.patientId),
  doctorId: integer('doctor_id').notNull().references(() => doctors.id),
  branchId: integer('branch_id').references(() => branches.id), // Branch/facility where appointment is scheduled
  appointmentDate: timestamp('appointment_date').notNull(),
  appointmentTime: varchar('appointment_time', { length: 10 }), // Time in HH:MM format (for 15-min slots)
  duration: integer('duration').default(15), // minutes (changed from 30 to 15)
  appointmentCategory: varchar('appointment_category', { length: 50 }).default('OP'), // OP, IP, Surgery
  consultationType: varchar('consultation_type', { length: 50 }).default('in-person'), // in-person, teleconsult
  status: varchar('status', { length: 50 }).notNull().default('scheduled'), // scheduled, completed, cancelled, no-show
  reason: text('reason'),
  notes: text('notes'),
  
  // Patient type and cost tracking
  patientTypeAtBooking: varchar('patient_type_at_booking', { length: 50 }), // Patient type when appointment was booked
  estimatedCost: decimal('estimated_cost', { precision: 10, scale: 2 }), // Total estimated cost
  schemeDiscount: decimal('scheme_discount', { precision: 10, scale: 2 }), // Discount from scheme
  patientPayable: decimal('patient_payable', { precision: 10, scale: 2 }), // Amount patient needs to pay
  finalCost: decimal('final_cost', { precision: 10, scale: 2 }), // Actual final cost after visit
  
  // Booking tracking
  bookedByStaffId: integer('booked_by_staff_id'), // NULL if patient booked, staff ID if staff booked
  bookedByType: varchar('booked_by_type', { length: 50 }).default('patient'), // patient, staff
  
  // Document verification for scheme patients
  documentsVerified: boolean('documents_verified').default(false),
  
  confirmationSent: boolean('confirmation_sent').default(false),
  reminderSent: boolean('reminder_sent').default(false),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

// Medical records table (NEW)
export const medicalRecords = pgTable('medical_records', {
  id: serial('id').primaryKey(),
  patientId: uuid('patient_id').notNull().references(() => patient.patientId),
  doctorId: integer('doctor_id').notNull().references(() => doctors.id),
  appointmentId: integer('appointment_id').references(() => appointments.id),
  recordDate: timestamp('record_date').notNull(),
  diagnosis: text('diagnosis'),
  treatment: text('treatment'),
  prescription: text('prescription'),
  notes: text('notes'),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

// Billing records table (NEW)
export const billingRecords = pgTable('billing_records', {
  id: serial('id').primaryKey(),
  patientId: uuid('patient_id').notNull().references(() => patient.patientId),
  appointmentId: integer('appointment_id').references(() => appointments.id),
  amount: decimal('amount', { precision: 10, scale: 2 }).notNull(),
  status: varchar('status', { length: 50 }).notNull().default('pending'),
  paymentMethod: varchar('payment_method', { length: 50 }),
  stripePaymentId: varchar('stripe_payment_id', { length: 255 }),
  invoiceNumber: varchar('invoice_number', { length: 100 }),
  dueDate: timestamp('due_date'),
  paidAt: timestamp('paid_at'),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

// ============================================================================
// BRANCH/FACILITY MANAGEMENT (NEW)
// ============================================================================

export const branches = pgTable('branches', {
  id: serial('id').primaryKey(),
  name: varchar('name', { length: 255 }).notNull(),
  code: varchar('code', { length: 50 }),
  address: text('address').notNull(),
  city: varchar('city', { length: 100 }).notNull(),
  state: varchar('state', { length: 100 }).notNull(),
  pincode: varchar('pincode', { length: 20 }),
  phone: varchar('phone', { length: 20 }).notNull(),
  email: varchar('email', { length: 255 }),
  timingsStart: varchar('timings_start', { length: 10 }), // HH:MM format
  timingsEnd: varchar('timings_end', { length: 10 }), // HH:MM format
  workingDays: jsonb('working_days'), // Array of days: ["Monday", "Tuesday", ...]
  isActive: boolean('is_active').default(true),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

// ============================================================================
// DOCTOR AVAILABILITY & SCHEDULING (NEW)
// ============================================================================

export const doctorSchedules = pgTable('doctor_schedules', {
  id: serial('id').primaryKey(),
  doctorId: integer('doctor_id').notNull().references(() => doctors.id),
  branchId: integer('branch_id').notNull().references(() => branches.id),
  dayOfWeek: integer('day_of_week').notNull(), // 0=Sunday, 1=Monday, ..., 6=Saturday
  startTime: varchar('start_time', { length: 10 }).notNull(), // HH:MM format (e.g., "09:00")
  endTime: varchar('end_time', { length: 10 }).notNull(), // HH:MM format (e.g., "17:00")
  slotDurationMinutes: integer('slot_duration_minutes').default(15), // 15-minute slots
  isAvailable: boolean('is_available').default(true),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

export const scheduleExceptions = pgTable('schedule_exceptions', {
  id: serial('id').primaryKey(),
  doctorId: integer('doctor_id').notNull().references(() => doctors.id),
  branchId: integer('branch_id').references(() => branches.id),
  exceptionDate: timestamp('exception_date').notNull(),
  reason: varchar('reason', { length: 255 }).notNull(), // Holiday, Vacation, Conference, Emergency
  isBlocked: boolean('is_blocked').default(true), // true = blocked/unavailable, false = special availability
  createdAt: timestamp('created_at').defaultNow(),
});

// Branch-Doctor assignments (denormalized for quick lookups)
export const branchDoctors = pgTable('branch_doctors', {
  id: serial('id').primaryKey(),
  branchId: integer('branch_id').notNull().references(() => branches.id),
  doctorId: varchar('doctor_id', { length: 50 }).notNull(),
  doctorName: varchar('doctor_name', { length: 255 }).notNull(),
  specialization: varchar('specialization', { length: 100 }).notNull(),
  education: text('education'),
  yearsExperience: integer('years_experience'),
  consultationFee: decimal('consultation_fee', { precision: 10, scale: 2 }).notNull(),
  isActive: boolean('is_active').default(true),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

// ============================================================================
// DOCUMENT MANAGEMENT (NEW)
// ============================================================================

export const documentTypes = pgTable('document_types', {
  id: serial('id').primaryKey(),
  patientType: varchar('patient_type', { length: 50 }).notNull(), // general, aarogyasri, cghs, etc.
  documentName: varchar('document_name', { length: 255 }).notNull(), // Government ID, Aarogyasri Card, etc.
  isRequired: boolean('is_required').default(true),
  allowedFileTypes: varchar('allowed_file_types', { length: 100 }).default('jpg,jpeg,png,pdf'), // Comma-separated
  maxFileSizeMb: integer('max_file_size_mb').default(5),
  expiryRequired: boolean('expiry_required').default(false), // Does this document have an expiry date?
  description: text('description'),
  createdAt: timestamp('created_at').defaultNow(),
});

export const patientDocuments = pgTable('patient_documents', {
  id: serial('id').primaryKey(),
  patientId: uuid('patient_id').notNull().references(() => patient.patientId),
  documentTypeId: integer('document_type_id').references(() => documentTypes.id),
  documentType: varchar('document_type', { length: 100 }).notNull(), // Government ID, Aarogyasri Card, etc.
  fileUrl: text('file_url').notNull(),
  fileName: varchar('file_name', { length: 255 }).notNull(),
  mimeType: varchar('mime_type', { length: 100 }).notNull(),
  fileSizeBytes: integer('file_size_bytes').notNull(),
  uploadDate: timestamp('upload_date').defaultNow(),
  verificationStatus: varchar('verification_status', { length: 50 }).default('pending'), // pending, approved, rejected
  verifiedByStaffId: integer('verified_by_staff_id'), // References staff_users
  verificationDate: timestamp('verification_date'),
  rejectionReason: text('rejection_reason'),
  isExpired: boolean('is_expired').default(false),
  expiryDate: timestamp('expiry_date'),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

// ============================================================================
// PRICING ENGINE (NEW)
// ============================================================================

export const serviceCategories = pgTable('service_categories', {
  id: serial('id').primaryKey(),
  categoryName: varchar('category_name', { length: 100 }).notNull(), // OP, IP, Surgery, Package
  description: text('description'),
  isActive: boolean('is_active').default(true),
  createdAt: timestamp('created_at').defaultNow(),
});

export const rateCards = pgTable('rate_cards', {
  id: serial('id').primaryKey(),
  serviceName: varchar('service_name', { length: 255 }).notNull(),
  categoryId: integer('category_id').notNull().references(() => serviceCategories.id),
  specialty: varchar('specialty', { length: 100 }), // Cataract, LASIK, Glaucoma, etc.
  basePrice: decimal('base_price', { precision: 10, scale: 2 }).notNull(),
  effectiveFrom: timestamp('effective_from').notNull(),
  effectiveTo: timestamp('effective_to'),
  isActive: boolean('is_active').default(true),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

export const doctorPricing = pgTable('doctor_pricing', {
  id: serial('id').primaryKey(),
  doctorId: integer('doctor_id').notNull().references(() => doctors.id),
  serviceId: integer('service_id').references(() => rateCards.id),
  customPrice: decimal('custom_price', { precision: 10, scale: 2 }).notNull(), // Doctor-specific override price
  effectiveFrom: timestamp('effective_from').notNull(),
  effectiveTo: timestamp('effective_to'),
  isActive: boolean('is_active').default(true),
  createdAt: timestamp('created_at').defaultNow(),
});

export const surgeryPricing = pgTable('surgery_pricing', {
  id: serial('id').primaryKey(),
  surgeryName: varchar('surgery_name', { length: 255 }).notNull(),
  surgeryCode: varchar('surgery_code', { length: 50 }),
  specialty: varchar('specialty', { length: 100 }).notNull(),
  basePrice: decimal('base_price', { precision: 10, scale: 2 }).notNull(),
  packageAvailable: boolean('package_available').default(false),
  estimatedDuration: integer('estimated_duration'), // minutes
  requiresPreAuth: boolean('requires_pre_auth').default(false), // For insurance patients
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

export const pricingPackages = pgTable('pricing_packages', {
  id: serial('id').primaryKey(),
  packageName: varchar('package_name', { length: 255 }).notNull(),
  description: text('description'),
  includedServices: jsonb('included_services'), // Array of service IDs included in package
  totalPrice: decimal('total_price', { precision: 10, scale: 2 }).notNull(),
  discountPercentage: decimal('discount_percentage', { precision: 5, scale: 2 }),
  validityDays: integer('validity_days').default(30), // Package validity in days
  isActive: boolean('is_active').default(true),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

// ============================================================================
// STAFF & HOSPITAL PORTAL (SAMPLE DATA TABLES)
// ============================================================================

export const staffUsers = pgTable('staff_users', {
  id: serial('id').primaryKey(),
  email: varchar('email', { length: 255 }).notNull().unique(),
  firstName: varchar('first_name', { length: 100 }).notNull(),
  lastName: varchar('last_name', { length: 100 }).notNull(),
  phone: varchar('phone', { length: 20 }),
  role: varchar('role', { length: 50 }).notNull(), // admin, counsellor, front_office, doctor, nurse, billing
  department: varchar('department', { length: 100 }),
  branchId: integer('branch_id').references(() => branches.id),
  isActive: boolean('is_active').default(true),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

export const staffRoles = pgTable('staff_roles', {
  id: serial('id').primaryKey(),
  roleName: varchar('role_name', { length: 50 }).notNull().unique(),
  permissions: jsonb('permissions'), // Array of permission strings
  description: text('description'),
  createdAt: timestamp('created_at').defaultNow(),
});

export const surgeryTypes = pgTable('surgery_types', {
  id: serial('id').primaryKey(),
  surgeryName: varchar('surgery_name', { length: 255 }).notNull(),
  specialty: varchar('specialty', { length: 100 }).notNull(),
  estimatedDuration: integer('estimated_duration'), // minutes
  requiresPreAuth: boolean('requires_pre_auth').default(false),
  description: text('description'),
  createdAt: timestamp('created_at').defaultNow(),
});

export const preAuthorizations = pgTable('pre_authorizations', {
  id: serial('id').primaryKey(),
  patientId: uuid('patient_id').notNull().references(() => patient.patientId),
  appointmentId: integer('appointment_id').references(() => appointments.id),
  insuranceCompany: varchar('insurance_company', { length: 255 }).notNull(),
  policyNumber: varchar('policy_number', { length: 100 }).notNull(),
  requestedAmount: decimal('requested_amount', { precision: 10, scale: 2 }).notNull(),
  approvedAmount: decimal('approved_amount', { precision: 10, scale: 2 }),
  status: varchar('status', { length: 50 }).default('pending'), // pending, approved, rejected, expired
  requestDate: timestamp('request_date').defaultNow(),
  approvalDate: timestamp('approval_date'),
  expiryDate: timestamp('expiry_date'),
  referenceNumber: varchar('reference_number', { length: 100 }),
  staffNotes: text('staff_notes'),
  createdByStaffId: integer('created_by_staff_id').references(() => staffUsers.id),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

export const claimsTracking = pgTable('claims_tracking', {
  id: serial('id').primaryKey(),
  patientId: uuid('patient_id').notNull().references(() => patient.patientId),
  appointmentId: integer('appointment_id').references(() => appointments.id),
  billingId: integer('billing_id').references(() => billingRecords.id),
  claimType: varchar('claim_type', { length: 50 }).notNull(), // aarogyasri, cghs, echs, insurance, tpa
  submissionMethod: varchar('submission_method', { length: 50 }).notNull(), // email, portal, both
  claimAmount: decimal('claim_amount', { precision: 10, scale: 2 }).notNull(),
  claimStatus: varchar('claim_status', { length: 50 }).default('pending'), // pending, submitted, approved, rejected, paid
  submittedDate: timestamp('submitted_date'),
  approvedDate: timestamp('approved_date'),
  paidDate: timestamp('paid_date'),
  reimbursementAmount: decimal('reimbursement_amount', { precision: 10, scale: 2 }),
  rejectionReason: text('rejection_reason'),
  submittedByStaffId: integer('submitted_by_staff_id').references(() => staffUsers.id),
  claimDocuments: jsonb('claim_documents'), // Array of document URLs
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

// ============================================================================
// CDC DE-DUPLICATION TABLES (NEW)
// ============================================================================

export const duplicateCandidates = pgTable('duplicate_candidates', {
  id: serial('id').primaryKey(),
  patientAId: uuid('patient_a_id').notNull().references(() => patient.patientId),
  patientBId: uuid('patient_b_id').notNull().references(() => patient.patientId),
  similarityScore: integer('similarity_score').notNull(),
  blockingKey: varchar('blocking_key', { length: 100 }),
  matchDetails: jsonb('match_details'),
  status: varchar('status', { length: 20 }).default('pending'),
  reviewedBy: varchar('reviewed_by', { length: 255 }),
  reviewedAt: timestamp('reviewed_at'),
  reviewNotes: text('review_notes'),
  createdAt: timestamp('created_at').defaultNow(),
});

export const duplicateAdjudication = pgTable('duplicate_adjudication', {
  id: serial('id').primaryKey(),
  patientAId: uuid('patient_a_id').notNull().references(() => patient.patientId, { onDelete: 'cascade' }),
  patientBId: uuid('patient_b_id').notNull().references(() => patient.patientId, { onDelete: 'cascade' }),
  decision: varchar('decision', { length: 20 }).notNull(),
  adjudicatedBy: varchar('adjudicated_by', { length: 255 }).notNull(),
  adjudicatedAt: timestamp('adjudicated_at').defaultNow(),
  notes: text('notes'),
});

export const patientMergeAudit = pgTable('patient_merge_audit', {
  id: serial('id').primaryKey(),
  sourcePatientId: uuid('source_patient_id').notNull().references(() => patient.patientId, { onDelete: 'restrict' }),
  targetPatientId: uuid('target_patient_id').notNull().references(() => patient.patientId, { onDelete: 'restrict' }),
  mergedBy: varchar('merged_by', { length: 255 }).notNull(),
  mergedAt: timestamp('merged_at').defaultNow(),
  mergeData: jsonb('merge_data'),
  canUnmerge: boolean('can_unmerge').default(true),
});

// ============================================================================
// GOVERNMENT ID VERIFICATION (NEW)
// ============================================================================

export const patientIdentityDocuments = pgTable('patient_identity_documents', {
  id: serial('id').primaryKey(),
  patientId: uuid('patient_id').notNull().references(() => patient.patientId),
  documentType: varchar('document_type', { length: 50 }).notNull(),
  documentNumberEncrypted: text('document_number_encrypted'),
  documentNumberLast4: varchar('document_number_last4', { length: 4 }),
  documentFileUrl: text('document_file_url'),
  verifiedAt: timestamp('verified_at'),
  verifiedVia: varchar('verified_via', { length: 50 }),
  verifiedBy: varchar('verified_by', { length: 255 }),
  verificationStatus: varchar('verification_status', { length: 20 }).default('pending'),
  metadata: jsonb('metadata'),
  createdAt: timestamp('created_at').defaultNow(),
});

// ============================================================================
// SESSION MANAGEMENT & SECURITY (NEW)
// ============================================================================

export const patientSessions = pgTable('patient_sessions', {
  id: serial('id').primaryKey(),
  patientId: uuid('patient_id').notNull().references(() => patient.patientId),
  sessionToken: varchar('session_token', { length: 255 }).notNull().unique(),
  deviceFingerprint: varchar('device_fingerprint', { length: 255 }),
  deviceInfo: jsonb('device_info'),
  ipAddress: inet('ip_address'),
  createdAt: timestamp('created_at').defaultNow(),
  expiresAt: timestamp('expires_at').notNull(),
  lastActivityAt: timestamp('last_activity_at').defaultNow(),
  isActive: boolean('is_active').default(true),
});

// Patient PIN for second-factor verification (NEW)
export const patientPin = pgTable('patient_pin', {
  id: serial('id').primaryKey(),
  patientId: uuid('patient_id').notNull().unique().references(() => patient.patientId),
  pinHash: varchar('pin_hash', { length: 255 }).notNull(),
  salt: varchar('salt', { length: 255 }).notNull(),
  failedAttempts: integer('failed_attempts').default(0),
  lockedUntil: timestamp('locked_until'),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

// ============================================================================
// MFA (MULTI-FACTOR AUTHENTICATION) TABLES
// ============================================================================

export const patientMfaConfig = pgTable('patient_mfa_config', {
  id: serial('id').primaryKey(),
  patientId: uuid('patient_id').notNull().unique().references(() => patient.patientId, { onDelete: 'cascade' }),
  mfaEnabled: boolean('mfa_enabled').default(false),
  mfaMethod: varchar('mfa_method', { length: 20 }),
  totpSecret: text('totp_secret'),
  totpVerified: boolean('totp_verified').default(false),
  totpVerifiedAt: timestamp('totp_verified_at'),
  smsPhone: varchar('sms_phone', { length: 20 }),
  smsVerified: boolean('sms_verified').default(false),
  smsVerifiedAt: timestamp('sms_verified_at'),
  emailAddress: varchar('email_address', { length: 255 }),
  emailVerified: boolean('email_verified').default(false),
  emailVerifiedAt: timestamp('email_verified_at'),
  backupCodes: jsonb('backup_codes'),
  backupCodesUsed: integer('backup_codes_used').default(0),
  failedAttempts: integer('failed_attempts').default(0),
  lockedUntil: timestamp('locked_until'),
  lastVerifiedAt: timestamp('last_verified_at'),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

export const mfaVerificationAttempts = pgTable('mfa_verification_attempts', {
  id: serial('id').primaryKey(),
  patientId: uuid('patient_id').notNull().references(() => patient.patientId, { onDelete: 'cascade' }),
  mfaMethod: varchar('mfa_method', { length: 20 }).notNull(),
  codeHash: varchar('code_hash', { length: 255 }),
  ipAddress: inet('ip_address'),
  userAgent: text('user_agent'),
  success: boolean('success').default(false),
  attemptedAt: timestamp('attempted_at').defaultNow(),
  expiresAt: timestamp('expires_at'),
});

// ============================================================================
// PATIENT GUARDIAN RELATIONSHIP (For minors and dependent access)
// ============================================================================

export const patientGuardianRelationship = pgTable('patient_guardian_relationship', {
  id: serial('id').primaryKey(),
  patientId: uuid('patient_id').notNull().references(() => patient.patientId, { onDelete: 'cascade' }),
  guardianName: varchar('guardian_name', { length: 255 }).notNull(),
  guardianRelationship: varchar('guardian_relationship', { length: 50 }).notNull(),
  guardianPhone: varchar('guardian_phone', { length: 20 }),
  guardianEmail: varchar('guardian_email', { length: 255 }),
  verified: boolean('verified').default(false),
  verifiedAt: timestamp('verified_at'),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

// ============================================================================
// HIPAA AUDIT LOGGING (Enhanced version of existing audit_log) (NEW)
// ============================================================================

export const hipaaAuditLog = pgTable('hipaa_audit_log', {
  id: serial('id').primaryKey(),
  patientId: uuid('patient_id'),
  action: varchar('action', { length: 100 }).notNull(),
  actorId: varchar('actor_id', { length: 255 }).notNull(),
  actorType: varchar('actor_type', { length: 50 }).notNull(),
  ipAddress: inet('ip_address'),
  userAgent: text('user_agent'),
  accessedData: jsonb('accessed_data'),
  timestamp: timestamp('timestamp').defaultNow(),
  hipaaComplianceNote: text('hipaa_compliance_note'),
});

// ============================================================================
// CONSENT MANAGEMENT (NEW)
// ============================================================================

export const patientConsents = pgTable('patient_consents', {
  id: serial('id').primaryKey(),
  patientId: uuid('patient_id').notNull().references(() => patient.patientId),
  consentType: varchar('consent_type', { length: 100 }).notNull(),
  granted: boolean('granted').notNull(),
  grantedAt: timestamp('granted_at'),
  revokedAt: timestamp('revoked_at'),
  consentDocumentUrl: text('consent_document_url'),
  ipAddress: inet('ip_address'),
  signatureData: text('signature_data'),
  createdAt: timestamp('created_at').defaultNow(),
});

// ============================================================================
// FAMILY / EMERGENCY ACCESS (NEW)
// ============================================================================

export const familyAccess = pgTable('family_access', {
  id: serial('id').primaryKey(),
  patientId: uuid('patient_id').notNull().references(() => patient.patientId),
  guardianPatientId: uuid('guardian_patient_id').notNull().references(() => patient.patientId),
  relationship: varchar('relationship', { length: 50 }).notNull(),
  accessLevel: varchar('access_level', { length: 20 }).notNull(),
  approvedAt: timestamp('approved_at').defaultNow(),
  expiresAt: timestamp('expires_at'),
  consentDocumentUrl: text('consent_document_url'),
  isActive: boolean('is_active').default(true),
});

// ============================================================================
// PHASE 1: IDENTITY ARCHITECTURE TABLES (UPI-first, Entra External ID)
// ============================================================================

// users - Authentication principals (patients and caregivers)
export const users = pgTable('users', {
  userId: uuid('user_id').primaryKey().default(sql`gen_random_uuid()`),
  patientId: uuid('patient_id').references(() => patient.patientId), // NULL for caregiver/staff-only accounts
  displayName: text('display_name'),
  email: text('email'),
  phoneNormalized: text('phone_normalized'),
  isLocked: boolean('is_locked').default(false),
  mfaEnabled: boolean('mfa_enabled').default(false),
  createdAt: timestamp('created_at').defaultNow(),
  lastLogin: timestamp('last_login'),
}, (table) => ({
  emailIdx: sql`CREATE INDEX IF NOT EXISTS idx_users_email ON users (lower(email))`,
  phoneIdx: sql`CREATE INDEX IF NOT EXISTS idx_users_phone ON users (phone_normalized)`,
}));

// credentials - Consolidated password/PIN/WebAuthn storage
export const credentials = pgTable('credentials', {
  credentialId: uuid('credential_id').primaryKey().default(sql`gen_random_uuid()`),
  userId: uuid('user_id').notNull().references(() => users.userId, { onDelete: 'cascade' }),
  credentialType: text('credential_type').notNull(), // 'password','pin','webauthn'
  passwordHash: text('password_hash'),
  passwordSalt: text('password_salt'),
  pinHash: text('pin_hash'),
  createdAt: timestamp('created_at').defaultNow(),
  lastUsedAt: timestamp('last_used_at'),
});

// external_identities - Map Entra/social provider subjects to users
export const externalIdentities = pgTable('external_identities', {
  id: uuid('id').primaryKey().default(sql`gen_random_uuid()`),
  userId: uuid('user_id').notNull().references(() => users.userId, { onDelete: 'cascade' }),
  provider: text('provider').notNull(),
  providerSub: text('provider_sub').notNull(),
  createdAt: timestamp('created_at').defaultNow(),
}, (table) => ({
  providerSubUnique: uniqueIndex('external_identities_provider_sub_unique').on(table.provider, table.providerSub),
}));

// proxy_access - Caregiver delegations (patients -> delegate users)
export const proxyAccess = pgTable('proxy_access', {
  id: uuid('id').primaryKey().default(sql`gen_random_uuid()`),
  patientId: uuid('patient_id').notNull().references(() => patient.patientId, { onDelete: 'cascade' }),
  delegateUserId: uuid('delegate_user_id').notNull().references(() => users.userId, { onDelete: 'cascade' }),
  grantedByUserId: uuid('granted_by_user_id').references(() => users.userId),
  scopes: jsonb('scopes'),
  status: text('status').default('active'),
  startAt: timestamp('start_at').defaultNow(),
  endAt: timestamp('end_at'),
  createdAt: timestamp('created_at').defaultNow(),
});

// verification_evidence - ID verification file references
export const verificationEvidence = pgTable('verification_evidence', {
  id: uuid('id').primaryKey().default(sql`gen_random_uuid()`),
  patientId: uuid('patient_id').notNull().references(() => patient.patientId, { onDelete: 'cascade' }),
  evidenceType: text('evidence_type'),
  fileRef: text('file_ref'), // link to encrypted object store
  hashedName: text('hashed_name'),
  uploadedBy: uuid('uploaded_by'),
  uploadedAt: timestamp('uploaded_at').defaultNow(),
  retentionPolicy: text('retention_policy'),
});

// staff_invites - Secure patient invite system
export const staffInvites = pgTable('staff_invites', {
  id: uuid('id').primaryKey().default(sql`gen_random_uuid()`),
  patientId: uuid('patient_id').references(() => patient.patientId, { onDelete: 'cascade' }),
  invitedByStaffId: uuid('invited_by_staff_id'),
  inviteTokenHash: text('invite_token_hash'),
  deliveryChannel: text('delivery_channel'),
  expiresAt: timestamp('expires_at'),
  usedAt: timestamp('used_at'),
  createdAt: timestamp('created_at').defaultNow(),
});

// empi_records - Store EMPI metadata for audit
export const empiRecords = pgTable('empi_records', {
  id: uuid('id').primaryKey().default(sql`gen_random_uuid()`),
  patientId: uuid('patient_id').references(() => patient.patientId),
  empiPayload: jsonb('empi_payload'),
  score: decimal('score', { precision: 10, scale: 2 }),
  createdAt: timestamp('created_at').defaultNow(),
});

// merge_tickets - Patient duplicate merge management
export const mergeTickets = pgTable('merge_tickets', {
  id: uuid('id').primaryKey().default(sql`gen_random_uuid()`),
  sourcePatientId: uuid('source_patient_id').references(() => patient.patientId, { onDelete: 'restrict' }),
  targetPatientId: uuid('target_patient_id').references(() => patient.patientId, { onDelete: 'restrict' }),
  status: text('status').default('open'),
  createdBy: uuid('created_by'),
  approvedBy: uuid('approved_by'),
  createdAt: timestamp('created_at').defaultNow(),
  resolvedAt: timestamp('resolved_at'),
});

// attempt_counters - Rate limiting tracking
export const attemptCounters = pgTable('attempt_counters', {
  id: uuid('id').primaryKey().default(sql`gen_random_uuid()`),
  contextType: text('context_type'),
  contextValue: text('context_value'),
  count: integer('count').default(0),
  lastAttempt: timestamp('last_attempt'),
});

// failed_login_attempts - Track failed login attempts and account lockouts
export const failedLoginAttempts = pgTable('failed_login_attempts', {
  id: serial('id').primaryKey(),
  healthId: varchar('health_id', { length: 100 }).notNull(),
  patientId: uuid('patient_id').references(() => patient.patientId),
  failedAttempts: integer('failed_attempts').default(0).notNull(),
  lockedUntil: timestamp('locked_until'),
  lastAttemptAt: timestamp('last_attempt_at').defaultNow(),
  ipAddress: inet('ip_address'),
  userAgent: text('user_agent'),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
}, (table) => ({
  healthIdIdx: uniqueIndex('failed_login_attempts_health_id_unique').on(table.healthId),
}));

// ============================================================================
// RELATIONS
// ============================================================================

export const patientRelations = relations(patient, ({ many }) => ({
  appointments: many(appointments),
  medicalRecords: many(medicalRecords),
  billingRecords: many(billingRecords),
  identityDocuments: many(patientIdentityDocuments),
  sessions: many(patientSessions),
  consents: many(patientConsents),
  familyAccessAsPatient: many(familyAccess, { relationName: 'patient' }),
  familyAccessAsGuardian: many(familyAccess, { relationName: 'guardian' }),
  duplicateCandidatesA: many(duplicateCandidates, { relationName: 'patientA' }),
  duplicateCandidatesB: many(duplicateCandidates, { relationName: 'patientB' }),
  authIdentities: many(authIdentity),
}));

export const doctorsRelations = relations(doctors, ({ many }) => ({
  appointments: many(appointments),
  medicalRecords: many(medicalRecords),
}));

export const appointmentsRelations = relations(appointments, ({ one, many }) => ({
  patient: one(patient, { fields: [appointments.patientId], references: [patient.patientId] }),
  doctor: one(doctors, { fields: [appointments.doctorId], references: [doctors.id] }),
  medicalRecords: many(medicalRecords),
  billingRecords: many(billingRecords),
}));

export const medicalRecordsRelations = relations(medicalRecords, ({ one }) => ({
  patient: one(patient, { fields: [medicalRecords.patientId], references: [patient.patientId] }),
  doctor: one(doctors, { fields: [medicalRecords.doctorId], references: [doctors.id] }),
  appointment: one(appointments, { fields: [medicalRecords.appointmentId], references: [appointments.id] }),
}));

export const billingRecordsRelations = relations(billingRecords, ({ one }) => ({
  patient: one(patient, { fields: [billingRecords.patientId], references: [patient.patientId] }),
  appointment: one(appointments, { fields: [billingRecords.appointmentId], references: [appointments.id] }),
}));

export const duplicateCandidatesRelations = relations(duplicateCandidates, ({ one }) => ({
  patientA: one(patient, { fields: [duplicateCandidates.patientAId], references: [patient.patientId], relationName: 'patientA' }),
  patientB: one(patient, { fields: [duplicateCandidates.patientBId], references: [patient.patientId], relationName: 'patientB' }),
}));

export const patientIdentityDocumentsRelations = relations(patientIdentityDocuments, ({ one }) => ({
  patient: one(patient, { fields: [patientIdentityDocuments.patientId], references: [patient.patientId] }),
}));

export const patientSessionsRelations = relations(patientSessions, ({ one }) => ({
  patient: one(patient, { fields: [patientSessions.patientId], references: [patient.patientId] }),
}));

export const patientConsentsRelations = relations(patientConsents, ({ one }) => ({
  patient: one(patient, { fields: [patientConsents.patientId], references: [patient.patientId] }),
}));

export const familyAccessRelations = relations(familyAccess, ({ one }) => ({
  patient: one(patient, { fields: [familyAccess.patientId], references: [patient.patientId], relationName: 'patient' }),
  guardian: one(patient, { fields: [familyAccess.guardianPatientId], references: [patient.patientId], relationName: 'guardian' }),
}));

export const authIdentityRelations = relations(authIdentity, ({ one }) => ({
  patient: one(patient, { fields: [authIdentity.patientId], references: [patient.patientId] }),
}));

// ============================================================================
// EXPORT TYPES
// ============================================================================

export type Patient = typeof patient.$inferSelect;
export type InsertPatient = typeof patient.$inferInsert;
export type Doctor = typeof doctors.$inferSelect;
export type InsertDoctor = typeof doctors.$inferInsert;
export type Appointment = typeof appointments.$inferSelect;
export type InsertAppointment = typeof appointments.$inferInsert;
export type MedicalRecord = typeof medicalRecords.$inferSelect;
export type InsertMedicalRecord = typeof medicalRecords.$inferInsert;
export type BillingRecord = typeof billingRecords.$inferSelect;
export type InsertBillingRecord = typeof billingRecords.$inferInsert;
export type DuplicateCandidate = typeof duplicateCandidates.$inferSelect;
export type InsertDuplicateCandidate = typeof duplicateCandidates.$inferInsert;
export type DuplicateAdjudication = typeof duplicateAdjudication.$inferSelect;
export type InsertDuplicateAdjudication = typeof duplicateAdjudication.$inferInsert;
export type PatientMergeAudit = typeof patientMergeAudit.$inferSelect;
export type InsertPatientMergeAudit = typeof patientMergeAudit.$inferInsert;
export type PatientIdentityDocument = typeof patientIdentityDocuments.$inferSelect;
export type InsertPatientIdentityDocument = typeof patientIdentityDocuments.$inferInsert;
export type PatientSession = typeof patientSessions.$inferSelect;
export type InsertPatientSession = typeof patientSessions.$inferInsert;
export type HipaaAuditLog = typeof hipaaAuditLog.$inferSelect;
export type InsertHipaaAuditLog = typeof hipaaAuditLog.$inferInsert;
export type PatientConsent = typeof patientConsents.$inferSelect;
export type InsertPatientConsent = typeof patientConsents.$inferInsert;
export type FamilyAccess = typeof familyAccess.$inferSelect;
export type InsertFamilyAccess = typeof familyAccess.$inferInsert;
export type AuthIdentity = typeof authIdentity.$inferSelect;
export type InsertAuthIdentity = typeof authIdentity.$inferInsert;
export type EntraOtpAttempt = typeof entraOtpAttempts.$inferSelect;
export type InsertEntraOtpAttempt = typeof entraOtpAttempts.$inferInsert;
export type OtpAttempt = typeof otpAttempt.$inferSelect;
export type InsertOtpAttempt = typeof otpAttempt.$inferInsert;
export type LinkToken = typeof linkToken.$inferSelect;
export type InsertLinkToken = typeof linkToken.$inferInsert;
export type AuditLog = typeof auditLog.$inferSelect;
export type InsertAuditLog = typeof auditLog.$inferInsert;

// Phase 1 types
export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;
export type Credential = typeof credentials.$inferSelect;
export type InsertCredential = typeof credentials.$inferInsert;
export type ExternalIdentity = typeof externalIdentities.$inferSelect;
export type InsertExternalIdentity = typeof externalIdentities.$inferInsert;
export type ProxyAccess = typeof proxyAccess.$inferSelect;
export type InsertProxyAccess = typeof proxyAccess.$inferInsert;
export type VerificationEvidence = typeof verificationEvidence.$inferSelect;
export type InsertVerificationEvidence = typeof verificationEvidence.$inferInsert;
export type StaffInvite = typeof staffInvites.$inferSelect;
export type InsertStaffInvite = typeof staffInvites.$inferInsert;
export type EmpiRecord = typeof empiRecords.$inferSelect;
export type InsertEmpiRecord = typeof empiRecords.$inferInsert;
export type MergeTicket = typeof mergeTickets.$inferSelect;
export type InsertMergeTicket = typeof mergeTickets.$inferInsert;
export type AttemptCounter = typeof attemptCounters.$inferSelect;
export type InsertAttemptCounter = typeof attemptCounters.$inferInsert;

// New table types
export type Branch = typeof branches.$inferSelect;
export type InsertBranch = typeof branches.$inferInsert;
export type DoctorSchedule = typeof doctorSchedules.$inferSelect;
export type InsertDoctorSchedule = typeof doctorSchedules.$inferInsert;
export type ScheduleException = typeof scheduleExceptions.$inferSelect;
export type InsertScheduleException = typeof scheduleExceptions.$inferInsert;
export type DocumentType = typeof documentTypes.$inferSelect;
export type InsertDocumentType = typeof documentTypes.$inferInsert;
export type PatientDocument = typeof patientDocuments.$inferSelect;
export type InsertPatientDocument = typeof patientDocuments.$inferInsert;
export type ServiceCategory = typeof serviceCategories.$inferSelect;
export type InsertServiceCategory = typeof serviceCategories.$inferInsert;
export type RateCard = typeof rateCards.$inferSelect;
export type InsertRateCard = typeof rateCards.$inferInsert;
export type DoctorPricing = typeof doctorPricing.$inferSelect;
export type InsertDoctorPricing = typeof doctorPricing.$inferInsert;
export type SurgeryPricing = typeof surgeryPricing.$inferSelect;
export type InsertSurgeryPricing = typeof surgeryPricing.$inferInsert;
export type PricingPackage = typeof pricingPackages.$inferSelect;
export type InsertPricingPackage = typeof pricingPackages.$inferInsert;
export type StaffUser = typeof staffUsers.$inferSelect;
export type InsertStaffUser = typeof staffUsers.$inferInsert;
export type StaffRole = typeof staffRoles.$inferSelect;
export type InsertStaffRole = typeof staffRoles.$inferInsert;
export type SurgeryType = typeof surgeryTypes.$inferSelect;
export type InsertSurgeryType = typeof surgeryTypes.$inferInsert;
export type PreAuthorization = typeof preAuthorizations.$inferSelect;
export type InsertPreAuthorization = typeof preAuthorizations.$inferInsert;
export type ClaimTracking = typeof claimsTracking.$inferSelect;
export type InsertClaimTracking = typeof claimsTracking.$inferInsert;
