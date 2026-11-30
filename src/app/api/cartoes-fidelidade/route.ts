import { connection, NextResponse } from 'next/server';
import { parseClient, ParseObjectBase } from '@/lib/parse';
import { LoyaltyCard } from '@/types/loyalty';


interface ParseCliente extends ParseObjectBase {
  idCliente?: string;
  nome?: string;
  email?: string;
}

interface ParsePointer {
  __type: string;
  className: string;
  objectId: string;
}


interface ParseLoyaltyCard extends ParseObjectBase {
  idCliente?: string | number;
  cliente?: ParsePointer | string;
  nomeCliente?: string;
  pontos?: number;
  dataEmissao?: { __type: string; iso: string } | string;
}

// Dados de exemplo usados quando o Back4App não está configurado ou está vazio
const FALLBACK_CARDS: LoyaltyCard[] = [
  { id: 'card-1', nomeCliente: 'Maria Silva', pontos: 85, dataEmissao: '2026-01-15T10:00:00.000Z' },
  { id: 'card-2', nomeCliente: 'João Santos', pontos: 40, dataEmissao: '2026-03-02T14:30:00.000Z' },
  { id: 'card-3', nomeCliente: 'Ana Oliveira', pontos: 120, dataEmissao: '2025-11-20T09:15:00.000Z' },
  { id: 'card-4', nomeCliente: 'Carlos Pereira', pontos: 15, dataEmissao: '2026-10-05T16:45:00.000Z' },
];


// GET /api/cartoes-fidelidade
// Lista os cartões da classe CartaoFidelidade e junta o cliente de cada um
// (mesma ideia do join feito na rota de pedidos).
 
export async function GET() {
  // Garante que a rota roda a cada requisição (e não congelada no build)
  await connection();

  try {
    const [results, clientes] = await Promise.all([
      parseClient.query<ParseLoyaltyCard>('CartaoFidelidade', { order: '-pontos' }),
      // Se a classe Cliente falhar, os cartões continuam aparecendo (só sem o nome)
      parseClient.query<ParseCliente>('Cliente', {}).catch(() => [] as ParseCliente[]),
    ]);

    if (!results || results.length === 0) {
      return NextResponse.json({ success: true, data: FALLBACK_CARDS, isFallback: true });
    }

    // Mapa para achar o cliente rápido, tanto por idCliente quanto por objectId
    const clientesMap = new Map<string, ParseCliente>();
    clientes.forEach((c) => {
      clientesMap.set(c.objectId, c);
      if (c.idCliente) clientesMap.set(String(c.idCliente), c);
    });

    const cards: LoyaltyCard[] = results.map((item) => {
      // Chave do cliente: campo idCliente ou, se for Pointer, o objectId dele
      const chave =
        item.idCliente !== undefined && item.idCliente !== null
          ? String(item.idCliente)
          : typeof item.cliente === 'string'
            ? item.cliente
            : item.cliente?.objectId;

      const cliente = chave ? clientesMap.get(chave) : undefined;

      // Se não existir dataEmissao, usa a data de criação do registro
      const emissao =
        typeof item.dataEmissao === 'string'
          ? item.dataEmissao
          : item.dataEmissao?.iso ?? item.createdAt;

      return {
        id: item.objectId,
        idCliente: cliente?.idCliente ?? chave,
        nomeCliente: cliente?.nome || item.nomeCliente || undefined,
        emailCliente: cliente?.email || undefined,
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
