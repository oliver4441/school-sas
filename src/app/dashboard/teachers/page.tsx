'use client';

import { useEffect, useState } from 'react';
import DataTable from '@/components/ui/DataTable';
import { X, UserPlus, Phone, Mail } from 'lucide-react';

interface Teacher {
  id: string;
  name: string;
  email: string;
  phone: string;
  tscNumber: string;
  subjects: string;
  role: string;
  status: string;
}

const mockTeachers: Teacher[] = [
  { id: '1', name: 'Mr. James Koech', email: 'james@school.ac.ke', phone: '0712345678', tscNumber: 'TSC/12345', subjects: 'Math, Physics', role: 'TEACHER', status: 'ACTIVE' },
  { id: '2', name: 'Mrs. Grace Langat', email: 'grace@school.ac.ke', phone: '0723456789', tscNumber: 'TSC/23456', subjects: 'English, Literature', role: 'HOD', status: 'ACTIVE' },
  { id: '3', name: 'Mr. Daniel Kirui', email: 'daniel@school.ac.ke', phone: '0734567890', tscNumber: 'TSC/34567', subjects: 'Biology, Chemistry', role: 'TEACHER', status: 'ACTIVE' },
  { id: '4', name: 'Mrs. Hellen Chebet', email: 'hellen@school.ac.ke', phone: '0745678901', tscNumber: 'TSC/45678', subjects: 'History, CRE', role: 'DEPUTY', status: 'ACTIVE' },
  { id: '5', name: 'Mr. Samuel Kiprono', email: 'samuel@school.ac.ke', phone: '0756789012', tscNumber: 'TSC/56789', subjects: 'Geography, Business', role: 'TEACHER', status: 'ACTIVE' },
];

export default function TeachersPage() {
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);

  useEffect(() => {
    setTimeout(() => { setTeachers(mockTeachers); setLoading(false); }, 300);
  }, []);

  const columns = [
    { key: 'name', label: 'Name', render: (_: unknown, row: Record<string, unknown>) => (
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-purple-500/20 flex items-center justify-center text-purple-400 text-xs font-bold">
          {String(row.name).split(' ').map((n: string) => n[0]).join('').substring(0, 2)}
        </div>
        <span className="font-medium text-white">{String(row.name)}</span>
      </div>
    )},
    { key: 'tscNumber', label: 'TSC No' },
    { key: 'subjects', label: 'Subjects' },
    { key: 'phone', label: 'Phone', render: (val: unknown) => (
      <span className="flex items-center gap-1.5"><Phone className="w-3.5 h-3.5 text-slate-500" />{String(val)}</span>
    )},
    { key: 'email', label: 'Email', render: (val: unknown) => (
      <span className="flex items-center gap-1.5"><Mail className="w-3.5 h-3.5 text-slate-500" />{String(val)}</span>
    )},
    { key: 'role', label: 'Role', render: (val: unknown) => (
      <span className={`px-2 py-0.5 rounded-full text-xs font-medium capitalize ${
        val === 'HOD' ? 'bg-blue-500/10 text-blue-400' :
        val === 'DEPUTY' ? 'bg-purple-500/10 text-purple-400' :
        'bg-slate-500/10 text-slate-400'
      }`}>{String(val).toLowerCase()}</span>
    )},
    { key: 'status', label: 'Status', render: (val: unknown) => (
      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${val === 'ACTIVE' ? 'bg-green-500/10 text-green-400' : 'bg-red-500/10 text-red-400'}`}>
        {String(val)}
      </span>
    )},
  ];

  return (
    <div>
      <DataTable columns={columns} data={teachers as unknown as Record<string, unknown>[]} title="Teachers" addLabel="Add Teacher" onAdd={() => setShowAddModal(true)} loading={loading} />
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="w-full max-w-xl bg-[#141929] rounded-2xl border border-white/10">
            <div className="flex items-center justify-between p-6 border-b border-white/5">
              <h2 className="text-xl font-bold text-white">Add Teacher</h2>
              <button onClick={() => setShowAddModal(false)} className="text-slate-500 hover:text-white"><X className="w-5 h-5" /></button>
            </div>
            <form className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div><label className="block text-sm font-medium text-slate-300 mb-1.5">Full Name</label><input placeholder="Mr. John Doe" className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 text-sm" /></div>
                <div><label className="block text-sm font-medium text-slate-300 mb-1.5">TSC Number</label><input placeholder="TSC/12345" className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 text-sm" /></div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div><label className="block text-sm font-medium text-slate-300 mb-1.5">Email</label><input type="email" placeholder="teacher@school.ac.ke" className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 text-sm" /></div>
                <div><label className="block text-sm font-medium text-slate-300 mb-1.5">Phone</label><input placeholder="0712345678" className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 text-sm" /></div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div><label className="block text-sm font-medium text-slate-300 mb-1.5">Subjects</label><input placeholder="Math, Physics" className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 text-sm" /></div>
                <div><label className="block text-sm font-medium text-slate-300 mb-1.5">Role</label><select className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-blue-500 text-sm"><option>TEACHER</option><option>HOD</option><option>DEPUTY</option><option>PRINCIPAL</option></select></div>
              </div>
              <div className="flex justify-end gap-3 pt-4">
                <button type="button" onClick={() => setShowAddModal(false)} className="px-6 py-2.5 rounded-xl bg-white/5 text-slate-300 hover:bg-white/10 text-sm font-medium">Cancel</button>
                <button type="submit" className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium inline-flex items-center gap-2"><UserPlus className="w-4 h-4" /> Add Teacher</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
