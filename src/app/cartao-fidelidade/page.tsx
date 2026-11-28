import type { Metadata } from 'next';
import { Navbar } from '@/components/common/navbar';
import { NAV_LINKS } from '@/constants/nav-links';
import { Footer } from '@/components/common/footer';
import { LoyaltyList } from '@/components/loyalty/loyalty-list';

export const metadata: Metadata = {
  title: 'Cartão Fidelidade | Cafeteria',
  description: 'Consulte os pontos e a data de emissão do cartão fidelidade dos clientes.',
};

export default function CartaoFidelidadePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar navLinks={NAV_LINKS} />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-10 sm:px-6 lg:px-8">
        <h1 className="font-serif text-3xl font-bold text-marinho sm:text-4xl">
          Cartão Fidelidade
        </h1>
        <p className="mt-2 mb-8 max-w-2xl text-cinza-quente">
          A cada compra o cliente acumula pontos. Ao chegar em 100 pontos, ganha um café grátis.
        </p>

        <LoyaltyList />
      </main>

      <Footer storeName="Cafeteria" />
    </div>
  );
}
