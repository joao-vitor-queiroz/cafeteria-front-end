import type { Metadata } from 'next';
import { Navbar } from '@/components/common/navbar';
import { Footer } from '@/components/common/footer';
import { ClientList } from '@/components/clients/client-list';
import { NAV_LINKS } from '@/constants/nav-links';

export const metadata: Metadata = {
  title: 'Clientes | Cafeteria',
  description: 'Consulte os clientes cadastrados na Cafeteria.',
};

export default function ClientsPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar navLinks={NAV_LINKS} />
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-10 sm:px-6 lg:px-8">
        <h1 className="font-serif text-3xl font-bold text-marinho sm:text-4xl">
          Clientes
        </h1>
        <p className="mb-8 mt-2 max-w-2xl text-cinza-quente">
          Consulte os dados dos clientes cadastrados na cafeteria.
        </p>
        <ClientList />
      </main>
      <Footer storeName="Cafeteria" />
    </div>
  );
}
