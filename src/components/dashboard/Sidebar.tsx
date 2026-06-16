'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  GraduationCap, LayoutDashboard, Users, BookOpen, FileText,
  CreditCard, BarChart3, Bell, Settings, LogOut, ChevronDown
} from 'lucide-react';
import { useState } from 'react';
import type { AuthUser } from '@/lib/auth';

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', href: '/dashboard' },
  { icon: Users, label: 'Students', href: '/dashboard/students' },
  { icon: Users, label: 'Teachers', href: '/dashboard/teachers' },
  { icon: BookOpen, label: 'Classes', href: '/dashboard/classes' },
  { icon: BookOpen, label: 'Subjects', href: '/dashboard/subjects' },
  { icon: FileText, label: 'Exams', href: '/dashboard/exams' },
  { icon: CreditCard, label: 'Fees', href: '/dashboard/fees' },
  { icon: BarChart3, label: 'Reports', href: '/dashboard/reports' },
  { icon: Bell, label: 'Notices', href: '/dashboard/notices' },
  { icon: Settings, label: 'Settings', href: '/dashboard/settings' },
];

export default function Sidebar({ user }: { user: AuthUser }) {
  const pathname = usePathname();
  const [loggingOut, setLoggingOut] = useState(false);

  const handleLogout = async () => {
    setLoggingOut(true);
    await fetch('/api/auth/logout', { method: 'POST' });
    window.location.href = '/login';
  };

  return (
    <aside className="fixed left-0 top-0 bottom-0 w-64 bg-[#0d1220] border-r border-white/5 flex flex-col z-40">
      {/* Logo */}
      <div className="h-16 flex items-center gap-2 px-5 border-b border-white/5">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
          <GraduationCap className="w-5 h-5 text-white" />
        </div>
        <span className="font-bold text-white text-lg">School SAS</span>
      </div>

      {/* Nav */}
      <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const active = pathname === item.href || (item.href !== '/dashboard' && pathname.startsWith(item.href));
          return (
            <Link key={item.href} href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                active ? 'bg-blue-600/10 text-blue-400' : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}>
              <item.icon className="w-5 h-5" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* User */}
      <div className="p-3 border-t border-white/5">
        <div className="flex items-center gap-3 px-3 py-2">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-semibold text-sm">
            {user.name.charAt(0).toUpperCase()}
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-sm font-medium text-white truncate">{user.name}</div>
            <div className="text-xs text-slate-500 capitalize">{user.role.toLowerCase()}</div>
          </div>
          <button onClick={handleLogout} disabled={loggingOut} className="text-slate-500 hover:text-red-400 transition-colors" title="Logout">
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </aside>
  );
}
