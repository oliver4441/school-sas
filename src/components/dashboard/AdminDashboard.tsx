'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Users, BookOpen, CreditCard, TrendingUp,
  ArrowUpRight, ArrowDownRight, Clock, AlertCircle
} from 'lucide-react';
import type { AuthUser } from '@/lib/auth';

interface DashboardStats {
  totalStudents: number;
  totalTeachers: number;
  totalClasses: number;
  totalCollected: number;
  pendingPayments: number;
  recentNotices: number;
}

const defaultStats: DashboardStats = {
  totalStudents: 0,
  totalTeachers: 0,
  totalClasses: 0,
  totalCollected: 0,
  pendingPayments: 0,
  recentNotices: 0,
};

export default function AdminDashboard({ user }: { user: AuthUser }) {
  const [stats, setStats] = useState<DashboardStats>(defaultStats);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadStats() {
      try {
        const res = await fetch('/api/dashboard/stats');
        if (res.ok) {
          const data = await res.json();
          setStats(data);
        }
      } catch {
        // Use defaults
      } finally {
        setLoading(false);
      }
    }
    loadStats();
  }, []);

  const statCards = [
    { label: 'Total Students', value: stats.totalStudents, icon: Users, color: 'text-blue-400', bg: 'bg-blue-400/10', change: '+12%', up: true },
    { label: 'Teachers', value: stats.totalTeachers, icon: Users, color: 'text-purple-400', bg: 'bg-purple-400/10', change: '+3%', up: true },
    { label: 'Fee Collected', value: `KES ${stats.totalCollected.toLocaleString()}`, icon: CreditCard, color: 'text-green-400', bg: 'bg-green-400/10', change: '+18%', up: true },
    { label: 'Pending Fees', value: `KES ${stats.pendingPayments.toLocaleString()}`, icon: AlertCircle, color: 'text-orange-400', bg: 'bg-orange-400/10', change: '-5%', up: false },
  ];

  const quickActions = [
    { label: 'Add Student', desc: 'Register a new student', href: '/dashboard/students?action=add' },
    { label: 'Record Payment', desc: 'Log a fee payment', href: '/dashboard/fees?action=add' },
    { label: 'Create Exam', desc: 'Set up a new exam', href: '/dashboard/exams?action=add' },
    { label: 'Send Notice', desc: 'Notify parents/staff', href: '/dashboard/notices?action=add' },
  ];

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white mb-1">Welcome back, {user.name.split(' ')[0]}</h1>
        <p className="text-slate-400">Here&apos;s what&apos;s happening at your school today.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {statCards.map((card, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
            className="p-5 rounded-2xl bg-white/[0.03] border border-white/[0.06]">
            <div className="flex items-center justify-between mb-3">
              <div className={`w-10 h-10 rounded-xl ${card.bg} flex items-center justify-center`}>
                <card.icon className={`w-5 h-5 ${card.color}`} />
              </div>
              <div className={`flex items-center gap-1 text-xs font-medium ${card.up ? 'text-green-400' : 'text-red-400'}`}>
                {card.up ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                {card.change}
              </div>
            </div>
            <div className="text-2xl font-bold text-white mb-1">{loading ? '...' : card.value}</div>
            <div className="text-sm text-slate-500">{card.label}</div>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Quick Actions */}
        <div className="lg:col-span-2">
          <h2 className="text-lg font-semibold text-white mb-4">Quick Actions</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {quickActions.map((action, i) => (
              <a key={i} href={action.href}
                className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.06] hover:border-blue-500/30 hover:bg-blue-500/5 transition-all group">
                <div className="font-medium text-white group-hover:text-blue-400 transition-colors">{action.label}</div>
                <div className="text-sm text-slate-500 mt-1">{action.desc}</div>
              </a>
            ))}
          </div>

          {/* Recent Activity Placeholder */}
          <h2 className="text-lg font-semibold text-white mt-8 mb-4">Recent Activity</h2>
          <div className="rounded-xl bg-white/[0.03] border border-white/[0.06] divide-y divide-white/5">
            {[
              { text: 'Fee payment received from John Doe (Form 2A)', time: '2 hours ago', type: 'payment' },
              { text: 'New student admitted: Mary Wanjiku (Form 1B)', time: '5 hours ago', type: 'student' },
              { text: 'Exam created: Term 1 Mid-Exam 2026', time: '1 day ago', type: 'exam' },
              { text: 'Notice sent to all parents: PTA Meeting', time: '2 days ago', type: 'notice' },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3 px-4 py-3">
                <Clock className="w-4 h-4 text-slate-600 shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="text-sm text-slate-300 truncate">{item.text}</div>
                </div>
                <div className="text-xs text-slate-600 shrink-0">{item.time}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Fee Collection Chart Placeholder */}
          <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/[0.06]">
            <h3 className="font-semibold text-white mb-4">Fee Collection (This Term)</h3>
            <div className="space-y-3">
              {[
                { label: 'Form 1', pct: 72, amount: 450000 },
                { label: 'Form 2', pct: 58, amount: 380000 },
                { label: 'Form 3', pct: 81, amount: 520000 },
                { label: 'Form 4', pct: 45, amount: 290000 },
              ].map((row, i) => (
                <div key={i}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-slate-400">{row.label}</span>
                    <span className="text-white font-medium">KES {row.amount.toLocaleString()}</span>
                  </div>
                  <div className="h-2 rounded-full bg-white/5">
                    <div className="h-full rounded-full bg-gradient-to-r from-blue-500 to-purple-500" style={{ width: `${row.pct}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Upcoming Events */}
          <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/[0.06]">
            <h3 className="font-semibold text-white mb-4">Upcoming Events</h3>
            <div className="space-y-3">
              {[
                { title: 'Mid-Term Exams', date: 'Jun 23 - Jun 27', color: 'bg-orange-500' },
                { title: 'Parents Meeting', date: 'Jul 5', color: 'bg-blue-500' },
                { title: 'Sports Day', date: 'Jul 12', color: 'bg-green-500' },
                { title: 'Term Ends', date: 'Jul 18', color: 'bg-purple-500' },
              ].map((event, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className={`w-2 h-2 rounded-full ${event.color}`} />
                  <div className="flex-1">
                    <div className="text-sm text-white">{event.title}</div>
                    <div className="text-xs text-slate-500">{event.date}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
