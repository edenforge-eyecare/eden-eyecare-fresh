CREATE TABLE "appointments" (
	"id" serial PRIMARY KEY NOT NULL,
	"patient_id" uuid NOT NULL,
	"doctor_id" integer NOT NULL,
	"branch_id" integer,
	"appointment_date" timestamp NOT NULL,
	"appointment_time" varchar(10),
	"duration" integer DEFAULT 15,
	"appointment_category" varchar(50) DEFAULT 'OP',
	"consultation_type" varchar(50) DEFAULT 'in-person',
	"status" varchar(50) DEFAULT 'scheduled' NOT NULL,
	"reason" text,
	"notes" text,
	"patient_type_at_booking" varchar(50),
	"estimated_cost" numeric(10, 2),
	"scheme_discount" numeric(10, 2),
	"patient_payable" numeric(10, 2),
	"final_cost" numeric(10, 2),
	"booked_by_staff_id" integer,
	"booked_by_type" varchar(50) DEFAULT 'patient',
	"documents_verified" boolean DEFAULT false,
	"confirmation_sent" boolean DEFAULT false,
	"reminder_sent" boolean DEFAULT false,
	"created_at" timestamp DEFAULT now(),
	"updated_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "attempt_counters" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"context_type" text,
	"context_value" text,
	"count" integer DEFAULT 0,
	"last_attempt" timestamp
);
--> statement-breakpoint
CREATE TABLE "audit_log" (
	"id" serial PRIMARY KEY NOT NULL,
	"patient_id" uuid,
	"action" varchar(100) NOT NULL,
	"actor" varchar(255),
	"actor_id" uuid,
	"actor_type" varchar(50),
	"resource_type" varchar(50),
	"resource_id" uuid,
	"ip" varchar(45),
	"ip_address" varchar(45),
	"user_agent" varchar(500),
	"details" text,
	"metadata" jsonb,
	"meta" jsonb,
	"timestamp" timestamp DEFAULT now(),
	"created_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "auth_identity" (
	"id" serial PRIMARY KEY NOT NULL,
	"patient_id" uuid NOT NULL,
	"identity_provider" varchar(50) NOT NULL,
	"provider_user_id" varchar(255) NOT NULL,
	"access_token" text,
	"refresh_token" text,
	"token_expiry" timestamp,
	"created_at" timestamp DEFAULT now(),
	"updated_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "billing_records" (
	"id" serial PRIMARY KEY NOT NULL,
	"patient_id" uuid NOT NULL,
	"appointment_id" integer,
	"amount" numeric(10, 2) NOT NULL,
	"status" varchar(50) DEFAULT 'pending' NOT NULL,
	"payment_method" varchar(50),
	"stripe_payment_id" varchar(255),
	"invoice_number" varchar(100),
	"due_date" timestamp,
	"paid_at" timestamp,
	"created_at" timestamp DEFAULT now(),
	"updated_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "branches" (
	"id" serial PRIMARY KEY NOT NULL,
	"branch_name" varchar(255) NOT NULL,
	"address" text NOT NULL,
	"city" varchar(100) NOT NULL,
	"state" varchar(100) NOT NULL,
	"postal_code" varchar(20),
	"phone" varchar(20) NOT NULL,
	"email" varchar(255),
	"working_hours" jsonb,
	"is_active" boolean DEFAULT true,
	"created_at" timestamp DEFAULT now(),
	"updated_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "claims_tracking" (
	"id" serial PRIMARY KEY NOT NULL,
	"patient_id" uuid NOT NULL,
	"appointment_id" integer,
	"billing_id" integer,
	"claim_type" varchar(50) NOT NULL,
	"submission_method" varchar(50) NOT NULL,
	"claim_amount" numeric(10, 2) NOT NULL,
	"claim_status" varchar(50) DEFAULT 'pending',
	"submitted_date" timestamp,
	"approved_date" timestamp,
	"paid_date" timestamp,
	"reimbursement_amount" numeric(10, 2),
	"rejection_reason" text,
	"submitted_by_staff_id" integer,
	"claim_documents" jsonb,
	"created_at" timestamp DEFAULT now(),
	"updated_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "credentials" (
	"credential_id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" uuid NOT NULL,
	"credential_type" text NOT NULL,
	"password_hash" text,
	"password_salt" text,
	"pin_hash" text,
	"created_at" timestamp DEFAULT now(),
	"last_used_at" timestamp
);
--> statement-breakpoint
CREATE TABLE "doctor_pricing" (
	"id" serial PRIMARY KEY NOT NULL,
	"doctor_id" integer NOT NULL,
	"service_id" integer,
	"custom_price" numeric(10, 2) NOT NULL,
	"effective_from" timestamp NOT NULL,
	"effective_to" timestamp,
	"is_active" boolean DEFAULT true,
	"created_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "doctor_schedules" (
	"id" serial PRIMARY KEY NOT NULL,
	"doctor_id" integer NOT NULL,
	"branch_id" integer NOT NULL,
	"day_of_week" integer NOT NULL,
	"start_time" varchar(10) NOT NULL,
	"end_time" varchar(10) NOT NULL,
	"slot_duration_minutes" integer DEFAULT 15,
	"is_available" boolean DEFAULT true,
	"created_at" timestamp DEFAULT now(),
	"updated_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "doctors" (
	"id" serial PRIMARY KEY NOT NULL,
	"email" varchar(255) NOT NULL,
	"first_name" varchar(100) NOT NULL,
	"last_name" varchar(100) NOT NULL,
	"phone" varchar(20),
	"specialization" varchar(100) NOT NULL,
	"license_number" varchar(50) NOT NULL,
	"years_experience" integer,
	"education" text,
	"profile_photo" text,
	"rating" numeric(3, 2),
	"consultation_types" jsonb,
	"is_active" boolean DEFAULT true,
	"created_at" timestamp DEFAULT now(),
	"updated_at" timestamp DEFAULT now(),
	CONSTRAINT "doctors_email_unique" UNIQUE("email"),
	CONSTRAINT "doctors_license_number_unique" UNIQUE("license_number")
);
--> statement-breakpoint
CREATE TABLE "document_types" (
	"id" serial PRIMARY KEY NOT NULL,
	"patient_type" varchar(50) NOT NULL,
	"document_name" varchar(255) NOT NULL,
	"is_required" boolean DEFAULT true,
	"allowed_file_types" varchar(100) DEFAULT 'jpg,jpeg,png,pdf',
	"max_file_size_mb" integer DEFAULT 5,
	"expiry_required" boolean DEFAULT false,
	"description" text,
	"created_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "duplicate_adjudication" (
	"id" serial PRIMARY KEY NOT NULL,
	"patient_a_id" uuid NOT NULL,
	"patient_b_id" uuid NOT NULL,
	"decision" varchar(20) NOT NULL,
	"adjudicated_by" varchar(255) NOT NULL,
	"adjudicated_at" timestamp DEFAULT now(),
	"notes" text
);
--> statement-breakpoint
CREATE TABLE "duplicate_candidates" (
	"id" serial PRIMARY KEY NOT NULL,
	"patient_a_id" uuid NOT NULL,
	"patient_b_id" uuid NOT NULL,
	"similarity_score" integer NOT NULL,
	"blocking_key" varchar(100),
	"match_details" jsonb,
	"status" varchar(20) DEFAULT 'pending',
	"reviewed_by" varchar(255),
	"reviewed_at" timestamp,
	"review_notes" text,
	"created_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "empi_records" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"patient_id" uuid,
	"empi_payload" jsonb,
	"score" numeric(10, 2),
	"created_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "entra_otp_attempts" (
	"id" serial PRIMARY KEY NOT NULL,
	"phone" varchar(20) NOT NULL,
	"otp_hash" varchar(255) NOT NULL,
	"expires_at" timestamp NOT NULL,
	"verified_at" timestamp,
	"attempt_count" integer DEFAULT 0,
	"ip_address" "inet",
	"created_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "external_identities" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" uuid NOT NULL,
	"provider" text NOT NULL,
	"provider_sub" text NOT NULL,
	"created_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "failed_login_attempts" (
	"id" serial PRIMARY KEY NOT NULL,
	"health_id" varchar(100) NOT NULL,
	"patient_id" uuid,
	"failed_attempts" integer DEFAULT 0 NOT NULL,
	"locked_until" timestamp,
	"last_attempt_at" timestamp DEFAULT now(),
	"ip_address" "inet",
	"user_agent" text,
	"created_at" timestamp DEFAULT now(),
	"updated_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "family_access" (
	"id" serial PRIMARY KEY NOT NULL,
	"patient_id" uuid NOT NULL,
	"guardian_patient_id" uuid NOT NULL,
	"relationship" varchar(50) NOT NULL,
	"access_level" varchar(20) NOT NULL,
	"approved_at" timestamp DEFAULT now(),
	"expires_at" timestamp,
	"consent_document_url" text,
	"is_active" boolean DEFAULT true
);
--> statement-breakpoint
CREATE TABLE "hipaa_audit_log" (
	"id" serial PRIMARY KEY NOT NULL,
	"patient_id" uuid,
	"action" varchar(100) NOT NULL,
	"actor_id" varchar(255) NOT NULL,
	"actor_type" varchar(50) NOT NULL,
	"ip_address" "inet",
	"user_agent" text,
	"accessed_data" jsonb,
	"timestamp" timestamp DEFAULT now(),
	"hipaa_compliance_note" text
);
--> statement-breakpoint
CREATE TABLE "link_token" (
	"id" serial PRIMARY KEY NOT NULL,
	"token_hash" varchar(255) NOT NULL,
	"patient_id" uuid NOT NULL,
	"expires_at" timestamp NOT NULL,
	"used" boolean DEFAULT false,
	"used_at" timestamp,
	"verified" boolean DEFAULT false,
	"created_at" timestamp DEFAULT now(),
	CONSTRAINT "link_token_token_hash_unique" UNIQUE("token_hash")
);
--> statement-breakpoint
CREATE TABLE "medical_records" (
	"id" serial PRIMARY KEY NOT NULL,
	"patient_id" uuid NOT NULL,
	"doctor_id" integer NOT NULL,
	"appointment_id" integer,
	"record_date" timestamp NOT NULL,
	"diagnosis" text,
	"treatment" text,
	"prescription" text,
	"notes" text,
	"created_at" timestamp DEFAULT now(),
	"updated_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "merge_tickets" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"source_patient_id" uuid,
	"target_patient_id" uuid,
	"status" text DEFAULT 'open',
	"created_by" uuid,
	"approved_by" uuid,
	"created_at" timestamp DEFAULT now(),
	"resolved_at" timestamp
);
--> statement-breakpoint
CREATE TABLE "otp_attempt" (
	"id" serial PRIMARY KEY NOT NULL,
	"phone" varchar(20) NOT NULL,
	"otp_hash" varchar(255) NOT NULL,
	"expires_at" timestamp NOT NULL,
	"verified_at" timestamp,
	"attempt_count" integer DEFAULT 0,
	"ip_address" varchar(45),
	"created_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "patient" (
	"patient_id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"upi" text,
	"email" varchar(255),
	"phone" varchar(20) NOT NULL,
	"mobile" varchar(20),
	"full_name" varchar(255),
	"dob" timestamp,
	"mrn_encrypted" text,
	"status" varchar(50) DEFAULT 'active' NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL,
	"first_name" varchar(100),
	"last_name" varchar(100),
	"middle_name" varchar(100),
	"name_suffix" varchar(20),
	"full_name_standardized" varchar(255),
	"phone_standardized" varchar(20),
	"address" text,
	"address_line1" varchar(255),
	"address_line2" varchar(255),
	"city" varchar(100),
	"state" varchar(100),
	"postal_code" varchar(20),
	"country" varchar(100) DEFAULT 'India',
	"address_standardized" text,
	"soundex_last_name" varchar(10),
	"blocking_key" varchar(100),
	"entra_object_id" varchar(255),
	"system_email" varchar(255),
	"email_verified_at" timestamp,
	"govt_id_type" varchar(50),
	"govt_id_number" varchar(100),
	"govt_id_verified" boolean DEFAULT false,
	"trust_level" varchar(20) DEFAULT 'low',
	"title" varchar(20),
	"gender" varchar(20),
	"guardian_name" varchar(255),
	"emergency_contact" varchar(255),
	"emergency_phone" varchar(20),
	"patient_type" varchar(50),
	"source_of_patient" varchar(50),
	"referral_name" varchar(255),
	"referral_phone" varchar(20),
	"scheme_card_number" varchar(100),
	"scheme_valid_from" timestamp,
	"scheme_valid_to" timestamp,
	"eligibility_status" varchar(50) DEFAULT 'pending',
	"dependent_type" varchar(50),
	"employee_designation" varchar(100),
	"camp_name" varchar(255),
	"camp_date" timestamp,
	"blood_group" varchar(10),
	"occupation" varchar(100),
	"marital_status" varchar(20),
	"spouse_name" varchar(255),
	"permanent_address" jsonb,
	"insurance_provider" varchar(100),
	"insurance_id" varchar(100),
	"medical_history" text,
	"allergies" text,
	"recaptcha_score" numeric(3, 2),
	"addresses" jsonb,
	"identifiers" jsonb,
	"empi_score" numeric(5, 2),
	"empi_status" text DEFAULT 'unknown',
	"verified_method" text,
	"verified_by" uuid,
	"verification_at" timestamp,
	CONSTRAINT "patient_upi_unique" UNIQUE("upi"),
	CONSTRAINT "patient_entra_object_id_unique" UNIQUE("entra_object_id")
);
--> statement-breakpoint
CREATE TABLE "patient_consents" (
	"id" serial PRIMARY KEY NOT NULL,
	"patient_id" uuid NOT NULL,
	"consent_type" varchar(100) NOT NULL,
	"granted" boolean NOT NULL,
	"granted_at" timestamp,
	"revoked_at" timestamp,
	"consent_document_url" text,
	"ip_address" "inet",
	"signature_data" text,
	"created_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "patient_documents" (
	"id" serial PRIMARY KEY NOT NULL,
	"patient_id" uuid NOT NULL,
	"document_type_id" integer,
	"document_type" varchar(100) NOT NULL,
	"file_url" text NOT NULL,
	"file_name" varchar(255) NOT NULL,
	"mime_type" varchar(100) NOT NULL,
	"file_size_bytes" integer NOT NULL,
	"upload_date" timestamp DEFAULT now(),
	"verification_status" varchar(50) DEFAULT 'pending',
	"verified_by_staff_id" integer,
	"verification_date" timestamp,
	"rejection_reason" text,
	"is_expired" boolean DEFAULT false,
	"expiry_date" timestamp,
	"created_at" timestamp DEFAULT now(),
	"updated_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "patient_identity_documents" (
	"id" serial PRIMARY KEY NOT NULL,
	"patient_id" uuid NOT NULL,
	"document_type" varchar(50) NOT NULL,
	"document_number_encrypted" text,
	"document_number_last4" varchar(4),
	"document_file_url" text,
	"verified_at" timestamp,
	"verified_via" varchar(50),
	"verified_by" varchar(255),
	"verification_status" varchar(20) DEFAULT 'pending',
	"metadata" jsonb,
	"created_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "patient_merge_audit" (
	"id" serial PRIMARY KEY NOT NULL,
	"source_patient_id" uuid NOT NULL,
	"target_patient_id" uuid NOT NULL,
	"merged_by" varchar(255) NOT NULL,
	"merged_at" timestamp DEFAULT now(),
	"merge_data" jsonb,
	"can_unmerge" boolean DEFAULT true
);
--> statement-breakpoint
CREATE TABLE "patient_pin" (
	"id" serial PRIMARY KEY NOT NULL,
	"patient_id" uuid NOT NULL,
	"pin_hash" varchar(255) NOT NULL,
	"salt" varchar(255) NOT NULL,
	"failed_attempts" integer DEFAULT 0,
	"locked_until" timestamp,
	"created_at" timestamp DEFAULT now(),
	"updated_at" timestamp DEFAULT now(),
	CONSTRAINT "patient_pin_patient_id_unique" UNIQUE("patient_id")
);
--> statement-breakpoint
CREATE TABLE "patient_sessions" (
	"id" serial PRIMARY KEY NOT NULL,
	"patient_id" uuid NOT NULL,
	"session_token" varchar(255) NOT NULL,
	"device_fingerprint" varchar(255),
	"device_info" jsonb,
	"ip_address" "inet",
	"created_at" timestamp DEFAULT now(),
	"expires_at" timestamp NOT NULL,
	"last_activity_at" timestamp DEFAULT now(),
	"is_active" boolean DEFAULT true,
	CONSTRAINT "patient_sessions_session_token_unique" UNIQUE("session_token")
);
--> statement-breakpoint
CREATE TABLE "pre_authorizations" (
	"id" serial PRIMARY KEY NOT NULL,
	"patient_id" uuid NOT NULL,
	"appointment_id" integer,
	"insurance_company" varchar(255) NOT NULL,
	"policy_number" varchar(100) NOT NULL,
	"requested_amount" numeric(10, 2) NOT NULL,
	"approved_amount" numeric(10, 2),
	"status" varchar(50) DEFAULT 'pending',
	"request_date" timestamp DEFAULT now(),
	"approval_date" timestamp,
	"expiry_date" timestamp,
	"reference_number" varchar(100),
	"staff_notes" text,
	"created_by_staff_id" integer,
	"created_at" timestamp DEFAULT now(),
	"updated_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "pricing_packages" (
	"id" serial PRIMARY KEY NOT NULL,
	"package_name" varchar(255) NOT NULL,
	"description" text,
	"included_services" jsonb,
	"total_price" numeric(10, 2) NOT NULL,
	"discount_percentage" numeric(5, 2),
	"validity_days" integer DEFAULT 30,
	"is_active" boolean DEFAULT true,
	"created_at" timestamp DEFAULT now(),
	"updated_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "proxy_access" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"patient_id" uuid NOT NULL,
	"delegate_user_id" uuid NOT NULL,
	"granted_by_user_id" uuid,
	"scopes" jsonb,
	"status" text DEFAULT 'active',
	"start_at" timestamp DEFAULT now(),
	"end_at" timestamp,
	"created_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "rate_cards" (
	"id" serial PRIMARY KEY NOT NULL,
	"service_name" varchar(255) NOT NULL,
	"category_id" integer NOT NULL,
	"specialty" varchar(100),
	"base_price" numeric(10, 2) NOT NULL,
	"effective_from" timestamp NOT NULL,
	"effective_to" timestamp,
	"is_active" boolean DEFAULT true,
	"created_at" timestamp DEFAULT now(),
	"updated_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "schedule_exceptions" (
	"id" serial PRIMARY KEY NOT NULL,
	"doctor_id" integer NOT NULL,
	"branch_id" integer,
	"exception_date" timestamp NOT NULL,
	"reason" varchar(255) NOT NULL,
	"is_blocked" boolean DEFAULT true,
	"created_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "service_categories" (
	"id" serial PRIMARY KEY NOT NULL,
	"category_name" varchar(100) NOT NULL,
	"description" text,
	"is_active" boolean DEFAULT true,
	"created_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "staff_invites" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"patient_id" uuid,
	"invited_by_staff_id" uuid,
	"invite_token_hash" text,
	"delivery_channel" text,
	"expires_at" timestamp,
	"used_at" timestamp,
	"created_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "staff_roles" (
	"id" serial PRIMARY KEY NOT NULL,
	"role_name" varchar(50) NOT NULL,
	"permissions" jsonb,
	"description" text,
	"created_at" timestamp DEFAULT now(),
	CONSTRAINT "staff_roles_role_name_unique" UNIQUE("role_name")
);
--> statement-breakpoint
CREATE TABLE "staff_users" (
	"id" serial PRIMARY KEY NOT NULL,
	"email" varchar(255) NOT NULL,
	"first_name" varchar(100) NOT NULL,
	"last_name" varchar(100) NOT NULL,
	"phone" varchar(20),
	"role" varchar(50) NOT NULL,
	"department" varchar(100),
	"branch_id" integer,
	"is_active" boolean DEFAULT true,
	"created_at" timestamp DEFAULT now(),
	"updated_at" timestamp DEFAULT now(),
	CONSTRAINT "staff_users_email_unique" UNIQUE("email")
);
--> statement-breakpoint
CREATE TABLE "surgery_pricing" (
	"id" serial PRIMARY KEY NOT NULL,
	"surgery_name" varchar(255) NOT NULL,
	"surgery_code" varchar(50),
	"specialty" varchar(100) NOT NULL,
	"base_price" numeric(10, 2) NOT NULL,
	"package_available" boolean DEFAULT false,
	"estimated_duration" integer,
	"requires_pre_auth" boolean DEFAULT false,
	"created_at" timestamp DEFAULT now(),
	"updated_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "surgery_types" (
	"id" serial PRIMARY KEY NOT NULL,
	"surgery_name" varchar(255) NOT NULL,
	"specialty" varchar(100) NOT NULL,
	"estimated_duration" integer,
	"requires_pre_auth" boolean DEFAULT false,
	"description" text,
	"created_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "users" (
	"user_id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"patient_id" uuid,
	"display_name" text,
	"email" text,
	"phone_normalized" text,
	"is_locked" boolean DEFAULT false,
	"mfa_enabled" boolean DEFAULT false,
	"created_at" timestamp DEFAULT now(),
	"last_login" timestamp
);
--> statement-breakpoint
CREATE TABLE "verification_evidence" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"patient_id" uuid NOT NULL,
	"evidence_type" text,
	"file_ref" text,
	"hashed_name" text,
	"uploaded_by" uuid,
	"uploaded_at" timestamp DEFAULT now(),
	"retention_policy" text
);
--> statement-breakpoint
ALTER TABLE "appointments" ADD CONSTRAINT "appointments_patient_id_patient_patient_id_fk" FOREIGN KEY ("patient_id") REFERENCES "public"."patient"("patient_id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "appointments" ADD CONSTRAINT "appointments_doctor_id_doctors_id_fk" FOREIGN KEY ("doctor_id") REFERENCES "public"."doctors"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "appointments" ADD CONSTRAINT "appointments_branch_id_branches_id_fk" FOREIGN KEY ("branch_id") REFERENCES "public"."branches"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "auth_identity" ADD CONSTRAINT "auth_identity_patient_id_patient_patient_id_fk" FOREIGN KEY ("patient_id") REFERENCES "public"."patient"("patient_id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "billing_records" ADD CONSTRAINT "billing_records_patient_id_patient_patient_id_fk" FOREIGN KEY ("patient_id") REFERENCES "public"."patient"("patient_id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "billing_records" ADD CONSTRAINT "billing_records_appointment_id_appointments_id_fk" FOREIGN KEY ("appointment_id") REFERENCES "public"."appointments"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "claims_tracking" ADD CONSTRAINT "claims_tracking_patient_id_patient_patient_id_fk" FOREIGN KEY ("patient_id") REFERENCES "public"."patient"("patient_id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "claims_tracking" ADD CONSTRAINT "claims_tracking_appointment_id_appointments_id_fk" FOREIGN KEY ("appointment_id") REFERENCES "public"."appointments"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "claims_tracking" ADD CONSTRAINT "claims_tracking_billing_id_billing_records_id_fk" FOREIGN KEY ("billing_id") REFERENCES "public"."billing_records"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "claims_tracking" ADD CONSTRAINT "claims_tracking_submitted_by_staff_id_staff_users_id_fk" FOREIGN KEY ("submitted_by_staff_id") REFERENCES "public"."staff_users"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "credentials" ADD CONSTRAINT "credentials_user_id_users_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("user_id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "doctor_pricing" ADD CONSTRAINT "doctor_pricing_doctor_id_doctors_id_fk" FOREIGN KEY ("doctor_id") REFERENCES "public"."doctors"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "doctor_pricing" ADD CONSTRAINT "doctor_pricing_service_id_rate_cards_id_fk" FOREIGN KEY ("service_id") REFERENCES "public"."rate_cards"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "doctor_schedules" ADD CONSTRAINT "doctor_schedules_doctor_id_doctors_id_fk" FOREIGN KEY ("doctor_id") REFERENCES "public"."doctors"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "doctor_schedules" ADD CONSTRAINT "doctor_schedules_branch_id_branches_id_fk" FOREIGN KEY ("branch_id") REFERENCES "public"."branches"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "duplicate_adjudication" ADD CONSTRAINT "duplicate_adjudication_patient_a_id_patient_patient_id_fk" FOREIGN KEY ("patient_a_id") REFERENCES "public"."patient"("patient_id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "duplicate_adjudication" ADD CONSTRAINT "duplicate_adjudication_patient_b_id_patient_patient_id_fk" FOREIGN KEY ("patient_b_id") REFERENCES "public"."patient"("patient_id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "duplicate_candidates" ADD CONSTRAINT "duplicate_candidates_patient_a_id_patient_patient_id_fk" FOREIGN KEY ("patient_a_id") REFERENCES "public"."patient"("patient_id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "duplicate_candidates" ADD CONSTRAINT "duplicate_candidates_patient_b_id_patient_patient_id_fk" FOREIGN KEY ("patient_b_id") REFERENCES "public"."patient"("patient_id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "empi_records" ADD CONSTRAINT "empi_records_patient_id_patient_patient_id_fk" FOREIGN KEY ("patient_id") REFERENCES "public"."patient"("patient_id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "external_identities" ADD CONSTRAINT "external_identities_user_id_users_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("user_id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "failed_login_attempts" ADD CONSTRAINT "failed_login_attempts_patient_id_patient_patient_id_fk" FOREIGN KEY ("patient_id") REFERENCES "public"."patient"("patient_id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "family_access" ADD CONSTRAINT "family_access_patient_id_patient_patient_id_fk" FOREIGN KEY ("patient_id") REFERENCES "public"."patient"("patient_id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "family_access" ADD CONSTRAINT "family_access_guardian_patient_id_patient_patient_id_fk" FOREIGN KEY ("guardian_patient_id") REFERENCES "public"."patient"("patient_id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "link_token" ADD CONSTRAINT "link_token_patient_id_patient_patient_id_fk" FOREIGN KEY ("patient_id") REFERENCES "public"."patient"("patient_id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "medical_records" ADD CONSTRAINT "medical_records_patient_id_patient_patient_id_fk" FOREIGN KEY ("patient_id") REFERENCES "public"."patient"("patient_id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "medical_records" ADD CONSTRAINT "medical_records_doctor_id_doctors_id_fk" FOREIGN KEY ("doctor_id") REFERENCES "public"."doctors"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "medical_records" ADD CONSTRAINT "medical_records_appointment_id_appointments_id_fk" FOREIGN KEY ("appointment_id") REFERENCES "public"."appointments"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "merge_tickets" ADD CONSTRAINT "merge_tickets_source_patient_id_patient_patient_id_fk" FOREIGN KEY ("source_patient_id") REFERENCES "public"."patient"("patient_id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "merge_tickets" ADD CONSTRAINT "merge_tickets_target_patient_id_patient_patient_id_fk" FOREIGN KEY ("target_patient_id") REFERENCES "public"."patient"("patient_id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "patient_consents" ADD CONSTRAINT "patient_consents_patient_id_patient_patient_id_fk" FOREIGN KEY ("patient_id") REFERENCES "public"."patient"("patient_id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "patient_documents" ADD CONSTRAINT "patient_documents_patient_id_patient_patient_id_fk" FOREIGN KEY ("patient_id") REFERENCES "public"."patient"("patient_id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "patient_documents" ADD CONSTRAINT "patient_documents_document_type_id_document_types_id_fk" FOREIGN KEY ("document_type_id") REFERENCES "public"."document_types"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "patient_identity_documents" ADD CONSTRAINT "patient_identity_documents_patient_id_patient_patient_id_fk" FOREIGN KEY ("patient_id") REFERENCES "public"."patient"("patient_id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "patient_merge_audit" ADD CONSTRAINT "patient_merge_audit_source_patient_id_patient_patient_id_fk" FOREIGN KEY ("source_patient_id") REFERENCES "public"."patient"("patient_id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "patient_merge_audit" ADD CONSTRAINT "patient_merge_audit_target_patient_id_patient_patient_id_fk" FOREIGN KEY ("target_patient_id") REFERENCES "public"."patient"("patient_id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "patient_pin" ADD CONSTRAINT "patient_pin_patient_id_patient_patient_id_fk" FOREIGN KEY ("patient_id") REFERENCES "public"."patient"("patient_id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "patient_sessions" ADD CONSTRAINT "patient_sessions_patient_id_patient_patient_id_fk" FOREIGN KEY ("patient_id") REFERENCES "public"."patient"("patient_id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "pre_authorizations" ADD CONSTRAINT "pre_authorizations_patient_id_patient_patient_id_fk" FOREIGN KEY ("patient_id") REFERENCES "public"."patient"("patient_id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "pre_authorizations" ADD CONSTRAINT "pre_authorizations_appointment_id_appointments_id_fk" FOREIGN KEY ("appointment_id") REFERENCES "public"."appointments"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "pre_authorizations" ADD CONSTRAINT "pre_authorizations_created_by_staff_id_staff_users_id_fk" FOREIGN KEY ("created_by_staff_id") REFERENCES "public"."staff_users"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "proxy_access" ADD CONSTRAINT "proxy_access_patient_id_patient_patient_id_fk" FOREIGN KEY ("patient_id") REFERENCES "public"."patient"("patient_id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "proxy_access" ADD CONSTRAINT "proxy_access_delegate_user_id_users_user_id_fk" FOREIGN KEY ("delegate_user_id") REFERENCES "public"."users"("user_id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "proxy_access" ADD CONSTRAINT "proxy_access_granted_by_user_id_users_user_id_fk" FOREIGN KEY ("granted_by_user_id") REFERENCES "public"."users"("user_id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "rate_cards" ADD CONSTRAINT "rate_cards_category_id_service_categories_id_fk" FOREIGN KEY ("category_id") REFERENCES "public"."service_categories"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "schedule_exceptions" ADD CONSTRAINT "schedule_exceptions_doctor_id_doctors_id_fk" FOREIGN KEY ("doctor_id") REFERENCES "public"."doctors"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "schedule_exceptions" ADD CONSTRAINT "schedule_exceptions_branch_id_branches_id_fk" FOREIGN KEY ("branch_id") REFERENCES "public"."branches"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "staff_invites" ADD CONSTRAINT "staff_invites_patient_id_patient_patient_id_fk" FOREIGN KEY ("patient_id") REFERENCES "public"."patient"("patient_id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "staff_users" ADD CONSTRAINT "staff_users_branch_id_branches_id_fk" FOREIGN KEY ("branch_id") REFERENCES "public"."branches"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "users" ADD CONSTRAINT "users_patient_id_patient_patient_id_fk" FOREIGN KEY ("patient_id") REFERENCES "public"."patient"("patient_id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "verification_evidence" ADD CONSTRAINT "verification_evidence_patient_id_patient_patient_id_fk" FOREIGN KEY ("patient_id") REFERENCES "public"."patient"("patient_id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE UNIQUE INDEX "external_identities_provider_sub_unique" ON "external_identities" USING btree ("provider","provider_sub");--> statement-breakpoint
CREATE UNIQUE INDEX "failed_login_attempts_health_id_unique" ON "failed_login_attempts" USING btree ("health_id");