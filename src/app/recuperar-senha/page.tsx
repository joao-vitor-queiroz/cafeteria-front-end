import type { Metadata } from 'next';
import { Navbar } from '@/components/common/navbar';
import { Footer } from '@/components/common/footer';
import { AuthCard } from '@/components/auth/auth-card';
import { PasswordResetForm } from '@/components/auth/password-reset-form';
import { NAV_LINKS } from '@/constants/nav-links';

export const metadata: Metadata = {
  title: 'Recuperar senha | Cafeteria',
  description: 'Solicite as instruções para recuperar sua senha.',
};

export default function PasswordResetPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar navLinks={NAV_LINKS} />
      <main className="flex flex-1 items-center justify-center px-4 py-12 sm:px-6">
        <AuthCard
          title="Recuperar senha"
          description="Informe seu email e enviaremos as instruções para redefinir sua senha."
        >
          <PasswordResetForm />
        </AuthCard>
      </main>
      <Footer storeName="Cafeteria" />
    </div>
  );
}
