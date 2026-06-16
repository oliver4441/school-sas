import { redirect } from 'next/navigation';
import { getAuthUser } from '@/lib/auth';
import AdminDashboard from '@/components/dashboard/AdminDashboard';

export default async function DashboardPage() {
  const user = await getAuthUser();
  if (!user) redirect('/login');

  return <AdminDashboard user={user} />;
}
