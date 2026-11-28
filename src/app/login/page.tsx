import type { Metadata } from 'next';
import { Navbar } from '@/components/common/navbar';
import { Footer } from '@/components/common/footer';
import { AuthCard } from '@/components/auth/auth-card';
import { LoginForm } from '@/components/auth/login-form';
import { NAV_LINKS } from '@/constants/nav-links';

export const metadata: Metadata = {
  title: 'Entrar | Cafeteria',
  description: 'Entre na sua conta da Cafeteria.',
};

export default function LoginPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar navLinks={NAV_LINKS} />
      <main className="flex flex-1 items-center justify-center px-4 py-12 sm:px-6">
        <AuthCard title="Bem-vindo de volta" description="Entre para continuar sua experiência na Cafeteria.">
          <LoginForm />
        </AuthCard>
      </main>
      <Footer storeName="Cafeteria" />
    </div>
  );
}
