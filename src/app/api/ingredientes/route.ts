import { connection, NextResponse } from 'next/server';
import { parseClient, ParseObjectBase } from '@/lib/parse';
import { Ingredient } from '@/types/ingredient';

interface ParseIngredient extends ParseObjectBase {
  nome: string;
  unidadeMedida?: string;
  stock?: number;
  alergenio?: string;
  stockMinimo?: number;
}

// Dados de exemplo usados quando o Back4App não está configurado ou está vazio
const FALLBACK_INGREDIENTS: Ingredient[] = [
  { id: 'ing-1', nome: 'Grãos de café arábica', unidadeMedida: 'kg', stock: 18, alergenio: 'nenhum', stockMinimo: 5 },
  { id: 'ing-2', nome: 'Leite integral', unidadeMedida: 'L', stock: 6, alergenio: 'lactose', stockMinimo: 10 },
  { id: 'ing-3', nome: 'Farinha de trigo', unidadeMedida: 'kg', stock: 25, alergenio: 'glúten', stockMinimo: 8 },
  { id: 'ing-4', nome: 'Manteiga', unidadeMedida: 'kg', stock: 3, alergenio: 'lactose', stockMinimo: 4 },
  { id: 'ing-5', nome: 'Açúcar', unidadeMedida: 'kg', stock: 40, alergenio: 'nenhum', stockMinimo: 10 },
  { id: 'ing-6', nome: 'Amêndoas laminadas', unidadeMedida: 'g', stock: 450, alergenio: 'amêndoa, frutos secos', stockMinimo: 500 },
];

/**
 * GET /api/ingredientes
 * Lista os ingredientes da classe Ingredientes (Back4App).
 */
export async function GET() {
  // Garante que a rota roda a cada requisição (e não congelada no build)
  await connection();

  try {
    const results = await parseClient.query<ParseIngredient>('Ingredientes', {
      order: 'nome',
    });

    if (!results || results.length === 0) {
      return NextResponse.json({ success: true, data: FALLBACK_INGREDIENTS, isFallback: true });
    }

    const ingredients: Ingredient[] = results.map((item) => ({
      id: item.objectId,
      nome: item.nome,
      unidadeMedida: item.unidadeMedida ?? '',
      stock: item.stock ?? 0,
      alergenio: item.alergenio ?? '',
      stockMinimo: item.stockMinimo,
    }));

    return NextResponse.json({ success: true, data: ingredients, isFallback: false });
  } catch (error) {
    console.error('[API Ingredientes GET Error]:', error);
    return NextResponse.json({ success: true, data: FALLBACK_INGREDIENTS, isFallback: true });
  }
}
