export interface Branch {
  id: number;
  name: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  phone: string;
  email: string;
  timingsStart: string;
  timingsEnd: string;
  isActive: boolean;
}

export interface Doctor {
  id: number;
  name: string;
  specialization: string;
  education: string;
  yearsExperience: number;
  phone: string;
  email: string;
  photoUrl?: string;
  isActive: boolean;
  consultationFee: number;
}

export interface BranchDoctor {
  doctorId: string;
  doctorName: string;
  specialization: string;
  education: string;
  yearsExperience: number;
  consultationFee: number;
  photoUrl?: string;
}

export interface TimeSlot {
  time: string;
  isAvailable: boolean;
  isBooked: boolean;
  bookedBy?: string;
}

export interface DailyAvailability {
  doctorId: string;
  doctorName: string;
  specialization: string;
  branchId: number;
  date: string;
  isAvailable: boolean;
  reason?: string;
  slots: TimeSlot[];
}

export interface Appointment {
  id: number;
  patientId: string;
  doctorId: string;
  branchId: number;
  appointmentDate: string;
  appointmentTime: string;
  status: 'scheduled' | 'completed' | 'cancelled' | 'no-show';
  patientTypeAtBooking: string;
  appointmentCategory: 'OP' | 'Surgery';
  estimatedCost: number;
  schemeDiscount: number;
  patientPayable: number;
  reason?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface AppointmentDetails {
  id: number;
  patientId: string;
  doctorName: string;
  specialty: string;
  branchName: string;
  branchAddress: string;
  appointmentDate: string;
  appointmentTime: string;
  status: 'scheduled' | 'completed' | 'cancelled' | 'no-show';
  patientType: string;
  estimatedCost: number;
  schemeDiscount: number;
  patientPayable: number;
  reason?: string;
  notes?: string;
  createdAt: string;
}

export interface BookAppointmentRequest {
  patientId: string;
  doctorId: string;
  branchId: number;
  appointmentDate: string;
  appointmentTime: string;
  patientType: string;
  reason?: string;
  notes?: string;
}

export interface RescheduleAppointmentRequest {
  newAppointmentDate: string;
  newAppointmentTime: string;
}

export interface EstimateCostRequest {
  doctorId: string;
  patientType: string;
  branchId: number;
}

export interface CostEstimate {
  serviceCharge: number;
  schemeDiscount: number;
  patientPayable: number;
  discountPercentage: number;
  patientType: string;
}

export type PatientType = 
  | 'General'
  | 'Aarogyasri'
  | 'CGHS'
  | 'ECHS'
  | 'Railways'
  | 'ESI'
  | 'Insurance/TPA'
  | 'PMJAY'
  | 'State Health Scheme'
  | 'Corporate';

export interface PatientTypeInfo {
  value: PatientType;
  label: string;
  description: string;
  requiresPreAuth: boolean;
  coveragePercentage: number;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

export interface BookingResponse {
  success: boolean;
  message: string;
  appointmentId?: number;
}

export interface ActionResponse {
  success: boolean;
  message: string;
}
