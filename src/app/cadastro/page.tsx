import type { Metadata } from 'next';
import { Navbar } from '@/components/common/navbar';
import { Footer } from '@/components/common/footer';
import { AuthCard } from '@/components/auth/auth-card';
import { SignupForm } from '@/components/auth/signup-form';
import { NAV_LINKS } from '@/constants/nav-links';

export const metadata: Metadata = {
  title: 'Criar conta',
  description: 'Crie sua conta na Cafeteria.',
};

export default function SignupPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar navLinks={NAV_LINKS} />
      <main className="flex flex-1 items-center justify-center px-4 py-12 sm:px-6">
        <AuthCard title="Crie sua conta" description="Cadastre-se para aproveitar sua próxima visita.">
          <SignupForm />
        </AuthCard>
      </main>
      <Footer storeName="Cafeteria" />
    </div>
  );
}
