import { redirect } from 'next/navigation';
import { verifyToken } from '@/lib/auth';
import { cookies } from 'next/headers';
import Sidebar from '@/components/dashboard/Sidebar';
import type { AuthUser } from '@/lib/auth';

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const cookieStore = await cookies();
  const token = cookieStore.get('auth-token')?.value;
  if (!token) redirect('/login');

  const user = await verifyToken(token);
  if (!user) redirect('/login');

  return (
    <div className="min-h-screen bg-[#0a0f1a] flex">
      <Sidebar user={user} />
      <main className="flex-1 ml-64 p-6 lg:p-8">
        {children}
      </main>
    </div>
  );
}
