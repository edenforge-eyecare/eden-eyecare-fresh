interface CurrentUserResponse {
  patientId: string;
}

interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
}

export async function getCurrentUser(): Promise<ApiResponse<CurrentUserResponse>> {
  try {
    const response = await fetch('/api/user/current', {
      credentials: 'include',
    });

    if (!response.ok) {
      return {
        success: false,
        message: response.status === 401 ? 'Not authenticated' : 'Failed to fetch user',
      };
    }

    const data = await response.json();
    return data;
  } catch (error) {
    return {
      success: false,
      message: 'Network error occurred',
    };
  }
}
