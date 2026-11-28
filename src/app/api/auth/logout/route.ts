import { NextResponse } from 'next/server';
import { back4app, getBack4AppError, isBack4AppReady } from '@/lib/back4app';
import { clearSessionCookie, getSessionToken } from '@/lib/auth-server';

export async function POST() {
  const sessionToken = await getSessionToken();
  if (!sessionToken) {
    return NextResponse.json(
      { success: false, message: 'Nenhuma sessão ativa foi encontrada.' },
      { status: 401 }
    );
  }

  try {
    if (!isBack4AppReady()) {
      return NextResponse.json(
        { success: false, message: 'Configure as credenciais do Back4App no servidor.' },
        { status: 500 }
      );
    }

    await back4app.post(
      '/logout',
      {},
      { headers: { 'X-Parse-Session-Token': sessionToken } }
    );

    const response = NextResponse.json({ success: true });
    clearSessionCookie(response);
    return response;
  } catch (error) {
    const parseError = getBack4AppError(error);
    console.error('[API Auth Logout Error]:', parseError.message);
    return NextResponse.json(
      {
        success: false,
        message: `Não foi possível encerrar a sessão: ${parseError.message}`,
      },
      { status: parseError.status }
    );
  }
}
