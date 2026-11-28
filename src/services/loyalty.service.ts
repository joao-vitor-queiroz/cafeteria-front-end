import { ApiResponse } from '@/types';
import { LoyaltyCard } from '@/types/loyalty';


// Serviço do Cartão Fidelidade.

export const loyaltyService = {
  async getCards(): Promise<LoyaltyCard[]> {
    const response = await fetch('/api/cartoes-fidelidade', { cache: 'no-store' });

    if (!response.ok) {
      throw new Error('Falha ao carregar os cartões fidelidade.');
    }

    const result: ApiResponse<LoyaltyCard[]> = await response.json();
    return result.data ?? [];
  },
};
