export interface Ingredient {
  id: string;
  nome: string;
  unidadeMedida: string;
  stock: number;
  // Alérgenos separados por vírgula (ex: "lactose, glúten"). Vazio ou "nenhum" = sem alérgenos.
  alergenio: string;
  // Stock mínimo próprio do ingrediente (opcional). Se não existir, vale LOW_STOCK_DEFAULT.
  stockMinimo?: number;
}

// Limite usado para considerar "stock baixo" quando o ingrediente não define o seu
export const LOW_STOCK_DEFAULT = 10;

export function isLowStock(ingredient: Ingredient): boolean {
  return ingredient.stock <= (ingredient.stockMinimo ?? LOW_STOCK_DEFAULT);
}

// Transforma o texto do alérgeno numa lista (ignora vazio e "nenhum")
export function parseAllergens(alergenio: string): string[] {
  return alergenio
    .split(',')
    .map((item) => item.trim())
    .filter((item) => item !== '' && item.toLowerCase() !== 'nenhum');
}
