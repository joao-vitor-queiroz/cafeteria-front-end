'use client';

import { Product } from '@/types';
import { useCartStore } from '@/stores/use-cart-store';
import { Button, Card, Badge } from '@/components/ui';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const addItem = useCartStore((state) => state.addItem);

  return (
    <Card variant="white" interactive className="flex flex-col justify-between">
      <div>
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-serif font-bold text-lg text-[#1E2782]">
            {product.name}
          </h3>
          <Badge variant="areia" className="shrink-0 text-[11px]">
            {product.category}
          </Badge>
        </div>
        <p className="mt-2 text-sm text-[#6B5A45] leading-relaxed">
          {product.description}
        </p>
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-[#D7B079]/40 pt-4">
        <span className="font-sans text-lg font-extrabold text-[#1E2782]">
          R$ {product.price.toFixed(2).replace('.', ',')}
        </span>
        <Button
          size="sm"
          variant="primary"
          onClick={() => addItem(product)}
          aria-label={`Adicionar ${product.name} ao carrinho`}
        >
          Adicionar +
        </Button>
      </div>
    </Card>
  );
}
