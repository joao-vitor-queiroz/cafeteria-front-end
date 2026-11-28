import Link from 'next/link';
import { Navbar } from '@/components/common/navbar';
import { Footer } from '@/components/common/footer';
import { Button } from '@/components/ui/button';
import { LoyaltySummary } from '@/components/loyalty/loyalty-summary';
import { NAV_LINKS } from '@/constants/nav-links';

// Atalhos da visão geral: um card por área do sistema
const SECTIONS = [
  { title: 'Produtos', description: 'Cafés, bolos e salgados do cardápio.', href: '/produtos' },
  { title: 'Pedidos', description: 'Crie pedidos e acompanhe o estado de cada um.', href: '/pedidos' },
  { title: 'Ingredientes', description: 'Stock e alérgenos, com destaque para stock baixo.', href: '/ingredientes' },
  { title: 'Clientes', description: 'Dados de contacto e pedidos de cada cliente.', href: '/clientes' },
  { title: 'Cartão Fidelidade', description: 'Pontos e data de emissão do cartão de cada cliente.', href: '/cartao-fidelidade' },
];

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar
        navLinks={NAV_LINKS}
        actions={
          <div className="flex items-center gap-3">
            <Link href="/login">
              <Button
                variant="secondary"
                size="sm"
                className="bg-transparent text-white border-white hover:bg-white/10"
              >
                Entrar
              </Button>
            </Link>
            <Link href="/pedidos">
              <Button
                variant="primary"
                size="sm"
                className="bg-petroleo text-white hover:bg-[#184867]"
              >
                Fazer Pedido
              </Button>
            </Link>
          </div>
        }
      />

      <main className="flex-1">
        {/* Apresentação */}
        <section className="px-4 py-14 text-center sm:px-6 sm:py-20 lg:px-8">
          <div className="mx-auto max-w-2xl space-y-6">
            <h1 className="font-serif text-4xl font-bold leading-tight tracking-tight text-marinho sm:text-5xl">
              Cafés artesanais &amp; momentos especiais
            </h1>
            <p className="text-base leading-relaxed text-cinza-quente sm:text-lg">
              Grãos selecionados com torras cuidadas e receitas preparadas para proporcionar uma
              experiência acolhedora.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <Link href="/produtos">
                <Button variant="primary" size="lg">Ver Cardápio</Button>
              </Link>
              <Link href="#visao-geral">
                <Button variant="secondary" size="lg">Conhecer a Cafeteria</Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Visão geral */}
        <section id="visao-geral" className="mx-auto max-w-7xl scroll-mt-24 px-4 pb-14 sm:px-6 lg:px-8">
          <h2 className="mb-6 font-serif text-2xl font-bold text-tinta">Visão geral</h2>

          <div className="mb-8">
            <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-ocre">Fidelidade</p>
            <LoyaltySummary />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SECTIONS.map((section) => (
              <Link
                key={section.href}
                href={section.href}
                className="rounded-xl border-2 border-areia bg-linho p-5 transition-shadow hover:shadow-md focus:outline-none focus:ring-2 focus:ring-petroleo"
              >
                <h3 className="font-serif text-lg font-bold text-petroleo">{section.title}</h3>
                <p className="mt-1 text-sm text-cinza-quente">{section.description}</p>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <Footer storeName="Cafeteria" />
    </div>
  );
}
