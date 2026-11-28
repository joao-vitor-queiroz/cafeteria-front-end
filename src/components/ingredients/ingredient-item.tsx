import { Badge } from '@/components/ui/badge';
import { Ingredient, isLowStock, parseAllergens } from '@/types/ingredient';

interface IngredientItemProps {
  ingredient: Ingredient;
}

const numberFormat = new Intl.NumberFormat('pt-BR');

// Linha de um ingrediente: nome, alérgenos e stock (em destaque quando está baixo).

export function IngredientItem({ ingredient }: IngredientItemProps) {
  const low = isLowStock(ingredient);
  const allergens = parseAllergens(ingredient.alergenio);

  return (
    <li
      className={`flex flex-col gap-3 rounded-xl p-4 sm:flex-row sm:items-center sm:justify-between ${
        low ? 'border-2 border-terracota bg-[#FDF6F4]' : 'border-2 border-transparent bg-linho'
      }`}
    >
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="truncate font-serif text-lg font-bold text-tinta">{ingredient.nome}</h3>
          {low && <Badge variant="terracota">Stock baixo</Badge>}
        </div>

        <div className="mt-2 flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-ocre">Alérgenos</span>
          {allergens.length === 0 ? (
            <span className="text-sm text-cinza-quente">Nenhum</span>
          ) : (
            allergens.map((allergen) => (
              <Badge key={allergen} variant="areia">
                {allergen}
              </Badge>
            ))
          )}
        </div>
      </div>

      <div className="shrink-0 sm:text-right">
        <p className="text-xs font-semibold uppercase tracking-wider text-ocre">Stock</p>
        <p className={`font-sans text-2xl font-extrabold ${low ? 'text-terracota' : 'text-marinho'}`}>
          {numberFormat.format(ingredient.stock)}{' '}
          <span className="text-sm font-medium text-cinza-quente">{ingredient.unidadeMedida}</span>
        </p>
      </div>
    </li>
  );
}
