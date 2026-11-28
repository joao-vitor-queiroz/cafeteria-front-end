import { NextResponse } from 'next/server';
import { back4app, getBack4AppError, isBack4AppReady } from '@/lib/back4app';
import {
  isRecord,
  setSessionCookie,
  toAuthUser,
  type ParseUser,
} from '@/lib/auth-server';

export async function POST(request: Request) {
  const body: unknown = await request.json().catch(() => null);
  if (!isRecord(body)) {
    return NextResponse.json(
      { success: false, message: 'Informe seu email ou nome de usuário e senha.' },
      { status: 400 }
    );
  }

  const identifier = typeof body.identifier === 'string' ? body.identifier.trim() : '';
  const password = typeof body.password === 'string' ? body.password : '';
  if (!identifier || !password) {
    return NextResponse.json(
      { success: false, message: 'Informe seu email ou nome de usuário e senha.' },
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

    const { data: parseUser } = await back4app.post<ParseUser>(
      '/login',
      { username: identifier, password },
      { headers: { 'X-Parse-Revocable-Session': '1' } }
    );

    if (!parseUser.sessionToken) {
      return NextResponse.json(
        { success: false, message: 'Não foi possível iniciar a sessão.' },
        { status: 502 }
      );
    }

    const response = NextResponse.json({
      success: true,
      authenticated: true,
      user: toAuthUser(parseUser),
    });
    setSessionCookie(response, parseUser.sessionToken);
    return response;
  } catch (error) {
    const parseError = getBack4AppError(error);
    if ([400, 401, 403].includes(parseError.status)) {
      return NextResponse.json(
        { success: false, message: 'Email/nome de usuário ou senha inválidos.' },
        { status: 401 }
      );
    }

    return NextResponse.json(
      { success: false, message: 'Não foi possível entrar. Tente novamente mais tarde.' },
      { status: 502 }
    );
  }
}