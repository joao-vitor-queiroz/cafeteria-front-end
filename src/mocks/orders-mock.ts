import { ProdutoPedido, Pedido } from '@/types/order';

/**
 * Catálogo de Produtos disponíveis para vincular aos Pedidos (N:N).
 * Campos: idProduto (PK), nome, descricao, preco, categoria.
 */
export const PRODUTOS_MOCK: ProdutoPedido[] = [
  {
    idProduto: 'PRD-001',
    nome: 'Espresso Especial do Cerrado',
    descricao: 'Café 100% Arábica de torra média, acidez equilibrada, notas de cacau e caramelo toffee.',
    preco: 8.50,
    categoria: 'Cafés Tradicionais',
  },
  {
    idProduto: 'PRD-002',
    nome: 'Cappuccino Artesanal Italiano',
    descricao: 'Dose dupla de espresso com leite fresco vaporizado e espuma cremosa com latte art exclusiva.',
    preco: 14.90,
    categoria: 'Cafés com Leite',
  },
  {
    idProduto: 'PRD-003',
    nome: 'Mocha Chocolate Belga',
    descricao: 'Espresso especial combinado com ganache de chocolate meio amargo belga e chantilly suave.',
    preco: 17.50,
    categoria: 'Bebidas Especiais',
  },
  {
    idProduto: 'PRD-004',
    nome: 'Cold Brew Infusão de Laranja',
    descricao: 'Extração lenta a frio por 18 horas, servido gelado com raspas finas de laranja bahia.',
    preco: 16.00,
    categoria: 'Bebidas Geladas',
  },
  {
    idProduto: 'PRD-005',
    nome: 'Croissant Folhado de Amêndoas',
    descricao: 'Massa folhada de fermentação lenta com manteiga pura, recheio de creme frangipane e amêndoas tostadas.',
    preco: 18.50,
    categoria: 'Pães & Confeitaria',
  },
  {
    idProduto: 'PRD-006',
    nome: 'Pão de Queijo da Canastra',
    descricao: 'Receita artesanal mineira com polvilho doce e queijo da Serra da Canastra curado.',
    preco: 7.00,
    categoria: 'Pães & Confeitaria',
  },
  {
    idProduto: 'PRD-007',
    nome: 'Torta Rústica de Frutas Vermelhas',
    descricao: 'Base crocante de amêndoas com recheio cremoso de baunilha e geleia caseira de amoras e morangos frescos.',
    preco: 19.00,
    categoria: 'Sobremesas',
  },
  {
    idProduto: 'PRD-008',
    nome: 'Chá Chai Indiano com Especiarias',
    descricao: 'Blend de chá preto, canela, cardamomo, gengibre e cravos, harmonizado com leite vaporizado.',
    preco: 13.50,
    categoria: 'Chás & Infusões',
  },
];

/**
 * Pedidos de exemplo demonstrando a relação N:N com Produto.
 * Cada pedido possui múltiplos produtos através da lista de itens,
 * e um mesmo produto (ex: PRD-001, PRD-002) aparece em vários pedidos.
 */
export const PEDIDOS_INICIAIS_MOCK: Pedido[] = [
  {
    idPedido: 'PED-2026-001',
    numeroPedido: '#1041',
    clienteNome: 'Mariana Silveira',
    dataCriacao: '2026-11-29T10:15:00.000Z',
    status: 'pronto',
    formaPagamento: 'pix',
    itens: [
      {
        idItem: 'ITEM-01',
        idPedido: 'PED-2026-001',
        idProduto: 'PRD-002',
        produto: PRODUTOS_MOCK[1], // Cappuccino Italiano
        quantidade: 2,
        precoUnitario: 14.90,
        subtotal: 29.80,
        observacoes: 'Uma dose com leite de aveia',
      },
      {
        idItem: 'ITEM-02',
        idPedido: 'PED-2026-001',
        idProduto: 'PRD-005',
        produto: PRODUTOS_MOCK[4], // Croissant Folhado de Amêndoas
        quantidade: 1,
        precoUnitario: 18.50,
        subtotal: 18.50,
      },
    ],
    valorTotal: 48.30,
    observacoesGerais: 'Mesa 4 - Salão Principal',
  },
  {
    idPedido: 'PED-2026-002',
    numeroPedido: '#1042',
    clienteNome: 'Lucas Andrade',
    dataCriacao: '2026-11-29T10:32:00.000Z',
    status: 'em_preparo',
    formaPagamento: 'cartao_credito',
    itens: [
      {
        idItem: 'ITEM-03',
        idPedido: 'PED-2026-002',
        idProduto: 'PRD-001',
        produto: PRODUTOS_MOCK[0], // Espresso Especial
        quantidade: 1,
        precoUnitario: 8.50,
        subtotal: 8.50,
        observacoes: 'Xícara bem aquecida',
      },
      {
        idItem: 'ITEM-04',
        idPedido: 'PED-2026-002',
        idProduto: 'PRD-006',
        produto: PRODUTOS_MOCK[5], // Pão de Queijo
        quantidade: 2,
        precoUnitario: 7.00,
        subtotal: 14.00,
      },
      {
        idItem: 'ITEM-05',
        idPedido: 'PED-2026-002',
        idProduto: 'PRD-007',
        produto: PRODUTOS_MOCK[6], // Torta Rústica
        quantidade: 1,
        precoUnitario: 19.00,
        subtotal: 19.00,
      },
    ],
    valorTotal: 41.50,
    observacoesGerais: 'Balcão para viagem',
  },
  {
    idPedido: 'PED-2026-003',
    numeroPedido: '#1043',
    clienteNome: 'Beatriz Fonseca',
    dataCriacao: '2026-11-29T11:05:00.000Z',
    status: 'pendente',
    formaPagamento: 'pix',
    itens: [
      {
        idItem: 'ITEM-06',
        idPedido: 'PED-2026-003',
        idProduto: 'PRD-004',
        produto: PRODUTOS_MOCK[3], // Cold Brew
        quantidade: 1,
        precoUnitario: 16.00,
        subtotal: 16.00,
      },
      {
        idItem: 'ITEM-07',
        idPedido: 'PED-2026-003',
        idProduto: 'PRD-001',
        produto: PRODUTOS_MOCK[0], // Espresso Especial (relação N:N repetindo o mesmo produto em outro pedido)
        quantidade: 2,
        precoUnitario: 8.50,
        subtotal: 17.00,
      },
    ],
    valorTotal: 33.00,
  },
];
