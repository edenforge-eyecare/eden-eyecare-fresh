# Eye Hospital Management System

## Overview
This project is a comprehensive Eye Hospital Management System structured as a monorepo. It aims to provide a robust, scalable, and secure platform for managing eye hospital operations, patient interactions, and HR functions. The system integrates various applications, including a patient portal, an HR management system, and mobile applications, with a microservices backend, and a strong emphasis on HIPAA compliance. The business vision is to provide a world-class digital experience for patients and staff, leveraging modern technology to streamline healthcare operations.

## User Preferences
- Prefers working with the Patient Portal as the primary application
- Uses modern tech stack (Next.js, TypeScript, Tailwind CSS)
- Azure cloud integration ready but not required for basic functionality
- Favors modern, professional UI/UX designs with data visualization

## System Architecture
The project utilizes a monorepo structure with pnpm workspaces and Turbo for dependency management, ensuring shared code and consistent tooling.

**Active Workspace:**
- **Patient Portal Web** (apps/patient-portal-web): Primary patient-facing web application built with Next.js 14.2.33 with React 18.3.1
- **Packages** (packages/*): Shared UI components and utilities
- **Microservices** (microservices/*): Backend services implemented with .NET 8

**Excluded from Workspace:**
- **Hospital HR Portal Web**: Permanently removed (directory deleted October 2025) to prevent React version conflicts
- **Patient Mobile App**: Removed to eliminate React 18.2.0 (Expo dependency) from dependency tree

**Critical Note on React Versions:**
The workspace is configured to use **only React 18.3.1** throughout. The mobile app and HR portal were permanently removed from both pnpm-workspace.yaml AND the filesystem to prevent React version conflicts that caused "Invalid hook call" errors. The HR portal directory (apps/hospital-hr-portal-web) has been completely deleted. Never add apps with conflicting React versions to the workspace.

**Backend:**
- A microservices architecture implemented with .NET 8.
- **Appointment Service** (October 2025): C# .NET 8 microservice for appointment management with PostgreSQL integration, running on port 8099. Features:
  - Branch/facility management with doctor availability
  - Appointment booking, rescheduling, and cancellation
  - Indian healthcare patient type support (General, Aarogyasri, CGHS, ECHS, Railways, Insurance/TPA)
  - Cost estimation and billing with scheme discounts
  - Real-time slot availability checking
  - RESTful API with Swagger documentation at /swagger

**Database:**
- PostgreSQL, managed with Drizzle ORM. The schema includes tables for CDC de-duplication, government ID verification, session management, HIPAA audit logging, consent management, family/emergency access, and healthcare operations. Patient identity management is CDC-compliant.
- **Appointment Tables** (October 2025): Enhanced schema for appointment system with:
  - `branches`: Hospital branch/facility details (name, address, timings_start, timings_end, working_days)
  - `doctors`: Doctor profiles with credentials (first_name, last_name, specialization, license_number, education)
  - `branch_doctors`: Denormalized doctor assignments for quick lookups
  - `appointments`: Full appointment tracking with branch_id, appointment_time, patient_type_at_booking, appointment_category, estimated_cost, scheme_discount, patient_payable
  - `doctor_schedules`: Weekly availability patterns by branch
  - `schedule_exceptions`: Holiday/vacation blocking
  - `rate_cards`: Service pricing by specialty and patient type

**UI/UX Decisions:**
- **World-Class Login Screen**: Features a 50/50 split-screen design with an animated image carousel on the left and a vertically centered login form on the right.
- **Refined Design System**: Adheres to Epic MyChart/Kaiser Permanente standards for typography, input fields, buttons, spacing, and focus states. Uses a Medical Green (#2ecc71) gradient theme.
- **Responsive Design**: Mobile-first approach, stacking vertically on smaller screens and transitioning to a split layout on larger screens.
- **Modern Dashboard Sidebar** (October 2025 - Redesigned): Clean, professional Epic MyChart/Kaiser Permanente-inspired navigation with:
  - Clean white background with subtle border and shadow (removed heavy gradient for better UX)
  - Compact EyeCare logo with brand name and "Patient Portal" subtitle
  - Icon-first navigation with emerald badges for notifications (Lab Results: 2, Messages: 3, Prescriptions: 2)
  - Desktop: Starts collapsed (icon-only), expands on hover, manual toggle button available
  - Mobile: Auto-expands when opened to show full labeled navigation for touch users
  - Hydration-safe implementation with mounted state checks for all interactive buttons
  - Active state indicators (emerald background with left border accent)
  - Emerald color used strategically for active states and accents only
  - Hidden scrollbar for clean, modern appearance
  - Fixed sidebar position (non-scrolling) with independent main content scrolling
  - Settings and Sign Out actions at bottom with distinct hover states
  - All navigation routes verified and functional
  - Fully accessible on desktop and mobile with proper ARIA labels
- **Enhanced Top Navigation Bar** (October 2025): Professional top bar with:
  - Prominent global search with improved placeholder text
  - Emerald "Schedule" button for quick appointment booking
  - Notification bell with unread indicator and rich dropdown panel
  - Settings icon for quick access
  - Comprehensive user dropdown menu with profile info (name, Health ID, email), quick links (Profile, Medical Records, Settings), and Sign Out
  - User profile moved from sidebar to top bar for better space utilization
- **Modern Patient Dashboard**: Comprehensive 3-column responsive layout with a left navigation sidebar, a top bar for global actions, and a main content area displaying events, charts (e.g., Blood Pressure History using Recharts), and a right panel for calendar and upcoming appointments.
- **Modern Registration Flow**: A 5-step progressive signup experience with real-time validation, consent checkboxes, guardian fields for minors, and professional tooltips. Features a horizontal progress bar, country-specific phone validation, and proper API error surfacing.
- **Extended Profile (Optional)**: Comprehensive patient data collection using collapsible accordion sections for Personal Details, Addresses, and Emergency Contact.
- **MFA Setup**: Supports Authenticator App (TOTP), SMS OTP, and Email OTP with progressive setup flows.
- **Welcome Screen**: Professional post-registration screen with patient name, Health ID, and secure sign-out option.
- **UI Simplification & Button Layout**: Consistent styling for fields and buttons, with clear alignment for navigation (e.g., "Back" on left, "Next" on right).
- **InternationalPhoneInput Component**: Custom component for country code selection, flag icons, and real-time validation using libphonenumber-js.
- **ModernDatePicker Component**: Custom date picker with DD/MM/YYYY format, real-time validation, and a calendar UI.
- **Performance Optimized**: Uses fast client-side navigation (router.push) and `useTransition` for instant, non-blocking UI updates. Loading skeletons improve perceived load times.
- **Accessibility**: Implements ARIA live regions for screen reader error announcements, ensuring WCAG compliance.

**Patient Portal Modules (Frontend Prototype):**
- **Core Functionality**: Appointments (5-step booking, reschedule/cancel), Insurance (policies, claims, coverage), Messages (secure, thread-based), Lab Results (viewer, filters), Prescriptions (management, refill requests), Pharmacy (online catalog, cart), Optical Shop (eyewear, cart), Billing (history, invoices), Profile, Settings, Medical Records, Devices, and Telemedicine. All modules maintain a consistent design using the Medical Green theme and WCAG 2.2 Level AA compliance.

**Technical Implementations:**
- **Identity Schema**: UPI-first approach with dedicated tables for users, credentials, and verification, using Argon2id for password hashing.
- **Auth Service API**: REST endpoints for UPI validation, token exchange, EMPI matching, and staff operations, with HIPAA audit logging.
- **JWT Authentication System**: Centralized `JwtService` for access/refresh token generation/validation, secure storage, and account lockout.
- **De-duplication**: CDC-compliant patient identity management with strategic indexes.
- **Hybrid Authentication System**: Supports UPI, Phone (OTP), Email (OTP), and Social Sign-In (OAuth) with EMPI matching.
- **Session Management**: Secure HTTP-only cookie authentication with session revocation.
- **HIPAA Compliance**: PHI stored in PostgreSQL; authentication-only data in Entra External ID.
- **Account Recovery Flows**: Three comprehensive flows: Forgot Health ID, Forgot Password, and Account Locked (with auto-unlock and OTP-based manual unlock).
- **Account Lockout System**: Tracks failed login attempts, triggering a 30-minute lockout after 5 attempts.

**System Design Choices:**
- **Monorepo**: For shared code, consistent tooling, and simplified dependency management.
- **Microservices**: For independent development, deployment, and scaling.
- **Azure Integration**: Azure-ready with Bicep templates.
- **Security by Design**: Incorporates HIPAA audit logging, robust session management, and rate limiting.
- **Extensible Authentication**: Migration to Microsoft Entra External ID with Custom Authentication Extensions.

## External Dependencies
- **Microsoft Entra External ID**: For identity and access management.
- **Microsoft Graph API**: For Entra External ID user provisioning and management.
- **Twilio**: For SMS OTP delivery.
- **Google reCAPTCHA v3**: For bot protection.
- **PostgreSQL**: Primary relational database.
- **Drizzle ORM**: For interacting with PostgreSQL.
- **libphonenumber-js**: For phone number formatting and validation.
- **Expo**: For React Native mobile application development.