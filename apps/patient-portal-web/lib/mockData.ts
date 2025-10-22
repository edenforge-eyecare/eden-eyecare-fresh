export interface Patient {
  id: string;
  healthId: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  profilePhoto: string;
  lastLogin: string;
  profileCompleteness: number;
}

export interface Appointment {
  id: string;
  doctorId: string;
  doctorName: string;
  doctorSpecialty: string;
  doctorPhoto: string;
  date: string;
  time: string;
  type: 'in-person' | 'teleconsult';
  location: string;
  reason: string;
  status: 'upcoming' | 'completed' | 'cancelled';
  notes?: string;
}

export interface LabResult {
  id: string;
  testName: string;
  category: string;
  date: string;
  status: 'normal' | 'abnormal' | 'pending';
  results: {
    parameter: string;
    value: string;
    unit: string;
    normalRange: string;
    flag?: 'high' | 'low';
  }[];
  orderedBy: string;
  reportUrl?: string;
}

export interface Prescription {
  id: string;
  medicationName: string;
  genericName?: string;
  dosage: string;
  frequency: string;
  route: string;
  prescribedBy: string;
  prescribedDate: string;
  startDate: string;
  endDate?: string;
  refillsRemaining: number;
  instructions: string;
  status: 'active' | 'expired' | 'discontinued';
}

export interface Message {
  id: string;
  threadId: string;
  from: string;
  fromType: 'patient' | 'doctor' | 'staff';
  to: string;
  subject: string;
  content: string;
  timestamp: string;
  read: boolean;
  attachments?: string[];
}

export interface Notification {
  id: string;
  category: 'appointment' | 'message' | 'billing' | 'lab-result' | 'pharmacy' | 'optical' | 'general';
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  actionUrl?: string;
}

export interface InsurancePolicy {
  id: string;
  policyName: string;
  policyNumber: string;
  memberId: string;
  groupNumber: string;
  carrier: string;
  type: 'Medical' | 'Vision' | 'Dental';
  effectiveDate: string;
  expiryDate?: string;
  status: 'active' | 'inactive' | 'pending';
  coverageDetails: {
    deductible: number;
    deductibleMet: number;
    outOfPocketMax: number;
    outOfPocketMet: number;
    copayPrimaryCare: number;
    copaySpecialist: number;
  };
}

export interface InsuranceClaim {
  id: string;
  policyId: string;
  policyName: string;
  claimNumber: string;
  serviceDate: string;
  provider: string;
  diagnosisCode: string;
  procedureCode: string;
  billedAmount: number;
  allowedAmount?: number;
  paidAmount?: number;
  patientResponsibility?: number;
  status: 'submitted' | 'processing' | 'approved' | 'denied' | 'paid';
  submittedDate: string;
  processedDate?: string;
  notes?: string;
}

export interface Invoice {
  id: string;
  invoiceNumber: string;
  date: string;
  dueDate: string;
  serviceDate: string;
  serviceDescription: string;
  provider: string;
  items: {
    description: string;
    quantity: number;
    unitPrice: number;
    total: number;
  }[];
  subtotal: number;
  insuranceApplied: number;
  discounts: number;
  taxes: number;
  totalAmount: number;
  amountPaid: number;
  amountDue: number;
  status: 'outstanding' | 'paid' | 'partial' | 'overdue';
  relatedClaimId?: string;
}

export interface PharmacyOrder {
  id: string;
  orderNumber: string;
  orderDate: string;
  prescriptionId: string;
  medications: {
    medicationId: string;
    name: string;
    quantity: number;
    price: number;
  }[];
  deliveryMethod: 'home-delivery' | 'pickup';
  deliveryAddress?: string;
  pharmacyLocation?: string;
  subtotal: number;
  insuranceApplied: number;
  total: number;
  status: 'received' | 'processing' | 'packed' | 'shipped' | 'delivered' | 'ready-for-pickup';
  trackingNumber?: string;
  estimatedDelivery?: string;
  actualDelivery?: string;
}

export interface EyewearOrder {
  id: string;
  orderNumber: string;
  orderDate: string;
  frameId: string;
  frameName: string;
  framePrice: number;
  lensOptions: {
    type: string;
    material: string;
    coatings: string[];
    tint: string;
    price: number;
  };
  prescriptionId?: string;
  subtotal: number;
  insuranceApplied: number;
  total: number;
  status: 'received' | 'lens-grinding' | 'quality-check' | 'shipped' | 'delivered';
  estimatedDelivery?: string;
  actualDelivery?: string;
  trackingNumber?: string;
}

export interface LinkedDevice {
  id: string;
  type: 'smart-watch' | 'bp-monitor' | 'glucose-meter' | 'stethoscope';
  name: string;
  manufacturer: string;
  model: string;
  pairedDate: string;
  lastSync: string;
  batteryLevel?: number;
  status: 'connected' | 'disconnected' | 'syncing';
  readings: DeviceReading[];
}

export interface DeviceReading {
  id: string;
  timestamp: string;
  type: 'blood-pressure' | 'glucose' | 'heart-rate' | 'temperature' | 'weight';
  value: any;
  unit: string;
  notes?: string;
}

export interface MedicalRecord {
  id: string;
  visitDate: string;
  visitType: string;
  doctorName: string;
  specialty: string;
  chiefComplaint: string;
  diagnosis: string;
  treatmentPlan: string;
  vitals: {
    bloodPressure?: string;
    heartRate?: number;
    temperature?: number;
    weight?: number;
    height?: number;
  };
  prescriptionsIssued: string[];
  labTestsOrdered: string[];
  notes: string;
  attachments?: string[];
}

export const mockPatient: Patient = {
  id: 'PT-001',
  healthId: 'EH-2025-A12345',
  firstName: 'Sarah',
  lastName: 'Johnson',
  email: 'sarah.johnson@email.com',
  phone: '+1 (555) 123-4567',
  dateOfBirth: '1985-06-15',
  profilePhoto: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400',
  lastLogin: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
  profileCompleteness: 85,
};

export const mockAppointments: Appointment[] = [
  {
    id: 'APT-001',
    doctorId: 'DOC-001',
    doctorName: 'Dr. Michael Chen',
    doctorSpecialty: 'Ophthalmologist',
    doctorPhoto: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400',
    date: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    time: '10:00 AM',
    type: 'in-person',
    location: 'Eye Care Center, Building A, Floor 2, Room 205',
    reason: 'Annual Eye Examination',
    status: 'upcoming',
  },
  {
    id: 'APT-002',
    doctorId: 'DOC-002',
    doctorName: 'Dr. Emily Rodriguez',
    doctorSpecialty: 'Retina Specialist',
    doctorPhoto: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400',
    date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    time: '2:30 PM',
    type: 'teleconsult',
    location: 'Virtual Consultation',
    reason: 'Follow-up: Retinal Examination',
    status: 'upcoming',
  },
  {
    id: 'APT-003',
    doctorId: 'DOC-001',
    doctorName: 'Dr. Michael Chen',
    doctorSpecialty: 'Ophthalmologist',
    doctorPhoto: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400',
    date: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    time: '11:00 AM',
    type: 'in-person',
    location: 'Eye Care Center, Building A, Floor 2, Room 205',
    reason: 'Vision Correction Consultation',
    status: 'completed',
    notes: 'Prescribed new glasses, follow-up in 3 months',
  },
];

export const mockLabResults: LabResult[] = [
  {
    id: 'LAB-001',
    testName: 'Comprehensive Eye Exam',
    category: 'Vision Test',
    date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    status: 'normal',
    results: [
      { parameter: 'Visual Acuity (OD)', value: '20/20', unit: '', normalRange: '20/20' },
      { parameter: 'Visual Acuity (OS)', value: '20/25', unit: '', normalRange: '20/20' },
      { parameter: 'Intraocular Pressure (OD)', value: '14', unit: 'mmHg', normalRange: '10-21 mmHg' },
      { parameter: 'Intraocular Pressure (OS)', value: '15', unit: 'mmHg', normalRange: '10-21 mmHg' },
    ],
    orderedBy: 'Dr. Michael Chen',
    reportUrl: '/reports/lab-001.pdf',
  },
  {
    id: 'LAB-002',
    testName: 'OCT Scan (Optical Coherence Tomography)',
    category: 'Imaging',
    date: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    status: 'normal',
    results: [
      { parameter: 'Retinal Thickness', value: '245', unit: 'μm', normalRange: '230-280 μm' },
      { parameter: 'Optic Nerve Head', value: 'Normal', unit: '', normalRange: 'Normal' },
    ],
    orderedBy: 'Dr. Emily Rodriguez',
    reportUrl: '/reports/lab-002.pdf',
  },
  {
    id: 'LAB-003',
    testName: 'Blood Glucose (Diabetic Screening)',
    category: 'Blood Test',
    date: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    status: 'abnormal',
    results: [
      { parameter: 'Fasting Blood Glucose', value: '128', unit: 'mg/dL', normalRange: '70-100 mg/dL', flag: 'high' },
      { parameter: 'HbA1c', value: '6.2', unit: '%', normalRange: '4.0-5.6%', flag: 'high' },
    ],
    orderedBy: 'Dr. Michael Chen',
    reportUrl: '/reports/lab-003.pdf',
  },
];

export const mockPrescriptions: Prescription[] = [
  {
    id: 'RX-001',
    medicationName: 'Latanoprost Eye Drops',
    genericName: 'Latanoprost Ophthalmic Solution',
    dosage: '0.005%',
    frequency: 'Once daily in the evening',
    route: 'Ophthalmic',
    prescribedBy: 'Dr. Michael Chen',
    prescribedDate: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    startDate: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    refillsRemaining: 3,
    instructions: 'Apply 1 drop in both eyes every evening. Remove contact lenses before use.',
    status: 'active',
  },
  {
    id: 'RX-002',
    medicationName: 'Artificial Tears',
    genericName: 'Hypromellose Eye Drops',
    dosage: '0.3%',
    frequency: 'As needed, up to 4 times daily',
    route: 'Ophthalmic',
    prescribedBy: 'Dr. Emily Rodriguez',
    prescribedDate: new Date(Date.now() - 45 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    startDate: new Date(Date.now() - 45 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    refillsRemaining: 5,
    instructions: 'Use as needed for dry eyes. May be used with contact lenses.',
    status: 'active',
  },
  {
    id: 'RX-003',
    medicationName: 'Prednisolone Eye Drops',
    genericName: 'Prednisolone Acetate Ophthalmic Suspension',
    dosage: '1%',
    frequency: 'Four times daily',
    route: 'Ophthalmic',
    prescribedBy: 'Dr. Michael Chen',
    prescribedDate: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    startDate: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    endDate: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    refillsRemaining: 0,
    instructions: 'Shake well before use. Apply 1 drop in affected eye 4 times daily.',
    status: 'expired',
  },
];

export const mockMessages: Message[] = [
  {
    id: 'MSG-001',
    threadId: 'THREAD-001',
    from: 'Dr. Michael Chen',
    fromType: 'doctor',
    to: mockPatient.firstName + ' ' + mockPatient.lastName,
    subject: 'Lab Results Available',
    content: 'Your recent lab results are now available. Everything looks good overall, but I noticed your blood glucose is slightly elevated. Let\'s discuss this at your next appointment.',
    timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    read: false,
  },
  {
    id: 'MSG-002',
    threadId: 'THREAD-002',
    from: 'Eye Care Billing',
    fromType: 'staff',
    to: mockPatient.firstName + ' ' + mockPatient.lastName,
    subject: 'Payment Received - Invoice #INV-2024-0345',
    content: 'Thank you for your payment of $150.00. Your account is now up to date.',
    timestamp: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    read: true,
  },
  {
    id: 'MSG-003',
    threadId: 'THREAD-003',
    from: 'Dr. Emily Rodriguez',
    fromType: 'doctor',
    to: mockPatient.firstName + ' ' + mockPatient.lastName,
    subject: 'Upcoming Teleconsult Reminder',
    content: 'This is a reminder about your teleconsult appointment next week. Please ensure you have a stable internet connection and your camera is working.',
    timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    read: false,
  },
];

export const mockNotifications: Notification[] = [
  {
    id: 'NOT-001',
    category: 'appointment',
    title: 'Upcoming Appointment Reminder',
    message: 'You have an appointment with Dr. Michael Chen in 3 days',
    timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
    read: false,
    actionUrl: '/dashboard/appointments',
  },
  {
    id: 'NOT-002',
    category: 'lab-result',
    title: 'Lab Results Available',
    message: 'Your Comprehensive Eye Exam results are now available',
    timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
    read: false,
    actionUrl: '/dashboard/lab-results',
  },
  {
    id: 'NOT-003',
    category: 'pharmacy',
    title: 'Prescription Refill Ready',
    message: 'Your Latanoprost prescription refill is ready for pickup',
    timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    read: true,
    actionUrl: '/dashboard/pharmacy/orders',
  },
  {
    id: 'NOT-004',
    category: 'message',
    title: 'New Message from Dr. Chen',
    message: 'You have a new message regarding your lab results',
    timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    read: false,
    actionUrl: '/dashboard/messages',
  },
];

export const mockInsurancePolicies: InsurancePolicy[] = [
  {
    id: 'POL-001',
    policyName: 'BlueCross BlueShield PPO',
    policyNumber: 'BCBS-987654321',
    memberId: 'MEM123456789',
    groupNumber: 'GRP-ABC-001',
    carrier: 'BlueCross BlueShield',
    type: 'Medical',
    effectiveDate: '2024-01-01',
    status: 'active',
    coverageDetails: {
      deductible: 1500,
      deductibleMet: 850,
      outOfPocketMax: 5000,
      outOfPocketMet: 1200,
      copayPrimaryCare: 25,
      copaySpecialist: 50,
    },
  },
  {
    id: 'POL-002',
    policyName: 'VSP Vision Care',
    policyNumber: 'VSP-456789123',
    memberId: 'VSP987654321',
    groupNumber: 'GRP-VSP-200',
    carrier: 'VSP Vision Care',
    type: 'Vision',
    effectiveDate: '2024-01-01',
    status: 'active',
    coverageDetails: {
      deductible: 0,
      deductibleMet: 0,
      outOfPocketMax: 500,
      outOfPocketMet: 120,
      copayPrimaryCare: 10,
      copaySpecialist: 10,
    },
  },
];

export const mockInsuranceClaims: InsuranceClaim[] = [
  {
    id: 'CLM-001',
    policyId: 'POL-001',
    policyName: 'BlueCross BlueShield PPO',
    claimNumber: 'CLM-2024-0012345',
    serviceDate: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    provider: 'Dr. Michael Chen, Eye Care Center',
    diagnosisCode: 'H52.4 - Presbyopia',
    procedureCode: '92014 - Comprehensive Eye Exam',
    billedAmount: 250.00,
    allowedAmount: 200.00,
    paidAmount: 150.00,
    patientResponsibility: 50.00,
    status: 'paid',
    submittedDate: new Date(Date.now() - 25 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    processedDate: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
  },
  {
    id: 'CLM-002',
    policyId: 'POL-002',
    policyName: 'VSP Vision Care',
    claimNumber: 'CLM-2024-0012346',
    serviceDate: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    provider: 'Eye Care Optical Shop',
    diagnosisCode: 'H52.13 - Myopia',
    procedureCode: 'V2020 - Single Vision Lenses',
    billedAmount: 350.00,
    allowedAmount: 300.00,
    paidAmount: 250.00,
    patientResponsibility: 50.00,
    status: 'processing',
    submittedDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
  },
];

export const mockInvoices: Invoice[] = [
  {
    id: 'INV-001',
    invoiceNumber: 'INV-2024-0345',
    date: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    dueDate: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    serviceDate: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    serviceDescription: 'Comprehensive Eye Examination',
    provider: 'Dr. Michael Chen',
    items: [
      { description: 'Comprehensive Eye Exam (92014)', quantity: 1, unitPrice: 250.00, total: 250.00 },
      { description: 'OCT Scan', quantity: 1, unitPrice: 150.00, total: 150.00 },
    ],
    subtotal: 400.00,
    insuranceApplied: 300.00,
    discounts: 0,
    taxes: 0,
    totalAmount: 100.00,
    amountPaid: 100.00,
    amountDue: 0,
    status: 'paid',
    relatedClaimId: 'CLM-001',
  },
  {
    id: 'INV-002',
    invoiceNumber: 'INV-2024-0456',
    date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    dueDate: new Date(Date.now() + 25 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    serviceDate: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    serviceDescription: 'Prescription Eyewear',
    provider: 'Eye Care Optical Shop',
    items: [
      { description: 'Designer Frame (Ray-Ban)', quantity: 1, unitPrice: 250.00, total: 250.00 },
      { description: 'Progressive Lenses', quantity: 1, unitPrice: 200.00, total: 200.00 },
      { description: 'Anti-Glare Coating', quantity: 1, unitPrice: 80.00, total: 80.00 },
    ],
    subtotal: 530.00,
    insuranceApplied: 250.00,
    discounts: 30.00,
    taxes: 0,
    totalAmount: 250.00,
    amountPaid: 0,
    amountDue: 250.00,
    status: 'outstanding',
    relatedClaimId: 'CLM-002',
  },
];

export const mockPharmacyOrders: PharmacyOrder[] = [
  {
    id: 'PO-001',
    orderNumber: 'PO-2024-001234',
    orderDate: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    prescriptionId: 'RX-001',
    medications: [
      { medicationId: 'MED-001', name: 'Latanoprost Eye Drops 0.005%', quantity: 1, price: 45.00 },
    ],
    deliveryMethod: 'home-delivery',
    deliveryAddress: '123 Main Street, Apt 4B, New York, NY 10001',
    subtotal: 45.00,
    insuranceApplied: 35.00,
    total: 10.00,
    status: 'delivered',
    trackingNumber: 'TRK123456789',
    estimatedDelivery: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    actualDelivery: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
  },
  {
    id: 'PO-002',
    orderNumber: 'PO-2024-001235',
    orderDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    prescriptionId: 'RX-002',
    medications: [
      { medicationId: 'MED-002', name: 'Artificial Tears 0.3%', quantity: 2, price: 24.00 },
    ],
    deliveryMethod: 'pickup',
    pharmacyLocation: 'Eye Care Pharmacy, Main Building',
    subtotal: 24.00,
    insuranceApplied: 0,
    total: 24.00,
    status: 'ready-for-pickup',
  },
];

export const mockEyewearOrders: EyewearOrder[] = [
  {
    id: 'EO-001',
    orderNumber: 'EO-2024-00123',
    orderDate: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    frameId: 'FRAME-001',
    frameName: 'Ray-Ban Classic Aviator - Gold',
    framePrice: 250.00,
    lensOptions: {
      type: 'Progressive',
      material: 'Polycarbonate',
      coatings: ['Anti-Glare', 'UV Protection', 'Scratch-Resistant'],
      tint: 'Clear',
      price: 280.00,
    },
    prescriptionId: 'EYERX-001',
    subtotal: 530.00,
    insuranceApplied: 250.00,
    total: 280.00,
    status: 'shipped',
    estimatedDelivery: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    trackingNumber: 'TRK987654321',
  },
];

export const mockLinkedDevices: LinkedDevice[] = [
  {
    id: 'DEV-001',
    type: 'smart-watch',
    name: 'Apple Watch Series 9',
    manufacturer: 'Apple',
    model: 'Series 9',
    pairedDate: new Date(Date.now() - 180 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    lastSync: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    batteryLevel: 78,
    status: 'connected',
    readings: [
      {
        id: 'READ-001',
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
        type: 'heart-rate',
        value: 72,
        unit: 'bpm',
      },
      {
        id: 'READ-002',
        timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
        type: 'heart-rate',
        value: 68,
        unit: 'bpm',
      },
    ],
  },
  {
    id: 'DEV-002',
    type: 'bp-monitor',
    name: 'Omron Blood Pressure Monitor',
    manufacturer: 'Omron',
    model: 'BP7450',
    pairedDate: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    lastSync: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(),
    status: 'connected',
    readings: [
      {
        id: 'READ-003',
        timestamp: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(),
        type: 'blood-pressure',
        value: { systolic: 120, diastolic: 80 },
        unit: 'mmHg',
      },
      {
        id: 'READ-004',
        timestamp: new Date(Date.now() - 36 * 60 * 60 * 1000).toISOString(),
        type: 'blood-pressure',
        value: { systolic: 118, diastolic: 78 },
        unit: 'mmHg',
      },
    ],
  },
];

export const mockMedicalRecords: MedicalRecord[] = [
  {
    id: 'MR-001',
    visitDate: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    visitType: 'Comprehensive Eye Exam',
    doctorName: 'Dr. Michael Chen',
    specialty: 'Ophthalmologist',
    chiefComplaint: 'Annual eye examination, noticed slight difficulty reading small print',
    diagnosis: 'Presbyopia (H52.4), Mild Myopia (H52.13)',
    treatmentPlan: 'Prescribed progressive lenses for vision correction. Continue regular eye exams annually.',
    vitals: {
      bloodPressure: '120/80',
      heartRate: 72,
      temperature: 98.6,
    },
    prescriptionsIssued: ['RX-001', 'RX-002'],
    labTestsOrdered: ['LAB-001'],
    notes: 'Patient reports good overall health. No significant changes since last visit. Continue current medications.',
  },
  {
    id: 'MR-002',
    visitDate: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    visitType: 'Retinal Screening',
    doctorName: 'Dr. Emily Rodriguez',
    specialty: 'Retina Specialist',
    chiefComplaint: 'Follow-up for diabetic retinopathy screening',
    diagnosis: 'No diabetic retinopathy detected',
    treatmentPlan: 'Continue blood glucose management. Return in 6 months for follow-up screening.',
    vitals: {
      bloodPressure: '125/82',
      heartRate: 75,
    },
    prescriptionsIssued: [],
    labTestsOrdered: ['LAB-002', 'LAB-003'],
    notes: 'Retinal examination shows no signs of diabetic retinopathy. Patient is managing blood glucose well.',
  },
];

export const mockData = {
  patient: mockPatient,
  appointments: mockAppointments,
  labResults: mockLabResults,
  prescriptions: mockPrescriptions,
  messages: mockMessages,
  notifications: mockNotifications,
  insurancePolicies: mockInsurancePolicies,
  insuranceClaims: mockInsuranceClaims,
  invoices: mockInvoices,
  pharmacyOrders: mockPharmacyOrders,
  eyewearOrders: mockEyewearOrders,
  linkedDevices: mockLinkedDevices,
  medicalRecords: mockMedicalRecords,
};
