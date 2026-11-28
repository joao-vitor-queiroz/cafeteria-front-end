export interface LoyaltyCard {
  id: string;
  nomeCliente: string;
  pontos: number;
  dataEmissao: string;
}

// Pontos necessários para ganhar a recompensa (ex: um café grátis)
export const POINTS_GOAL = 100;
