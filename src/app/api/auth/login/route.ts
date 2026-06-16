import { NextRequest, NextResponse } from 'next/server';
import { verifyPassword, createToken, setAuthCookie, getPrisma } from '@/lib/auth';

export async function POST(req: NextRequest) {
  try {
    const { email, password } = await req.json();

    if (!email || !password) {
      return NextResponse.json({ error: 'Email and password are required' }, { status: 400 });
    }

    const prisma = await getPrisma();
    const admin = await prisma.admin.findUnique({
      where: { email },
      include: { school: true },
    });

    if (!admin) {
      return NextResponse.json({ error: 'Invalid email or password' }, { status: 401 });
    }

    const valid = await verifyPassword(password, admin.password);
    if (!valid) {
      return NextResponse.json({ error: 'Invalid email or password' }, { status: 401 });
    }

    const token = await createToken({
      id: admin.id,
      name: admin.name,
      email: admin.email,
      role: admin.role,
      schoolId: admin.schoolId,
    });

    await setAuthCookie(token);

    return NextResponse.json({
      user: { id: admin.id, name: admin.name, email: admin.email, role: admin.role, schoolId: admin.schoolId },
      school: { id: admin.school.id, name: admin.school.name, slug: admin.school.slug },
    });
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json({ error: 'Something went wrong' }, { status: 500 });
  }
}
