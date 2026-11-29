/**
 * Tipagens do módulo de Pedidos e Produtos (Relação N:N).
 * 
 * Regra de negócio:
 * Um Pedido contém múltiplos Produtos (Itens de Pedido),
 * e um Produto pode estar presente em múltiplos Pedidos.
 */

export interface ProdutoPedido {
  /** Chave Primária (PK) do Produto */
  idProduto: string;
  /** Nome do produto */
  nome: string;
  /** Descrição detalhada do produto */
  descricao: string;
  /** Preço unitário */
  preco: number;
  /** Categoria do produto (ex: Cafés Especiais, Pães, etc.) */
  categoria: string;
}

/**
 * Entidade associativa da relação N:N entre Pedido e Produto.
 * Representa um item específico associado ao pedido.
 */
export interface ItemDoPedido {
  idItem: string;
  idPedido: string;
  idProduto: string;
  produto: ProdutoPedido;
  quantidade: number;
  precoUnitario: number;
  subtotal: number;
  observacoes?: string;
}

export type StatusPedido = 'pendente' | 'em_preparo' | 'pronto' | 'entregue' | 'cancelado';

export type FormaPagamento = 'pix' | 'cartao_credito' | 'cartao_debito' | 'dinheiro';

export interface Pedido {
  idPedido: string;
  numeroPedido: string;
  clienteNome: string;
  dataCriacao: string;
  status: StatusPedido;
  formaPagamento: FormaPagamento;
  /** Relação N:N com Produto através de itens */
  itens: ItemDoPedido[];
  valorTotal: number;
  observacoesGerais?: string;
}

/**
 * Converte um objeto Product (do Back4App / API) para o formato ProdutoPedido.
 */
export function toProdutoPedido(product: {
  id?: string;
  idProduto?: string;
  name?: string;
  nome?: string;
  description?: string;
  descricao?: string;
  price?: number;
  preco?: number;
  category?: string;
  categoria?: string;
}): ProdutoPedido {
  return {
    idProduto: product.idProduto || product.id || 'SEM-ID',
    nome: product.nome || product.name || 'Produto sem nome',
    descricao: product.descricao || product.description || '',
    preco: typeof product.preco === 'number' ? product.preco : typeof product.price === 'number' ? product.price : 0,
    categoria: product.categoria || product.category || 'Geral',
  };
}

