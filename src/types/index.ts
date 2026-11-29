/**
 * Definições de tipos compartilhados para o sistema da Cafeteria.
 * Segue boas práticas de tipagem estrita e desacoplamento.
 */

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: ProductCategory | string;
  imageUrl?: string;
  isAvailable: boolean;
  preparationTimeMinutes?: number;
  // Campos em Português originados do Back4App
  idProduto?: string;
  nome?: string;
  descricao?: string;
  preco?: number;
  categoria?: string;
}

export type ProductCategory =
  | 'coffee'
  | 'tea'
  | 'bakery'
  | 'beverages'
  | 'desserts'
  | 'combos';

export interface CartItem {
  id: string;
  productId: string;
  name: string;
  price: number;
  quantity: number;
  imageUrl?: string;
  notes?: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

export interface ApiError {
  message: string;
  statusCode?: number;
  code?: string;
}

export * from './auth';
export * from './client';
export * from './ingredient';
export * from './loyalty';
export * from './order';

