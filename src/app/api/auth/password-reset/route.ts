import { NextResponse } from 'next/server';
import { back4app, getBack4AppError, isBack4AppReady } from '@/lib/back4app';
import { isRecord } from '@/lib/auth-server';

export async function POST(request: Request) {
  const body: unknown = await request.json().catch(() => null);
  const email =
    isRecord(body) && typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';

  if (!email) {
    return NextResponse.json(
      { success: false, message: 'Informe seu email.' },
      { status: 400 }
    );
  }

  try {
    if (!isBack4AppReady()) {
      return NextResponse.json(
        { success: false, message: 'Configure as credenciais do Back4App no servidor.' },
        { status: 500 }
      );
    }

    await back4app.post('/requestPasswordReset', { email });
  } catch (error) {
    const parseError = getBack4AppError(error);
    if (parseError.code !== 205) {
      console.error('[API Auth Password Reset Error]:', parseError.message);
      return NextResponse.json(
        {
          success: false,
          message: `O Back4App recusou a solicitação: ${parseError.message}`,
        },
        { status: parseError.status }
      );
    }
  }

  return NextResponse.json({
    success: true,
    message: 'Se houver uma conta com esse email, enviaremos as instruções de recuperação.',
  });
}
