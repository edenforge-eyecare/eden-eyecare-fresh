import { mockData } from './mockData';
import type {
  Patient,
  Appointment,
  LabResult,
  Prescription,
  Message,
  Notification,
  InsurancePolicy,
  InsuranceClaim,
  Invoice,
  PharmacyOrder,
  EyewearOrder,
  LinkedDevice,
  MedicalRecord,
} from './mockData';
import { medicationsCatalog } from './catalogs/medicationsCatalog';
import { eyewearFramesCatalog, lensOptionsCatalog, contactLensesCatalog } from './catalogs/eyewearCatalog';
import { devicesCatalog } from './catalogs/devicesCatalog';

export const STORAGE_KEYS = {
  PATIENT: 'patient_data',
  APPOINTMENTS: 'appointments_data',
  LAB_RESULTS: 'lab_results_data',
  PRESCRIPTIONS: 'prescriptions_data',
  MESSAGES: 'messages_data',
  NOTIFICATIONS: 'notifications_data',
  INSURANCE_POLICIES: 'insurance_policies_data',
  INSURANCE_CLAIMS: 'insurance_claims_data',
  INVOICES: 'invoices_data',
  PHARMACY_ORDERS: 'pharmacy_orders_data',
  EYEWEAR_ORDERS: 'eyewear_orders_data',
  LINKED_DEVICES: 'linked_devices_data',
  MEDICAL_RECORDS: 'medical_records_data',
  MEDICATIONS_CATALOG: 'medications_catalog',
  EYEWEAR_CATALOG: 'eyewear_catalog',
  LENS_OPTIONS_CATALOG: 'lens_options_catalog',
  CONTACT_LENSES_CATALOG: 'contact_lenses_catalog',
  DEVICES_CATALOG: 'devices_catalog',
} as const;

const STORAGE_TO_MOCK_DATA_MAP: Record<string, keyof typeof mockData | string> = {
  [STORAGE_KEYS.PATIENT]: 'patient',
  [STORAGE_KEYS.APPOINTMENTS]: 'appointments',
  [STORAGE_KEYS.LAB_RESULTS]: 'labResults',
  [STORAGE_KEYS.PRESCRIPTIONS]: 'prescriptions',
  [STORAGE_KEYS.MESSAGES]: 'messages',
  [STORAGE_KEYS.NOTIFICATIONS]: 'notifications',
  [STORAGE_KEYS.INSURANCE_POLICIES]: 'insurancePolicies',
  [STORAGE_KEYS.INSURANCE_CLAIMS]: 'insuranceClaims',
  [STORAGE_KEYS.INVOICES]: 'invoices',
  [STORAGE_KEYS.PHARMACY_ORDERS]: 'pharmacyOrders',
  [STORAGE_KEYS.EYEWEAR_ORDERS]: 'eyewearOrders',
  [STORAGE_KEYS.LINKED_DEVICES]: 'linkedDevices',
  [STORAGE_KEYS.MEDICAL_RECORDS]: 'medicalRecords',
};

const CATALOG_DATA_MAP: Record<string, any> = {
  [STORAGE_KEYS.MEDICATIONS_CATALOG]: medicationsCatalog,
  [STORAGE_KEYS.EYEWEAR_CATALOG]: eyewearFramesCatalog,
  [STORAGE_KEYS.LENS_OPTIONS_CATALOG]: lensOptionsCatalog,
  [STORAGE_KEYS.CONTACT_LENSES_CATALOG]: contactLensesCatalog,
  [STORAGE_KEYS.DEVICES_CATALOG]: devicesCatalog,
};

export function initializeStorage() {
  if (typeof window === 'undefined') return;

  Object.entries(STORAGE_TO_MOCK_DATA_MAP).forEach(([storageKey, mockDataKey]) => {
    if (!localStorage.getItem(storageKey)) {
      const data = (mockData as any)[mockDataKey];
      if (data !== undefined) {
        localStorage.setItem(storageKey, JSON.stringify(data));
      }
    }
  });
  
  Object.entries(CATALOG_DATA_MAP).forEach(([storageKey, catalogData]) => {
    if (!localStorage.getItem(storageKey)) {
      localStorage.setItem(storageKey, JSON.stringify(catalogData));
    }
  });
}

export function getItem<T>(key: string, defaultValue: T): T {
  if (typeof window === 'undefined') return defaultValue;
  
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch (error) {
    console.error(`Error reading from localStorage key "${key}":`, error);
    return defaultValue;
  }
}

export function setItem<T>(key: string, value: T): void {
  if (typeof window === 'undefined') return;
  
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error(`Error writing to localStorage key "${key}":`, error);
  }
}

export function removeItem(key: string): void {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(key);
}

export function clearAll(): void {
  if (typeof window === 'undefined') return;
  Object.values(STORAGE_KEYS).forEach(key => {
    localStorage.removeItem(key);
  });
}

export const patientStorage = {
  get: (): Patient => getItem(STORAGE_KEYS.PATIENT, mockData.patient),
  set: (patient: Patient) => setItem(STORAGE_KEYS.PATIENT, patient),
  update: (updates: Partial<Patient>) => {
    const current = patientStorage.get();
    patientStorage.set({ ...current, ...updates });
  },
};

export const appointmentsStorage = {
  getAll: (): Appointment[] => getItem(STORAGE_KEYS.APPOINTMENTS, mockData.appointments),
  get: (id: string): Appointment | undefined => {
    const all = appointmentsStorage.getAll();
    return all.find(item => item.id === id);
  },
  add: (appointment: Appointment) => {
    const all = appointmentsStorage.getAll();
    setItem(STORAGE_KEYS.APPOINTMENTS, [...all, appointment]);
  },
  update: (id: string, updates: Partial<Appointment>) => {
    const all = appointmentsStorage.getAll();
    const updated = all.map(item => item.id === id ? { ...item, ...updates } : item);
    setItem(STORAGE_KEYS.APPOINTMENTS, updated);
  },
  delete: (id: string) => {
    const all = appointmentsStorage.getAll();
    const filtered = all.filter(item => item.id !== id);
    setItem(STORAGE_KEYS.APPOINTMENTS, filtered);
  },
};

export const labResultsStorage = {
  getAll: (): LabResult[] => getItem(STORAGE_KEYS.LAB_RESULTS, mockData.labResults),
  get: (id: string): LabResult | undefined => {
    const all = labResultsStorage.getAll();
    return all.find(item => item.id === id);
  },
  add: (labResult: LabResult) => {
    const all = labResultsStorage.getAll();
    setItem(STORAGE_KEYS.LAB_RESULTS, [...all, labResult]);
  },
};

export const prescriptionsStorage = {
  getAll: (): Prescription[] => getItem(STORAGE_KEYS.PRESCRIPTIONS, mockData.prescriptions),
  get: (id: string): Prescription | undefined => {
    const all = prescriptionsStorage.getAll();
    return all.find(item => item.id === id);
  },
  add: (prescription: Prescription) => {
    const all = prescriptionsStorage.getAll();
    setItem(STORAGE_KEYS.PRESCRIPTIONS, [...all, prescription]);
  },
  update: (id: string, updates: Partial<Prescription>) => {
    const all = prescriptionsStorage.getAll();
    const updated = all.map(item => item.id === id ? { ...item, ...updates } : item);
    setItem(STORAGE_KEYS.PRESCRIPTIONS, updated);
  },
};

export const messagesStorage = {
  getAll: (): Message[] => getItem(STORAGE_KEYS.MESSAGES, mockData.messages),
  get: (id: string): Message | undefined => {
    const all = messagesStorage.getAll();
    return all.find(item => item.id === id);
  },
  add: (message: Message) => {
    const all = messagesStorage.getAll();
    setItem(STORAGE_KEYS.MESSAGES, [...all, message]);
  },
  update: (id: string, updates: Partial<Message>) => {
    const all = messagesStorage.getAll();
    const updated = all.map(item => item.id === id ? { ...item, ...updates } : item);
    setItem(STORAGE_KEYS.MESSAGES, updated);
  },
  markAsRead: (id: string) => {
    messagesStorage.update(id, { read: true });
  },
  getUnreadCount: (): number => {
    const all = messagesStorage.getAll();
    return all.filter(msg => !msg.read).length;
  },
};

export const notificationsStorage = {
  getAll: (): Notification[] => getItem(STORAGE_KEYS.NOTIFICATIONS, mockData.notifications),
  get: (id: string): Notification | undefined => {
    const all = notificationsStorage.getAll();
    return all.find(item => item.id === id);
  },
  add: (notification: Notification) => {
    const all = notificationsStorage.getAll();
    setItem(STORAGE_KEYS.NOTIFICATIONS, [...all, notification]);
  },
  update: (id: string, updates: Partial<Notification>) => {
    const all = notificationsStorage.getAll();
    const updated = all.map(item => item.id === id ? { ...item, ...updates } : item);
    setItem(STORAGE_KEYS.NOTIFICATIONS, updated);
  },
  markAsRead: (id: string) => {
    notificationsStorage.update(id, { read: true });
  },
  markAllAsRead: () => {
    const all = notificationsStorage.getAll();
    const updated = all.map(item => ({ ...item, read: true }));
    setItem(STORAGE_KEYS.NOTIFICATIONS, updated);
  },
  getUnreadCount: (): number => {
    const all = notificationsStorage.getAll();
    return all.filter(notif => !notif.read).length;
  },
};

export const insurancePoliciesStorage = {
  getAll: (): InsurancePolicy[] => getItem(STORAGE_KEYS.INSURANCE_POLICIES, mockData.insurancePolicies),
  get: (id: string): InsurancePolicy | undefined => {
    const all = insurancePoliciesStorage.getAll();
    return all.find(item => item.id === id);
  },
  add: (policy: InsurancePolicy) => {
    const all = insurancePoliciesStorage.getAll();
    setItem(STORAGE_KEYS.INSURANCE_POLICIES, [...all, policy]);
  },
  update: (id: string, updates: Partial<InsurancePolicy>) => {
    const all = insurancePoliciesStorage.getAll();
    const updated = all.map(item => item.id === id ? { ...item, ...updates } : item);
    setItem(STORAGE_KEYS.INSURANCE_POLICIES, updated);
  },
};

export const insuranceClaimsStorage = {
  getAll: (): InsuranceClaim[] => getItem(STORAGE_KEYS.INSURANCE_CLAIMS, mockData.insuranceClaims),
  get: (id: string): InsuranceClaim | undefined => {
    const all = insuranceClaimsStorage.getAll();
    return all.find(item => item.id === id);
  },
  add: (claim: InsuranceClaim) => {
    const all = insuranceClaimsStorage.getAll();
    setItem(STORAGE_KEYS.INSURANCE_CLAIMS, [...all, claim]);
  },
  update: (id: string, updates: Partial<InsuranceClaim>) => {
    const all = insuranceClaimsStorage.getAll();
    const updated = all.map(item => item.id === id ? { ...item, ...updates } : item);
    setItem(STORAGE_KEYS.INSURANCE_CLAIMS, updated);
  },
};

export const invoicesStorage = {
  getAll: (): Invoice[] => getItem(STORAGE_KEYS.INVOICES, mockData.invoices),
  get: (id: string): Invoice | undefined => {
    const all = invoicesStorage.getAll();
    return all.find(item => item.id === id);
  },
  add: (invoice: Invoice) => {
    const all = invoicesStorage.getAll();
    setItem(STORAGE_KEYS.INVOICES, [...all, invoice]);
  },
  update: (id: string, updates: Partial<Invoice>) => {
    const all = invoicesStorage.getAll();
    const updated = all.map(item => item.id === id ? { ...item, ...updates } : item);
    setItem(STORAGE_KEYS.INVOICES, updated);
  },
  getOutstandingBalance: (): number => {
    const all = invoicesStorage.getAll();
    return all
      .filter(inv => inv.status === 'outstanding' || inv.status === 'partial')
      .reduce((sum, inv) => sum + inv.amountDue, 0);
  },
};

export const pharmacyOrdersStorage = {
  getAll: (): PharmacyOrder[] => getItem(STORAGE_KEYS.PHARMACY_ORDERS, mockData.pharmacyOrders),
  get: (id: string): PharmacyOrder | undefined => {
    const all = pharmacyOrdersStorage.getAll();
    return all.find(item => item.id === id);
  },
  add: (order: PharmacyOrder) => {
    const all = pharmacyOrdersStorage.getAll();
    setItem(STORAGE_KEYS.PHARMACY_ORDERS, [...all, order]);
  },
  update: (id: string, updates: Partial<PharmacyOrder>) => {
    const all = pharmacyOrdersStorage.getAll();
    const updated = all.map(item => item.id === id ? { ...item, ...updates } : item);
    setItem(STORAGE_KEYS.PHARMACY_ORDERS, updated);
  },
};

export const eyewearOrdersStorage = {
  getAll: (): EyewearOrder[] => getItem(STORAGE_KEYS.EYEWEAR_ORDERS, mockData.eyewearOrders),
  get: (id: string): EyewearOrder | undefined => {
    const all = eyewearOrdersStorage.getAll();
    return all.find(item => item.id === id);
  },
  add: (order: EyewearOrder) => {
    const all = eyewearOrdersStorage.getAll();
    setItem(STORAGE_KEYS.EYEWEAR_ORDERS, [...all, order]);
  },
  update: (id: string, updates: Partial<EyewearOrder>) => {
    const all = eyewearOrdersStorage.getAll();
    const updated = all.map(item => item.id === id ? { ...item, ...updates } : item);
    setItem(STORAGE_KEYS.EYEWEAR_ORDERS, updated);
  },
};

export const linkedDevicesStorage = {
  getAll: (): LinkedDevice[] => getItem(STORAGE_KEYS.LINKED_DEVICES, mockData.linkedDevices),
  get: (id: string): LinkedDevice | undefined => {
    const all = linkedDevicesStorage.getAll();
    return all.find(item => item.id === id);
  },
  add: (device: LinkedDevice) => {
    const all = linkedDevicesStorage.getAll();
    setItem(STORAGE_KEYS.LINKED_DEVICES, [...all, device]);
  },
  update: (id: string, updates: Partial<LinkedDevice>) => {
    const all = linkedDevicesStorage.getAll();
    const updated = all.map(item => item.id === id ? { ...item, ...updates } : item);
    setItem(STORAGE_KEYS.LINKED_DEVICES, updated);
  },
  delete: (id: string) => {
    const all = linkedDevicesStorage.getAll();
    const filtered = all.filter(item => item.id !== id);
    setItem(STORAGE_KEYS.LINKED_DEVICES, filtered);
  },
};

export const medicalRecordsStorage = {
  getAll: (): MedicalRecord[] => getItem(STORAGE_KEYS.MEDICAL_RECORDS, mockData.medicalRecords),
  get: (id: string): MedicalRecord | undefined => {
    const all = medicalRecordsStorage.getAll();
    return all.find(item => item.id === id);
  },
  add: (record: MedicalRecord) => {
    const all = medicalRecordsStorage.getAll();
    setItem(STORAGE_KEYS.MEDICAL_RECORDS, [...all, record]);
  },
};

export function generateId(prefix: string): string {
  const timestamp = Date.now();
  const random = Math.floor(Math.random() * 1000);
  return `${prefix}-${timestamp}-${random}`;
}
