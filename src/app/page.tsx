import Link from 'next/link';
import { Navbar } from '@/components/common/navbar';
import { Footer } from '@/components/common/footer';
import { Button } from '@/components/ui/button';
import { NAV_LINKS } from '@/constants/nav-links';

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#FBF5EA] text-[#2A1D10]">
      <Navbar
        navLinks={NAV_LINKS}
        actions={
          <div className="flex items-center gap-3">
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

      <main className="flex-1 flex flex-col justify-center items-center px-4 py-16 sm:px-6 lg:px-8 text-center">
        {/* Apresentação */}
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
            <Link href="/cadastro">
              <Button variant="secondary" size="lg">Criar Conta</Button>
            </Link>
          </div>
        </div>
      </main>

      <Footer storeName="Cafeteria" />
    </div>
  );
}
