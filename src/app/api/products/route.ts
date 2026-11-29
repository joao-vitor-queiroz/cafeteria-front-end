import { NextResponse } from 'next/server';
import { parseClient, ParseObjectBase } from '@/lib/parse';
import { Product } from '@/types';

interface ParseProdutoRaw extends ParseObjectBase {
  idProduto?: number | string;
  nome?: string;
  name?: string;
  descricao?: string;
  description?: string;
  preco?: number;
  price?: number;
  categoria?: string;
  category?: string;
  imageUrl?: string;
  imagemUrl?: string;
  isAvailable?: boolean;
  disponivel?: boolean;
  preparationTimeMinutes?: number;
}

const DEFAULT_FALLBACK_PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    idProduto: 'PRD-001',
    name: 'Espresso Tradicional',
    nome: 'Espresso Tradicional',
    description: 'Café espresso puro, encorpado e com crema aveludada.',
    descricao: 'Café espresso puro, encorpado e com crema aveludada.',
    price: 7.5,
    preco: 7.5,
    category: 'coffee',
    categoria: 'Cafés Tradicionais',
    isAvailable: true,
    preparationTimeMinutes: 5,
  },
  {
    id: 'prod-2',
    idProduto: 'PRD-002',
    name: 'Cappuccino Italiano',
    nome: 'Cappuccino Italiano',
    description: 'Espresso com leite vaporizado e uma camada generosa de espuma.',
    descricao: 'Espresso com leite vaporizado e uma camada generosa de espuma.',
    price: 12.0,
    preco: 12.0,
    category: 'coffee',
    categoria: 'Cafés com Leite',
    isAvailable: true,
    preparationTimeMinutes: 7,
  },
  {
    id: 'prod-3',
    idProduto: 'PRD-003',
    name: 'Croissant Francês de Manteiga',
    nome: 'Croissant Francês de Manteiga',
    description: 'Massa folhada artesanal, crocante por fora e macia por dentro.',
    descricao: 'Massa folhada artesanal, crocante por fora e macia por dentro.',
    price: 14.0,
    preco: 14.0,
    category: 'bakery',
    categoria: 'Pães & Confeitaria',
    isAvailable: true,
    preparationTimeMinutes: 3,
  },
];

/**
 * Mapeia um objeto bruto do Back4App para o contrato padronizado de Produto da aplicação.
 */
function mapBack4AppProduto(item: ParseProdutoRaw): Product {
  const nomeFinal = item.nome || item.name || 'Produto sem nome';
  const descricaoFinal = item.descricao || item.description || '';
  const precoFinal = typeof item.preco === 'number' ? item.preco : typeof item.price === 'number' ? item.price : 0;
  const categoriaFinal = item.categoria || item.category || 'Geral';
  const idProdutoFinal = item.idProduto ? String(item.idProduto) : item.objectId;

  return {
    id: item.objectId,
    idProduto: idProdutoFinal,
    name: nomeFinal,
    nome: nomeFinal,
    description: descricaoFinal,
    descricao: descricaoFinal,
    price: precoFinal,
    preco: precoFinal,
    category: categoriaFinal,
    categoria: categoriaFinal,
    imageUrl: item.imageUrl || item.imagemUrl,
    isAvailable: item.disponivel ?? item.isAvailable ?? true,
    preparationTimeMinutes: item.preparationTimeMinutes,
  };
}

/**
 * GET /api/products
 * Consulta os produtos na classe 'Produto' (ou 'Product') do Back4App utilizando o Cliente Parse no servidor.
 */
export async function GET() {
  try {
    // 1. Tenta consultar a classe 'Produto' (tabela configurada no Back4App com idProduto, nome, descricao, preco, categoria)
    let results = await parseClient.query<ParseProdutoRaw>('Produto', {
      order: '-createdAt',
    }).catch(() => [] as ParseProdutoRaw[]);

    // 2. Se vazio, consulta a classe alternativa 'Product'
    if (!results || results.length === 0) {
      results = await parseClient.query<ParseProdutoRaw>('Product', {
        order: '-createdAt',
      }).catch(() => [] as ParseProdutoRaw[]);
    }

    if (!results || results.length === 0) {
      return NextResponse.json({
        success: true,
        data: DEFAULT_FALLBACK_PRODUCTS,
        isFallback: true,
      });
    }

    const mappedProducts: Product[] = results.map(mapBack4AppProduto);

    return NextResponse.json({
      success: true,
      data: mappedProducts,
      isFallback: false,
    });
  } catch (error) {
    console.error('[API Products GET Error via parseClient]:', error);

    return NextResponse.json({
      success: true,
      data: DEFAULT_FALLBACK_PRODUCTS,
      isFallback: true,
    });
  }
}

/**
 * POST /api/products
 * Cria um novo produto no Back4App (na classe Produto) com validação e sanitização segura.
 */
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const nome = body.nome || body.name;
    const descricao = body.descricao || body.description;
    const preco = body.preco ?? body.price;
    const categoria = body.categoria || body.category;
    const idProduto = body.idProduto;

    // Validação estrita de entrada
    if (!nome || typeof nome !== 'string' || nome.trim().length === 0) {
      return NextResponse.json(
        { success: false, message: 'O nome do produto é obrigatório.' },
        { status: 400 }
      );
    }

    if (typeof preco !== 'number' || preco <= 0) {
      return NextResponse.json(
        { success: false, message: 'O preço deve ser um valor numérico positivo.' },
        { status: 400 }
      );
    }

    const payload = {
      nome: nome.trim(),
      descricao: typeof descricao === 'string' ? descricao.trim() : '',
      preco,
      categoria: typeof categoria === 'string' ? categoria.trim() : 'Geral',
      idProduto: idProduto || Math.floor(10000000 + Math.random() * 90000000),
      disponivel: true,
    };

    const created = await parseClient.create('Produto', payload);

    const newProduct: Product = mapBack4AppProduto({
      objectId: created.objectId,
      createdAt: created.createdAt,
      updatedAt: created.createdAt,
      ...payload,
    });

    return NextResponse.json(
      { success: true, data: newProduct },
      { status: 201 }
    );
  } catch (error) {
    console.error('[API Products POST Error via parseClient]:', error);
    return NextResponse.json(
      { success: false, message: 'Falha ao cadastrar o produto no Back4App.' },
      { status: 500 }
    );
  }
}
