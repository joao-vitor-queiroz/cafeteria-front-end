import { NextResponse } from 'next/server';
import { back4app, getBack4AppError, isBack4AppReady } from '@/lib/back4app';
import {
  clearSessionCookie,
  getSessionToken,
  toAuthUser,
  type ParseUser,
} from '@/lib/auth-server';

export async function GET() {
  const sessionToken = await getSessionToken();
  if (!sessionToken) {
    return NextResponse.json({ success: true, authenticated: false, user: null });
  }

  try {
    if (!isBack4AppReady()) {
      return NextResponse.json(
        { success: false, message: 'Configure as credenciais do Back4App no servidor.' },
        { status: 500 }
      );
    }

    const { data: parseUser } = await back4app.get<ParseUser>('/users/me', {
      headers: { 'X-Parse-Session-Token': sessionToken },
    });

    return NextResponse.json({
      success: true,
      authenticated: true,
      user: toAuthUser(parseUser),
    });
  } catch (error) {
    const parseError = getBack4AppError(error);
    if ([401, 403].includes(parseError.status)) {
      const response = NextResponse.json({
        success: true,
        authenticated: false,
        user: null,
      });
      clearSessionCookie(response);
      return response;
    }

    console.error('[API Auth Session Error]:', parseError.message);
    return NextResponse.json(
      { success: false, message: `Não foi possível verificar a sessão: ${parseError.message}` },
      { status: parseError.status }
    );
  }
}
