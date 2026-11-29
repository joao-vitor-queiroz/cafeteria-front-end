import React from 'react';
import { StatusPedido } from '@/types/order';
import { Badge, BadgeVariant } from '@/components/ui/badge';

interface OrderStatusBadgeProps {
  status: StatusPedido;
}

export function OrderStatusBadge({ status }: OrderStatusBadgeProps) {
  const statusConfig: Record<StatusPedido, { label: string; variant: BadgeVariant }> = {
    pendente: {
      label: 'Pendente',
      variant: 'ocre',
    },
    em_preparo: {
      label: 'Em Preparo',
      variant: 'petroleo',
    },
    pronto: {
      label: 'Pronto para Retirada',
      variant: 'marinho',
    },
    entregue: {
      label: 'Entregue',
      variant: 'areia',
    },
    cancelado: {
      label: 'Cancelado',
      variant: 'terracota',
    },
  };

  const config = statusConfig[status] ?? {
    label: status,
    variant: 'areia' as BadgeVariant,
  };

  return <Badge variant={config.variant}>{config.label}</Badge>;
}
