import { connection, NextResponse } from 'next/server';
import { parseClient, ParseObjectBase } from '@/lib/parse';
import { LoyaltyCard } from '@/types/loyalty';


interface ParseLoyaltyCard extends ParseObjectBase {
  nomeCliente: string;
  pontos: number;
  dataEmissao?: { __type: string; iso: string } | string;
}

// Dados de exemplo usados quando o Back4App não está configurado ou está vazio
const FALLBACK_CARDS: LoyaltyCard[] = [
  { id: 'card-1', nomeCliente: 'Maria Silva', pontos: 85, dataEmissao: '2026-01-15T10:00:00.000Z' },
  { id: 'card-2', nomeCliente: 'João Santos', pontos: 40, dataEmissao: '2026-03-02T14:30:00.000Z' },
  { id: 'card-3', nomeCliente: 'Ana Oliveira', pontos: 120, dataEmissao: '2025-11-20T09:15:00.000Z' },
  { id: 'card-4', nomeCliente: 'Carlos Pereira', pontos: 15, dataEmissao: '2026-10-05T16:45:00.000Z' },
];

/**
 * GET /api/cartoes-fidelidade
 * Lista os cartões fidelidade da classe CartaoFidelidade (Back4App).
 */
export async function GET() {
  // Garante que a rota roda a cada requisição (e não congelada no build)
  await connection();

  try {
    const results = await parseClient.query<ParseLoyaltyCard>('CartaoFidelidade', {
      order: '-pontos',
    });

    if (!results || results.length === 0) {
      return NextResponse.json({ success: true, data: FALLBACK_CARDS, isFallback: true });
    }

    const cards: LoyaltyCard[] = results.map((item) => {
      // Se não existir dataEmissao, usa a data de criação do registro
      const emissao =
        typeof item.dataEmissao === 'string'
          ? item.dataEmissao
          : item.dataEmissao?.iso ?? item.createdAt;

      return {
        id: item.objectId,
        nomeCliente: item.nomeCliente,
        pontos: item.pontos ?? 0,
        dataEmissao: emissao,
      };
    });

    return NextResponse.json({ success: true, data: cards, isFallback: false });
  } catch (error) {
    console.error('[API CartoesFidelidade GET Error]:', error);
    return NextResponse.json({ success: true, data: FALLBACK_CARDS, isFallback: true });
  }
}
