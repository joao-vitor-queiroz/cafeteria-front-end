import type { ApiResponse } from '@/types';
import type { Cliente } from '@/types/client';

interface ClientesApiResponse extends ApiResponse<Cliente[]> {
  message?: string;
}

export const clientService = {
  async getClients(): Promise<Cliente[]> {
    const response = await fetch('/api/clientes', {
      cache: 'no-store',
    });
    const result: ClientesApiResponse = await response.json();

    if (!response.ok || !result.success) {
      throw new Error(result.message || 'Não foi possível carregar os clientes.');
    }

    return result.data;
  },
};
