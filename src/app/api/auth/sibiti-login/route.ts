import { eq } from 'drizzle-orm';
import { type NextRequest, NextResponse } from 'next/server';

import { envServer } from '-/lib/env/server';
import { db } from '-/lib/server/db';
import { passwords, users } from '-/lib/server/db/schema';
import { comparePassword } from '-/lib/utils/compare-password';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);

  const sibitiHeader = request.headers.get('X-Sibiti');

  if (!sibitiHeader || sibitiHeader !== envServer.SIBITI_KEY) {
    return NextResponse.json(
      { success: false, error: 'Unauthorized' },
      { status: 401 },
    );
  }

  const email = searchParams.get('email');
  const password = searchParams.get('password');

  if (!email || !password) {
    return NextResponse.json(
      {
        success: false,
        error: 'Email and password are required',
      },
      { status: 400 },
    );
  }
  const userQuery = await db
    .select()
    .from(users)
    .where(eq(users.email, email))
    .innerJoin(passwords, eq(users.id, passwords.id));

  if (!userQuery.length || !userQuery[0]) {
    return NextResponse.json(
      { success: false, error: 'User not found' },
      { status: 404 },
    );
  }

  const user = userQuery[0];

  const { passwordIsSame } = await comparePassword(
    password,
    user.passwords.password,
  );

  if (!passwordIsSame) {
    return NextResponse.json(
      { success: false, error: 'Wrong password' },
      { status: 401 },
    );
  }

  return NextResponse.json(
    { data: user.users, success: true },
    { status: 200 },
  );
}
