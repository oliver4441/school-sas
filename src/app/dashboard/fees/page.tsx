'use client';

import { useEffect, useState } from 'react';
import { CreditCard, Plus, Search, Filter, Download, CheckCircle, Clock, XCircle, X } from 'lucide-react';

interface Payment {
  id: string;
  student: string;
  class: string;
  amount: number;
  method: string;
  reference: string;
  status: string;
  date: string;
}

const mockPayments: Payment[] = [
  { id: '1', student: 'John Kamau', class: 'Form 1A', amount: 15000, method: 'M-Pesa', reference: 'QKJ7HGF9D', status: 'COMPLETED', date: '2026-06-15' },
  { id: '2', student: 'Mary Wanjiku', class: 'Form 1A', amount: 25000, method: 'M-Pesa', reference: 'QKJ8HGF0E', status: 'COMPLETED', date: '2026-06-14' },
  { id: '3', student: 'Peter Ochieng', class: 'Form 2B', amount: 10000, method: 'Cash', reference: 'CASH-001', status: 'COMPLETED', date: '2026-06-14' },
  { id: '4', student: 'Grace Akinyi', class: 'Form 2A', amount: 20000, method: 'M-Pesa', reference: 'QKJ9HGF1F', status: 'PENDING', date: '2026-06-13' },
  { id: '5', student: 'James Mwangi', class: 'Form 3A', amount: 30000, method: 'Bank', reference: 'BNK-2026-001', status: 'COMPLETED', date: '2026-06-12' },
  { id: '6', student: 'Faith Njeri', class: 'Form 3B', amount: 5000, method: 'M-Pesa', reference: 'QKJHGF2G', status: 'FAILED', date: '2026-06-11' },
];

export default function FeesPage() {
  const [payments, setPayments] = useState<Payment[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAdd, setShowAdd] = useState(false);
  const [search, setSearch] = useState('');

  useEffect(() => {
    setTimeout(() => { setPayments(mockPayments); setLoading(false); }, 300);
  }, []);

  const filtered = payments.filter(p => p.student.toLowerCase().includes(search.toLowerCase()) || p.reference.toLowerCase().includes(search.toLowerCase()));
  const totalCollected = payments.filter(p => p.status === 'COMPLETED').reduce((s, p) => s + p.amount, 0);
  const totalPending = payments.filter(p => p.status === 'PENDING').reduce((s, p) => s + p.amount, 0);

  if (loading) return <div className="text-slate-500 text-center py-12">Loading...</div>;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div><h1 className="text-2xl font-bold text-white">Fee Management</h1><p className="text-slate-400 text-sm mt-1">{payments.length} transactions</p></div>
        <button onClick={() => setShowAdd(true)} className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium"><Plus className="w-4 h-4" /> Record Payment</button>
      </div>

      {/* Summary Cards */}
      <div className="grid sm:grid-cols-3 gap-4 mb-6">
        <div className="p-4 rounded-xl bg-green-500/5 border border-green-500/10">
          <div className="text-sm text-slate-400 mb-1">Total Collected</div>
          <div className="text-2xl font-bold text-green-400">KES {totalCollected.toLocaleString()}</div>
        </div>
        <div className="p-4 rounded-xl bg-orange-500/5 border border-orange-500/10">
          <div className="text-sm text-slate-400 mb-1">Pending</div>
          <div className="text-2xl font-bold text-orange-400">KES {totalPending.toLocaleString()}</div>
        </div>
        <div className="p-4 rounded-xl bg-blue-500/5 border border-blue-500/10">
          <div className="text-sm text-slate-400 mb-1">Collection Rate</div>
          <div className="text-2xl font-bold text-blue-400">{Math.round((totalCollected / (totalCollected + totalPending)) * 100)}%</div>
        </div>
      </div>

      {/* Search */}
      <div className="relative mb-4">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by student or reference..."
          className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 text-sm" />
      </div>

      {/* Table */}
      <div className="rounded-xl border border-white/[0.06] overflow-hidden">
        <table className="w-full">
          <thead><tr className="border-b border-white/[0.06]">
            <th className="text-left text-xs font-medium text-slate-500 uppercase px-4 py-3">Student</th>
            <th className="text-left text-xs font-medium text-slate-500 uppercase px-4 py-3">Class</th>
            <th className="text-left text-xs font-medium text-slate-500 uppercase px-4 py-3">Amount</th>
            <th className="text-left text-xs font-medium text-slate-500 uppercase px-4 py-3">Method</th>
            <th className="text-left text-xs font-medium text-slate-500 uppercase px-4 py-3">Reference</th>
            <th className="text-left text-xs font-medium text-slate-500 uppercase px-4 py-3">Status</th>
            <th className="text-left text-xs font-medium text-slate-500 uppercase px-4 py-3">Date</th>
          </tr></thead>
          <tbody className="divide-y divide-white/[0.04]">
            {filtered.map(p => (
              <tr key={p.id} className="hover:bg-white/[0.02]">
                <td className="px-4 py-3 text-sm font-medium text-white">{p.student}</td>
                <td className="px-4 py-3 text-sm text-slate-400">{p.class}</td>
                <td className="px-4 py-3 text-sm font-medium text-white">KES {p.amount.toLocaleString()}</td>
                <td className="px-4 py-3 text-sm text-slate-400">{p.method}</td>
                <td className="px-4 py-3 text-sm text-slate-500 font-mono">{p.reference}</td>
                <td className="px-4 py-3"><span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${p.status === 'COMPLETED' ? 'bg-green-500/10 text-green-400' : p.status === 'PENDING' ? 'bg-orange-500/10 text-orange-400' : 'bg-red-500/10 text-red-400'}`}>
                  {p.status === 'COMPLETED' ? <CheckCircle className="w-3 h-3" /> : p.status === 'PENDING' ? <Clock className="w-3 h-3" /> : <XCircle className="w-3 h-3" />}
                  {p.status}
                </span></td>
                <td className="px-4 py-3 text-sm text-slate-500">{p.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showAdd && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="w-full max-w-lg bg-[#141929] rounded-2xl border border-white/10">
            <div className="flex items-center justify-between p-6 border-b border-white/5">
              <h2 className="text-xl font-bold text-white">Record Payment</h2>
              <button onClick={() => setShowAdd(false)} className="text-slate-500 hover:text-white"><X className="w-5 h-5" /></button>
            </div>
            <form className="p-6 space-y-4">
              <div><label className="block text-sm font-medium text-slate-300 mb-1.5">Student</label><input placeholder="Search student..." className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 text-sm" /></div>
              <div className="grid grid-cols-2 gap-4">
                <div><label className="block text-sm font-medium text-slate-300 mb-1.5">Amount (KES)</label><input type="number" placeholder="15000" className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 text-sm" /></div>
                <div><label className="block text-sm font-medium text-slate-300 mb-1.5">Method</label><select className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-blue-500 text-sm"><option>M-Pesa</option><option>Cash</option><option>Bank</option><option>Cheque</option></select></div>
              </div>
              <div><label className="block text-sm font-medium text-slate-300 mb-1.5">Reference / Receipt</label><input placeholder="M-Pesa receipt or receipt number" className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 text-sm" /></div>
              <div><label className="block text-sm font-medium text-slate-300 mb-1.5">Description</label><input placeholder="Tuition, Activity, etc." className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 text-sm" /></div>
              <div className="flex justify-end gap-3 pt-4">
                <button type="button" onClick={() => setShowAdd(false)} className="px-6 py-2.5 rounded-xl bg-white/5 text-slate-300 hover:bg-white/10 text-sm font-medium">Cancel</button>
                <button type="submit" className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium">Record Payment</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
