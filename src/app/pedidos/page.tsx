import type { Metadata } from 'next';
import { Navbar } from '@/components/common/navbar';
import { NAV_LINKS } from '@/constants/nav-links';
import { Footer } from '@/components/common/footer';
import { OrdersView } from '@/components/orders';

export const metadata: Metadata = {
  title: 'Pedidos | Cafeteria',
  description:
    'Seção de pedidos e relacionamento n:n com produtos (idProduto, nome, descrição, preço e categoria).',
};

export default function PedidosPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#FBF5EA]">
      <Navbar navLinks={NAV_LINKS} />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-10 sm:px-6 lg:px-8">
        <header className="mb-8">
          <div className="flex flex-wrap items-center gap-2 mb-2">
          </div>

          <h1 className="font-serif text-3xl font-extrabold tracking-tight text-[#1E2782] sm:text-4xl lg:text-5xl">
            Pedidos
          </h1>

          <p className="mt-2 max-w-3xl text-sm sm:text-base leading-relaxed text-[#6B5A45]">
            Faça seu pedido!
          </p>
        </header>

        <OrdersView />
      </main>

      <Footer storeName="Cafeteria" />
    </div>
  );
}
