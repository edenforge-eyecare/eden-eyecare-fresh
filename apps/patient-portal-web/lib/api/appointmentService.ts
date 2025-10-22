import type {
  Branch,
  BranchDoctor,
  DailyAvailability,
  Appointment,
  AppointmentDetails,
  BookAppointmentRequest,
  RescheduleAppointmentRequest,
  EstimateCostRequest,
  CostEstimate,
  ApiResponse,
  BookingResponse,
  ActionResponse,
} from '../types/appointment';

class AppointmentServiceClient {
  private baseUrl: string;

  constructor() {
    this.baseUrl = '/api';
  }

  private async fetchWithAuth<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    try {
      const response = await fetch(`${this.baseUrl}${endpoint}`, {
        ...options,
        headers: {
          'Content-Type': 'application/json',
          ...options.headers,
        },
        credentials: 'include',
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ message: response.statusText }));
        return {
          success: false,
          error: errorData.message || `HTTP ${response.status}: ${response.statusText}`,
        };
      }

      const data = await response.json();
      
      if (data.success === false) {
        return {
          success: false,
          error: data.message || 'Request failed',
        };
      }

      return {
        success: true,
        data: data.data || data,
        message: data.message,
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Network error occurred',
      };
    }
  }

  async getBranches(): Promise<ApiResponse<Branch[]>> {
    return this.fetchWithAuth<Branch[]>('/branches');
  }

  async getBranchById(branchId: number): Promise<ApiResponse<Branch>> {
    return this.fetchWithAuth<Branch>(`/branches/${branchId}`);
  }

  async getBranchDoctors(branchId: number): Promise<ApiResponse<BranchDoctor[]>> {
    return this.fetchWithAuth<BranchDoctor[]>(`/branches/${branchId}/doctors`);
  }

  async getDoctorAvailability(
    doctorId: string,
    branchId: number,
    date: string
  ): Promise<ApiResponse<DailyAvailability>> {
    const params = new URLSearchParams({
      branchId: branchId.toString(),
      date,
    });
    return this.fetchWithAuth<DailyAvailability>(
      `/availability/${doctorId}?${params}`
    );
  }

  async getPatientAppointments(
    patientId: string,
    status?: 'scheduled' | 'completed' | 'cancelled'
  ): Promise<ApiResponse<AppointmentDetails[]>> {
    const params = new URLSearchParams({ patientId });
    if (status) {
      params.append('status', status);
    }
    return this.fetchWithAuth<AppointmentDetails[]>(`/appointments?${params}`);
  }

  async getAppointmentById(
    appointmentId: number,
    patientId: string
  ): Promise<ApiResponse<AppointmentDetails>> {
    const params = new URLSearchParams({ patientId });
    return this.fetchWithAuth<AppointmentDetails>(
      `/appointments/${appointmentId}?${params}`
    );
  }

  async bookAppointment(
    request: BookAppointmentRequest
  ): Promise<ApiResponse<BookingResponse>> {
    return this.fetchWithAuth<BookingResponse>('/appointments', {
      method: 'POST',
      body: JSON.stringify(request),
    });
  }

  async rescheduleAppointment(
    appointmentId: number,
    patientId: string,
    request: RescheduleAppointmentRequest
  ): Promise<ApiResponse<ActionResponse>> {
    const params = new URLSearchParams({ patientId });
    return this.fetchWithAuth<ActionResponse>(
      `/appointments/${appointmentId}/reschedule?${params}`,
      {
        method: 'PUT',
        body: JSON.stringify(request),
      }
    );
  }

  async cancelAppointment(
    appointmentId: number,
    patientId: string
  ): Promise<ApiResponse<ActionResponse>> {
    const params = new URLSearchParams({ patientId });
    return this.fetchWithAuth<ActionResponse>(
      `/appointments/${appointmentId}/cancel?${params}`,
      {
        method: 'PUT',
      }
    );
  }

  async estimateCost(request: EstimateCostRequest): Promise<ApiResponse<CostEstimate>> {
    return this.fetchWithAuth<CostEstimate>('/appointments/estimate-cost', {
      method: 'POST',
      body: JSON.stringify(request),
    });
  }
}

export const appointmentService = new AppointmentServiceClient();
