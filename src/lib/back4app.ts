import axios from 'axios';
import { serverEnv, isBack4AppConfigured } from './env';

export const back4app = axios.create({
  baseURL: serverEnv.BACK4APP_API_URL,
  headers: {
    'X-Parse-Application-Id': serverEnv.BACK4APP_APP_ID,
    'X-Parse-REST-API-Key': serverEnv.BACK4APP_REST_API_KEY,
    'Content-Type': 'application/json',
  },
});

export function getBack4AppError(error: unknown) {
  if (axios.isAxiosError(error)) {
    const data = error.response?.data as { error?: string; code?: number } | undefined;

    return {
      message: data?.error ?? error.message,
      status: error.response?.status ?? 502,
      code: data?.code,
    };
  }

  return {
    message: error instanceof Error ? error.message : 'Erro ao conectar ao Back4App.',
    status: 502,
    code: undefined,
  };
}

export function isBack4AppReady() {
  return isBack4AppConfigured();
}
