import { connection, NextResponse } from 'next/server';
import { parseClient, ParseObjectBase } from '@/lib/parse';
import type { Cliente } from '@/types/client';

interface ParseCliente extends ParseObjectBase {
  idCliente?: string;
  nome?: string;
  email?: string;
  telefone?: string;
  dataNascimento?: { __type: string; iso: string } | string;
  endereco?: string;
}

export async function GET() {
  await connection();

  try {
    const results = await parseClient.query<ParseCliente>('Cliente', {
      order: '-createdAt',
    });

    const clientes: Cliente[] = results.map((item) => ({
      id: item.objectId,
      idCliente: item.idCliente ?? item.objectId,
      nome: item.nome ?? '',
      email: item.email ?? '',
      telefone: item.telefone ?? '',
      dataNascimento:
        typeof item.dataNascimento === 'string'
          ? item.dataNascimento
          : item.dataNascimento?.iso ?? '',
      endereco: item.endereco ?? '',
    }));

    return NextResponse.json({ success: true, data: clientes });
  } catch (error) {
    console.error('[API Clientes GET Error]:', error);
    return NextResponse.json(
      { success: false, message: 'Não foi possível carregar os clientes.' },
      { status: 502 }
    );
  }
}
