import { NextResponse } from 'next/server';
import { getAuthUser } from '@/lib/auth';
import { prisma } from '@/lib/db';

export async function GET() {
  try {
    const user = await getAuthUser();
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const db = prisma();
    const schoolId = user.schoolId;

    const [totalStudents, totalTeachers, totalClasses, payments] = await Promise.all([
      db.student.count({ where: { schoolId, status: 'ACTIVE' } }),
      db.teacher.count({ where: { schoolId, status: 'ACTIVE' } }),
      db.class.count({ where: { schoolId, status: 'ACTIVE' } }),
      db.payment.findMany({
        where: { schoolId, status: 'COMPLETED' },
        select: { amount: true },
      }),
    ]);

    const totalCollected = payments.reduce((sum, p) => sum + p.amount, 0);
    const pendingPayments = await db.payment.count({ where: { schoolId, status: 'PENDING' } });

    return NextResponse.json({
      totalStudents,
      totalTeachers,
      totalClasses,
      totalCollected,
      pendingPayments,
      recentNotices: 0,
    });
  } catch (error) {
    console.error('Stats error:', error);
    return NextResponse.json({
      totalStudents: 0,
      totalTeachers: 0,
      totalClasses: 0,
      totalCollected: 0,
      pendingPayments: 0,
      recentNotices: 0,
    });
  }
}
