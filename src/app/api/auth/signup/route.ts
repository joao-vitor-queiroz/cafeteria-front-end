import { NextResponse } from 'next/server';
import { back4app, getBack4AppError, isBack4AppReady } from '@/lib/back4app';
import {
  isRecord,
  isValidEmail,
  setSessionCookie,
  toAuthUser,
  type ParseUser,
} from '@/lib/auth-server';

export async function POST(request: Request) {
  const body: unknown = await request.json().catch(() => null);
  if (!isRecord(body)) {
    return NextResponse.json(
      { success: false, message: 'Preencha os campos do cadastro.' },
      { status: 400 }
    );
  }

  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
  const password = typeof body.password === 'string' ? body.password : '';
  const phone = typeof body.phone === 'string' ? body.phone.trim() : '';
  const birthDate = typeof body.birthDate === 'string' ? body.birthDate : '';
  const address = typeof body.address === 'string' ? body.address.trim() : '';

  if (!name || !email || !password || !phone || !birthDate || !address) {
    return NextResponse.json(
      { success: false, message: 'Preencha todos os campos.' },
      { status: 400 }
    );
  }

  if (!isValidEmail(email)) {
    return NextResponse.json(
      { success: false, message: 'Informe um email válido.' },
      { status: 400 }
    );
  }

  const parsedBirthDate = new Date(`${birthDate}T00:00:00.000Z`);
  if (Number.isNaN(parsedBirthDate.getTime())) {
    return NextResponse.json(
      { success: false, message: 'Informe uma data de nascimento válida.' },
      { status: 400 }
    );
  }

  if (!isBack4AppReady()) {
    return NextResponse.json(
      { success: false, message: 'Configure as credenciais do Back4App no servidor.' },
      { status: 500 }
    );
  }

  const idCliente = crypto.randomUUID();

  try {
    await back4app.post('/classes/Cliente', {
      nome: name,
      email,
      telefone: phone,
      dataNascimento: {
        __type: 'Date',
        iso: parsedBirthDate.toISOString(),
      },
      endereco: address,
      idCliente,
    });
  } catch (error) {
    const parseError = getBack4AppError(error);
    console.error('[API Auth Signup Cliente Error]:', parseError.message);
    return NextResponse.json(
      {
        success: false,
        message: `Não foi possível salvar em Cliente: ${parseError.message}`,
      },
      { status: parseError.status }
    );
  }

  const parseUserData: Record<string, string> = {
    username: name,
    password,
    email,
  };

  try {
    const { data: parseUser } = await back4app.post<ParseUser>(
      '/users',
      parseUserData,
      { headers: { 'X-Parse-Revocable-Session': '1' } }
    );

    const response = NextResponse.json({
      success: true,
      authenticated: Boolean(parseUser.sessionToken),
      user: toAuthUser({
        ...parseUser,
        username: name,
        email,
      }),
    });

    if (parseUser.sessionToken) {
      setSessionCookie(response, parseUser.sessionToken);
    }

    return response;
  } catch (error) {
    const parseError = getBack4AppError(error);
    console.error('[API Auth Signup Error]:', parseError.message);

    if ([202, 203].includes(parseError.code ?? 0)) {
      return NextResponse.json(
        {
          success: false,
          message: 'Os dados foram salvos em Cliente, mas já existe uma conta com esse email.',
        },
        { status: 409 }
      );
    }

    if (parseError.status === 400) {
      return NextResponse.json(
        {
          success: false,
          message: `Os dados foram salvos em Cliente, mas o Parse recusou a conta: ${parseError.message}`,
        },
        { status: 400 }
      );
    }

    return NextResponse.json(
      {
        success: false,
        message:
          `Os dados foram salvos em Cliente, mas não foi possível criar a conta do Parse: ${parseError.message}`,
      },
      { status: parseError.status }
    );
  }
}
