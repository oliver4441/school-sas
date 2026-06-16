import { NextRequest, NextResponse } from 'next/server';
import { hashPassword, createToken, setAuthCookie, getPrisma } from '@/lib/auth';

export async function POST(req: NextRequest) {
  try {
    const { schoolName, adminName, email, phone, password, schoolType } = await req.json();

    if (!schoolName || !adminName || !email || !password) {
      return NextResponse.json({ error: 'All required fields must be filled' }, { status: 400 });
    }

    const prisma = await getPrisma();

    const existing = await prisma.admin.findUnique({ where: { email } });
    if (existing) {
      return NextResponse.json({ error: 'An account with this email already exists' }, { status: 400 });
    }

    const slug = schoolName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') + '-' + Math.random().toString(36).substring(2, 6);

    const hashedPassword = await hashPassword(password);

    const school = await prisma.school.create({
      data: {
        name: schoolName,
        slug,
        type: schoolType || 'SECONDARY',
        phone: phone || null,
        email: email || null,
        admin: {
          create: {
            name: adminName,
            email,
            phone: phone || null,
            password: hashedPassword,
            role: 'ADMIN',
          },
        },
      },
      include: { admin: true },
    });

    const admin = school.admin;
    if (!admin) {
      return NextResponse.json({ error: 'Failed to create admin account' }, { status: 500 });
    }

    const token = await createToken({
      id: admin.id,
      name: admin.name,
      email: admin.email,
      role: admin.role,
      schoolId: school.id,
    });

    await setAuthCookie(token);

    return NextResponse.json({
      user: { id: admin.id, name: admin.name, email: admin.email, role: admin.role, schoolId: school.id },
      school: { id: school.id, name: school.name, slug: school.slug },
    });
  } catch (error) {
    console.error('Signup error:', error);
    return NextResponse.json({ error: 'Something went wrong. Please try again.' }, { status: 500 });
  }
}
