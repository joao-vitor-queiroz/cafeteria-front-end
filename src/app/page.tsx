import Link from 'next/link';
import { Navbar } from '@/components/common/navbar';
import { Footer } from '@/components/common/footer';
import { Button } from '@/components/ui/button';
import { HeroSection } from '@/components/home/hero-section';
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

      <main className="flex-1 flex flex-col justify-center">
        <HeroSection />
      </main>

      <Footer storeName="Cafeteria" />
    </div>
  );
}
