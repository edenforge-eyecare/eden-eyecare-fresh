import type { PatientTypeInfo } from '../types/appointment';

export const PATIENT_TYPES: PatientTypeInfo[] = [
  {
    value: 'General',
    label: 'General / Self-Pay',
    description: 'Standard consultation with full payment',
    requiresPreAuth: false,
    coveragePercentage: 0,
  },
  {
    value: 'Aarogyasri',
    label: 'Aarogyasri',
    description: 'Andhra Pradesh/Telangana government health scheme for BPL families',
    requiresPreAuth: true,
    coveragePercentage: 100,
  },
  {
    value: 'CGHS',
    label: 'CGHS (Central Government Health Scheme)',
    description: 'Health scheme for central government employees and pensioners',
    requiresPreAuth: false,
    coveragePercentage: 100,
  },
  {
    value: 'ECHS',
    label: 'ECHS (Ex-Servicemen Contributory Health Scheme)',
    description: 'Health scheme for ex-servicemen and their dependents',
    requiresPreAuth: false,
    coveragePercentage: 100,
  },
  {
    value: 'Railways',
    label: 'Railways Medical',
    description: 'Health scheme for railway employees and their families',
    requiresPreAuth: false,
    coveragePercentage: 100,
  },
  {
    value: 'ESI',
    label: 'ESI (Employee State Insurance)',
    description: 'Social security scheme for workers in organized sector',
    requiresPreAuth: false,
    coveragePercentage: 100,
  },
  {
    value: 'Insurance/TPA',
    label: 'Insurance / TPA',
    description: 'Private insurance or Third Party Administrator coverage',
    requiresPreAuth: true,
    coveragePercentage: 80,
  },
  {
    value: 'PMJAY',
    label: 'PMJAY (Ayushman Bharat)',
    description: 'National health protection scheme covering eligible families',
    requiresPreAuth: true,
    coveragePercentage: 100,
  },
  {
    value: 'State Health Scheme',
    label: 'State Health Scheme',
    description: 'State government employee health scheme',
    requiresPreAuth: false,
    coveragePercentage: 100,
  },
  {
    value: 'Corporate',
    label: 'Corporate / Company Insurance',
    description: 'Corporate tie-ups and company-sponsored health plans',
    requiresPreAuth: true,
    coveragePercentage: 90,
  },
];

export function getPatientTypeInfo(patientType: string): PatientTypeInfo | undefined {
  return PATIENT_TYPES.find((pt) => pt.value === patientType);
}

export function requiresPreAuthorization(patientType: string): boolean {
  const info = getPatientTypeInfo(patientType);
  return info?.requiresPreAuth || false;
}

export function getCoveragePercentage(patientType: string): number {
  const info = getPatientTypeInfo(patientType);
  return info?.coveragePercentage || 0;
}
