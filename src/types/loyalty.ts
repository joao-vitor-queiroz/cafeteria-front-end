export interface LoyaltyCard {
  id: string;
  // Chave do cliente dono do cartão (mesma convenção usada em Pedido: idCliente)
  idCliente?: string;
  // Dados vindos da classe Cliente. Ficam vazios se o cartão não estiver vinculado a nenhum cliente
  nomeCliente?: string;
  emailCliente?: string;
  pontos: number;
  dataEmissao: string;
}

// Pontos necessários para ganhar a recompensa (ex: um café grátis)
export const POINTS_GOAL = 100;
