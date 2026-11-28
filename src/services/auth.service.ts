import axios from 'axios';
import type { AuthSession, AuthUser } from '@/types/auth';

interface AuthApiResponse {
  success: boolean;
  message?: string;
  authenticated?: boolean;
  user?: AuthUser | null;
}

function getRequestErrorMessage(error: unknown): string {
  if (axios.isAxiosError<AuthApiResponse>(error)) {
    return error.response?.data?.message || 'Não foi possível concluir a solicitação.';
  }

  if (error instanceof Error) {
    return error.message;
  }

  return 'Não foi possível concluir a solicitação.';
}

async function postAuthRequest(
  endpoint: string,
  payload?: Record<string, string>
): Promise<AuthApiResponse> {
  try {
    const response = await axios.post<AuthApiResponse>(endpoint, payload, {
      withCredentials: true,
    });

    if (!response.data.success) {
      throw new Error(response.data.message || 'Não foi possível concluir a solicitação.');
    }

    return response.data;
  } catch (error) {
    throw new Error(getRequestErrorMessage(error));
  }
}

export const authService = {
  async signup(data: {
    name: string;
    email: string;
    password: string;
    phone: string;
    birthDate: string;
    address: string;
  }) {
    const result = await postAuthRequest('/api/auth/signup', data);
    return {
      authenticated: result.authenticated === true,
      user: result.user ?? null,
    };
  },

  async login(data: { identifier: string; password: string }) {
    const result = await postAuthRequest('/api/auth/login', data);
    if (!result.user) {
      throw new Error('Não foi possível iniciar a sessão.');
    }
    return result.user;
  },

  async logout(): Promise<void> {
    await postAuthRequest('/api/auth/logout');
  },

  async requestPasswordReset(email: string): Promise<void> {
    await postAuthRequest('/api/auth/password-reset', { email });
  },

  async getSession(): Promise<AuthSession> {
    try {
      const response = await axios.get<AuthApiResponse>('/api/auth/session', {
        withCredentials: true,
      });
      const result = response.data;

      if (!result.success) {
        throw new Error(result.message || 'Não foi possível verificar a sessão.');
      }

      return {
        authenticated: result.authenticated === true,
        user: result.user ?? null,
      };
    } catch (error) {
      throw new Error(getRequestErrorMessage(error));
    }
  },
};
