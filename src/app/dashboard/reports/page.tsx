'use client';

import { BarChart3, Download, FileText, TrendingUp, Users, CreditCard } from 'lucide-react';

export default function ReportsPage() {
  const reports = [
    { icon: Users, title: 'Student Enrollment Report', desc: 'Enrollment trends by class, gender, and term over time.', color: 'text-blue-400', bg: 'bg-blue-400/10' },
    { icon: CreditCard, title: 'Financial Report', desc: 'Fee collection, outstanding balances, and revenue breakdown.', color: 'text-green-400', bg: 'bg-green-400/10' },
    { icon: BarChart3, title: 'Academic Performance', desc: 'Exam results analysis by class, subject, and student.', color: 'text-purple-400', bg: 'bg-purple-400/10' },
    { icon: TrendingUp, title: 'Attendance Report', desc: 'Student and teacher attendance patterns and trends.', color: 'text-orange-400', bg: 'bg-orange-400/10' },
    { icon: FileText, title: 'Fee Statement', desc: 'Individual student fee statements for parents.', color: 'text-cyan-400', bg: 'bg-cyan-400/10' },
    { icon: Users, title: 'Teacher Workload', desc: 'Teaching load distribution across classes and subjects.', color: 'text-pink-400', bg: 'bg-pink-400/10' },
  ];

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-white">Reports & Analytics</h1>
        <p className="text-slate-400 text-sm mt-1">Generate and download school reports</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {reports.map((report, i) => (
          <div key={i} className="p-5 rounded-2xl bg-white/[0.03] border border-white/[0.06] hover:border-blue-500/20 transition-colors cursor-pointer group">
            <div className={`w-10 h-10 rounded-xl ${report.bg} flex items-center justify-center mb-3`}>
              <report.icon className={`w-5 h-5 ${report.color}`} />
            </div>
            <h3 className="font-semibold text-white mb-1 group-hover:text-blue-400 transition-colors">{report.title}</h3>
            <p className="text-sm text-slate-500 mb-4">{report.desc}</p>
            <button className="inline-flex items-center gap-1.5 text-sm text-blue-400 hover:text-blue-300 font-medium">
              <Download className="w-3.5 h-3.5" /> Generate
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
