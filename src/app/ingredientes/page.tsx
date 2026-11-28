import type { Metadata } from 'next';
import { Navbar } from '@/components/common/navbar';
import { Footer } from '@/components/common/footer';
import { NAV_LINKS } from '@/constants/nav-links';
import { IngredientList } from '@/components/ingredients/ingredient-list';

export const metadata: Metadata = {
  title: 'Ingredientes | Cafeteria',
  description: 'Consulte o stock e os alérgenos dos ingredientes, com destaque para stock baixo.',
};

export default function IngredientesPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar navLinks={NAV_LINKS} />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-10 sm:px-6 lg:px-8">
        <h1 className="font-serif text-3xl font-bold text-marinho sm:text-4xl">Ingredientes</h1>
        <p className="mt-2 mb-8 max-w-2xl text-cinza-quente">
          Stock e alérgenos de cada ingrediente. Os que estão com stock baixo aparecem primeiro e em destaque.
        </p>

        <IngredientList />
      </main>

      <Footer storeName="Cafeteria" />
    </div>
  );
}
