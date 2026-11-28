'use client';

import { useState } from 'react';
import { useIngredients } from '@/hooks/use-ingredients';
import { isLowStock } from '@/types/ingredient';
import { IngredientItem } from './ingredient-item';
import { Alert } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';

// Lista de ingredientes: trata carregando, erro, vazio e sucesso.

export function IngredientList() {
  const { data: ingredients, isLoading, isError, refetch } = useIngredients();
  const [onlyLow, setOnlyLow] = useState(false);

  if (isLoading) {
    return (
      <div className="space-y-3">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="h-24 animate-pulse rounded-xl bg-linho" />
        ))}
      </div>
    );
  }

  if (isError) {
    return (
      <div className="space-y-4">
        <Alert variant="error" title="Não foi possível carregar">
          Tivemos um problema ao buscar os ingredientes.
        </Alert>
        <Button variant="secondary" onClick={() => refetch()}>
          Tentar novamente
        </Button>
      </div>
    );
  }

  if (!ingredients || ingredients.length === 0) {
    return <Alert variant="neutral">Nenhum ingrediente cadastrado ainda.</Alert>;
  }

  const lowCount = ingredients.filter(isLowStock).length;
  // Stock baixo aparece primeiro; dentro de cada grupo, ordem alfabética
  const sorted = [...ingredients].sort((a, b) => {
    const diff = Number(isLowStock(b)) - Number(isLowStock(a));
    return diff !== 0 ? diff : a.nome.localeCompare(b.nome, 'pt-BR');
  });
  const visible = onlyLow ? sorted.filter(isLowStock) : sorted;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-4">
          <div className="rounded-xl bg-marinho px-5 py-3 text-papel">
            <p className="text-xs uppercase tracking-widest text-areia">Ingredientes</p>
            <p className="font-sans text-3xl font-extrabold">{ingredients.length}</p>
          </div>
          <div
            className={`rounded-xl px-5 py-3 ${
              lowCount > 0 ? 'bg-terracota text-papel' : 'bg-linho text-tinta'
            }`}
          >
            <p className={`text-xs uppercase tracking-widest ${lowCount > 0 ? 'text-papel/80' : 'text-ocre'}`}>
              Stock baixo
            </p>
            <p className="font-sans text-3xl font-extrabold">{lowCount}</p>
          </div>
        </div>

        <Button
          variant={onlyLow ? 'primary' : 'secondary'}
          size="sm"
          aria-pressed={onlyLow}
          onClick={() => setOnlyLow((value) => !value)}
        >
          {onlyLow ? 'Mostrar todos' : 'Só stock baixo'}
        </Button>
      </div>

      {visible.length === 0 ? (
        <Alert variant="neutral">Nenhum ingrediente com stock baixo. Tudo em ordem!</Alert>
      ) : (
        <ul className="space-y-3">
          {visible.map((ingredient) => (
            <IngredientItem key={ingredient.id} ingredient={ingredient} />
          ))}
        </ul>
      )}
    </div>
  );
}
