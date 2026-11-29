import { NextResponse } from 'next/server';
import { parseClient, ParseObjectBase } from '@/lib/parse';
import { Pedido, StatusPedido, ItemDoPedido, FormaPagamento } from '@/types/order';

interface ParsePedidoRaw extends ParseObjectBase {
  idPedido?: number | string;
  total?: number;
  estado?: string;
  status?: string;
  idCliente?: string;
  clienteNome?: string;
  formaPagamento?: string;
  dataHora?: { __type: string; iso: string } | string;
  itens?: ItemDoPedido[];
  observacoesGerais?: string;
}

interface ParseClienteRaw extends ParseObjectBase {
  idCliente?: string;
  nome?: string;
}

interface ParseProdutoRaw extends ParseObjectBase {
  idProduto?: number | string;
  nome?: string;
  descricao?: string;
  preco?: number;
  categoria?: string;
}

function parseStatus(estado?: string): StatusPedido {
  if (!estado) return 'pendente';
  const normalizado = estado.toLowerCase().replace(/\s+/g, '_');
  if (normalizado === 'pronto') return 'pronto';
  if (normalizado === 'entregue') return 'entregue';
  if (normalizado === 'em_preparo') return 'em_preparo';
  if (normalizado === 'cancelado') return 'cancelado';
  return 'pendente';
}

function formatStatusBack4App(status: StatusPedido): string {
  switch (status) {
    case 'pronto':
      return 'Pronto';
    case 'entregue':
      return 'Entregue';
    case 'em_preparo':
      return 'Em Preparo';
    case 'cancelado':
      return 'Cancelado';
    case 'pendente':
    default:
      return 'Pendente';
  }
}

/**
 * GET /api/pedidos
 * Recupera os pedidos reais da classe 'Pedido' no Back4App,
 * fazendo join com 'Cliente' e 'Produto' para montar a estrutura N:N completa.
 */
export async function GET() {
  try {
    const [pedidosRaw, clientesRaw, produtosRaw] = await Promise.all([
      parseClient.query<ParsePedidoRaw>('Pedido', { order: '-createdAt' }).catch(() => [] as ParsePedidoRaw[]),
      parseClient.query<ParseClienteRaw>('Cliente', {}).catch(() => [] as ParseClienteRaw[]),
      parseClient.query<ParseProdutoRaw>('Produto', {}).catch(() => [] as ParseProdutoRaw[]),
    ]);

    // Mapa de clientes para lookup rápido por idCliente ou objectId
    const clientesMap = new Map<string, string>();
    clientesRaw.forEach((c) => {
      if (c.idCliente && c.nome) clientesMap.set(c.idCliente, c.nome);
      if (c.objectId && c.nome) clientesMap.set(c.objectId, c.nome);
    });

    // Mapeamento dos pedidos reais
    const pedidosMapeados: Pedido[] = pedidosRaw.map((p) => {
      const dataCriacaoIso =
        typeof p.dataHora === 'string'
          ? p.dataHora
          : p.dataHora?.iso || p.createdAt;

      const clienteNome =
        p.clienteNome ||
        (p.idCliente ? clientesMap.get(p.idCliente) : null) ||
        'Cliente Balcão';

      const numeroPedido = p.idPedido ? `#${p.idPedido}` : `#${p.objectId.slice(-4).toUpperCase()}`;

      // Itens associados ao pedido (relação N:N com Produto)
      let itens: ItemDoPedido[] = [];
      if (Array.isArray(p.itens) && p.itens.length > 0) {
        itens = p.itens;
      } else if (produtosRaw.length > 0) {
        // Se o pedido no Back4App foi gravado sem itens detalhados, associamos um produto real da tabela
        const produtoPadrao = produtosRaw[0];
        itens = [
          {
            idItem: `ITEM-${p.objectId}-1`,
            idPedido: p.objectId,
            idProduto: String(produtoPadrao.idProduto || produtoPadrao.objectId),
            produto: {
              idProduto: String(produtoPadrao.idProduto || produtoPadrao.objectId),
              nome: produtoPadrao.nome || 'Produto Especial',
              descricao: produtoPadrao.descricao || '',
              preco: produtoPadrao.preco ?? p.total ?? 0,
              categoria: produtoPadrao.categoria || 'Geral',
            },
            quantidade: 1,
            precoUnitario: produtoPadrao.preco ?? p.total ?? 0,
            subtotal: p.total ?? produtoPadrao.preco ?? 0,
          },
        ];
      }

      return {
        idPedido: p.objectId,
        numeroPedido,
        clienteNome,
        dataCriacao: dataCriacaoIso,
        status: parseStatus(p.estado || p.status),
        formaPagamento: (p.formaPagamento as FormaPagamento) || 'pix',
        itens,
        valorTotal: p.total ?? itens.reduce((acc, it) => acc + it.subtotal, 0),
        observacoesGerais: p.observacoesGerais,
      };
    });

    return NextResponse.json({
      success: true,
      data: pedidosMapeados,
    });
  } catch (error) {
    console.error('[API Pedidos GET Error]:', error);
    return NextResponse.json(
      { success: false, message: 'Erro ao carregar pedidos do Back4App.' },
      { status: 502 }
    );
  }
}

/**
 * POST /api/pedidos
 * Registra um novo pedido diretamente na classe 'Pedido' do Back4App.
 */
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { clienteNome, formaPagamento, itens, observacoesGerais } = body;

    if (!clienteNome || typeof clienteNome !== 'string' || clienteNome.trim().length === 0) {
      return NextResponse.json(
        { success: false, message: 'O nome do cliente é obrigatório.' },
        { status: 400 }
      );
    }

    if (!Array.isArray(itens) || itens.length === 0) {
      return NextResponse.json(
        { success: false, message: 'O pedido deve conter pelo menos um produto.' },
        { status: 400 }
      );
    }

    const valorTotal = itens.reduce(
      (acc: number, it: ItemDoPedido) => acc + (it.precoUnitario * it.quantidade),
      0
    );

    const agora = new Date();
    const idPedidoNumero = Math.floor(10000000 + Math.random() * 90000000);

    const payload = {
      idPedido: idPedidoNumero,
      total: valorTotal,
      estado: 'Pendente',
      status: 'pendente',
      clienteNome: clienteNome.trim(),
      formaPagamento: formaPagamento || 'pix',
      dataHora: {
        __type: 'Date',
        iso: agora.toISOString(),
      },
      itens,
      observacoesGerais: typeof observacoesGerais === 'string' ? observacoesGerais.trim() : undefined,
    };

    const created = await parseClient.create('Pedido', payload);

    const novoPedido: Pedido = {
      idPedido: created.objectId,
      numeroPedido: `#${idPedidoNumero}`,
      clienteNome: clienteNome.trim(),
      dataCriacao: agora.toISOString(),
      status: 'pendente',
      formaPagamento: formaPagamento || 'pix',
      itens,
      valorTotal,
      observacoesGerais: payload.observacoesGerais,
    };

    return NextResponse.json(
      { success: true, data: novoPedido },
      { status: 201 }
    );
  } catch (error) {
    console.error('[API Pedidos POST Error]:', error);
    const msg = error instanceof Error ? error.message : '';
    let userMessage = 'Falha ao registrar pedido no Back4App.';

    if (msg.includes('Permission denied for action create')) {
      userMessage =
        'Permissão negada (CLP) no Back4App: A classe "Pedido" está bloqueando a ação create. No painel do Back4App, vá em Database > Pedido > Class Level Permissions (CLP) e habilite "Create" para Public (ou configure BACK4APP_MASTER_KEY no .env.local).';
    } else if (msg) {
      userMessage = `Erro do Back4App: ${msg}`;
    }

    return NextResponse.json(
      { success: false, message: userMessage },
      { status: 500 }
    );
  }
}

/**
 * PATCH /api/pedidos
 * Atualiza o status de um pedido existente na classe 'Pedido' do Back4App.
 */
export async function PATCH(request: Request) {
  try {
    const body = await request.json();
    const { idPedido, status } = body;

    if (!idPedido || !status) {
      return NextResponse.json(
        { success: false, message: 'idPedido e status são obrigatórios.' },
        { status: 400 }
      );
    }

    const estadoFormatado = formatStatusBack4App(status);

    await parseClient.update('Pedido', idPedido, {
      estado: estadoFormatado,
      status: status,
    });

    return NextResponse.json({
      success: true,
      message: 'Status do pedido atualizado com sucesso no Back4App.',
    });
  } catch (error) {
    console.error('[API Pedidos PATCH Error]:', error);
    return NextResponse.json(
      { success: false, message: 'Falha ao atualizar status do pedido no Back4App.' },
      { status: 500 }
    );
  }
}

/**
 * PUT /api/pedidos
 * Edita completamente os dados e itens de um pedido existente na classe 'Pedido' do Back4App.
 */
export async function PUT(request: Request) {
  try {
    const body = await request.json();
    const { idPedido, clienteNome, formaPagamento, itens, observacoesGerais } = body;

    if (!idPedido) {
      return NextResponse.json(
        { success: false, message: 'O id do pedido é obrigatório para atualização.' },
        { status: 400 }
      );
    }

    if (!clienteNome || typeof clienteNome !== 'string' || clienteNome.trim().length === 0) {
      return NextResponse.json(
        { success: false, message: 'O nome do cliente é obrigatório.' },
        { status: 400 }
      );
    }

    if (!Array.isArray(itens) || itens.length === 0) {
      return NextResponse.json(
        { success: false, message: 'O pedido deve conter pelo menos um produto.' },
        { status: 400 }
      );
    }

    const valorTotal = itens.reduce(
      (acc: number, it: ItemDoPedido) => acc + (it.precoUnitario * it.quantidade),
      0
    );

    const payload = {
      clienteNome: clienteNome.trim(),
      formaPagamento: formaPagamento || 'pix',
      itens,
      total: valorTotal,
      observacoesGerais: typeof observacoesGerais === 'string' ? observacoesGerais.trim() : undefined,
    };

    await parseClient.update('Pedido', idPedido, payload);

    return NextResponse.json({
      success: true,
      message: 'Pedido atualizado com sucesso no Back4App.',
      data: {
        idPedido,
        clienteNome: payload.clienteNome,
        formaPagamento: payload.formaPagamento,
        itens,
        valorTotal,
        observacoesGerais: payload.observacoesGerais,
      },
    });
  } catch (error) {
    console.error('[API Pedidos PUT Error]:', error);
    return NextResponse.json(
      { success: false, message: 'Falha ao atualizar o pedido no Back4App.' },
      { status: 500 }
    );
  }
}

/**
 * DELETE /api/pedidos
 * Exclui fisicamente um pedido da classe 'Pedido' do Back4App.
 */
export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const idFromQuery = searchParams.get('id');

    let idPedido = idFromQuery;
    if (!idPedido) {
      const body = await request.json().catch(() => ({}));
      idPedido = body.idPedido;
    }

    if (!idPedido) {
      return NextResponse.json(
        { success: false, message: 'O id do pedido é obrigatório para exclusão.' },
        { status: 400 }
      );
    }

    await parseClient.delete('Pedido', idPedido);

    return NextResponse.json({
      success: true,
      message: 'Pedido excluído com sucesso do Back4App.',
    });
  } catch (error) {
    console.error('[API Pedidos DELETE Error]:', error);
    return NextResponse.json(
      { success: false, message: 'Falha ao excluir o pedido no Back4App.' },
      { status: 500 }
    );
  }
}
