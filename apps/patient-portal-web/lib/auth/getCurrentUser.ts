import { cookies } from 'next/headers';
import { sessionService } from '../sessionService';

export interface CurrentUser {
  patientId: string;
  sessionToken: string;
}

export async function getCurrentUser(): Promise<CurrentUser | null> {
  try {
    const cookieStore = await cookies();
    const sessionToken = cookieStore.get('session_token');

    if (!sessionToken || !sessionToken.value) {
      return null;
    }

    const session = await sessionService.getSession(sessionToken.value, 'authenticated');

    if (!session || !session.patientId) {
      return null;
    }

    return {
      patientId: session.patientId,
      sessionToken: sessionToken.value,
    };
  } catch (error) {
    console.error('Error getting current user:', error);
    return null;
  }
}

export async function requireAuth(): Promise<CurrentUser> {
  const user = await getCurrentUser();
  
  if (!user) {
    throw new Error('Authentication required');
  }
  
  return user;
}
