'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import DataTable from '@/components/ui/DataTable';
import { X, UserPlus } from 'lucide-react';

interface Student {
  id: string;
  admissionNo: string;
  name: string;
  class: string;
  stream: string;
  gender: string;
  guardianPhone: string;
  status: string;
  feeBalance: number;
}

const mockStudents: Student[] = [
  { id: '1', admissionNo: 'KHS/2026/001', name: 'John Kamau', class: 'Form 1', stream: 'A', gender: 'Male', guardianPhone: '0712345678', status: 'ACTIVE', feeBalance: 15000 },
  { id: '2', admissionNo: 'KHS/2026/002', name: 'Mary Wanjiku', class: 'Form 1', stream: 'A', gender: 'Female', guardianPhone: '0723456789', status: 'ACTIVE', feeBalance: 0 },
  { id: '3', admissionNo: 'KHS/2026/003', name: 'Peter Ochieng', class: 'Form 2', stream: 'B', gender: 'Male', guardianPhone: '0734567890', status: 'ACTIVE', feeBalance: 25000 },
  { id: '4', admissionNo: 'KHS/2026/004', name: 'Grace Akinyi', class: 'Form 2', stream: 'A', gender: 'Female', guardianPhone: '0745678901', status: 'ACTIVE', feeBalance: 5000 },
  { id: '5', admissionNo: 'KHS/2026/005', name: 'James Mwangi', class: 'Form 3', stream: 'A', gender: 'Male', guardianPhone: '0756789012', status: 'ACTIVE', feeBalance: 0 },
  { id: '6', admissionNo: 'KHS/2026/006', name: 'Faith Njeri', class: 'Form 3', stream: 'B', gender: 'Female', guardianPhone: '0767890123', status: 'ACTIVE', feeBalance: 10000 },
  { id: '7', admissionNo: 'KHS/2026/007', name: 'David Kipchoge', class: 'Form 4', stream: 'A', gender: 'Male', guardianPhone: '0778901234', status: 'ACTIVE', feeBalance: 0 },
  { id: '8', admissionNo: 'KHS/2026/008', name: 'Sarah Chebet', class: 'Form 4', stream: 'A', gender: 'Female', guardianPhone: '0789012345', status: 'ACTIVE', feeBalance: 30000 },
];

export default function StudentsPage() {
  const router = useRouter();
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);

  useEffect(() => {
    // TODO: Replace with API call
    setTimeout(() => {
      setStudents(mockStudents);
      setLoading(false);
    }, 500);
  }, []);

  const columns = [
    { key: 'admissionNo', label: 'Adm. No' },
    { key: 'name', label: 'Name' },
    { key: 'class', label: 'Class' },
    { key: 'stream', label: 'Stream' },
    { key: 'gender', label: 'Gender' },
    { key: 'guardianPhone', label: 'Guardian Phone' },
    {
      key: 'feeBalance',
      label: 'Fee Balance',
      render: (val: unknown) => {
        const amount = Number(val);
        return (
          <span className={amount > 0 ? 'text-orange-400 font-medium' : 'text-green-400'}>
            {amount > 0 ? `KES ${amount.toLocaleString()}` : 'Cleared'}
          </span>
        );
      },
    },
    {
      key: 'status',
      label: 'Status',
      render: (val: unknown) => (
        <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
          val === 'ACTIVE' ? 'bg-green-500/10 text-green-400' :
          val === 'SUSPENDED' ? 'bg-red-500/10 text-red-400' :
          'bg-slate-500/10 text-slate-400'
        }`}>
          {String(val)}
        </span>
      ),
    },
  ];

  return (
    <div>
      <DataTable
        columns={columns}
        data={students as unknown as Record<string, unknown>[]}
        title="Students"
        addLabel="Add Student"
        onAdd={() => setShowAddModal(true)}
        onRowClick={(row) => router.push(`/dashboard/students/${row.id}`)}
        loading={loading}
      />

      {/* Add Student Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="w-full max-w-2xl bg-[#141929] rounded-2xl border border-white/10 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-white/5">
              <h2 className="text-xl font-bold text-white">Add New Student</h2>
              <button onClick={() => setShowAddModal(false)} className="text-slate-500 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1.5">Admission No.</label>
                  <input placeholder="KHS/2026/001" className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 text-sm" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1.5">Full Name</label>
                  <input placeholder="John Doe" className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 text-sm" />
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1.5">Gender</label>
                  <select className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-blue-500 text-sm">
                    <option value="MALE">Male</option>
                    <option value="FEMALE">Female</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1.5">Date of Birth</label>
                  <input type="date" className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-blue-500 text-sm" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1.5">Class</label>
                  <select className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-blue-500 text-sm">
                    <option>Form 1</option>
                    <option>Form 2</option>
                    <option>Form 3</option>
                    <option>Form 4</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1.5">Guardian Name</label>
                  <input placeholder="Parent/Guardian name" className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 text-sm" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1.5">Guardian Phone</label>
                  <input placeholder="0712345678" className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 text-sm" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1.5">Address</label>
                <input placeholder="Home address" className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 text-sm" />
              </div>
              <div className="flex justify-end gap-3 pt-4">
                <button type="button" onClick={() => setShowAddModal(false)}
                  className="px-6 py-2.5 rounded-xl bg-white/5 text-slate-300 hover:bg-white/10 transition-colors text-sm font-medium">
                  Cancel
                </button>
                <button type="submit"
                  className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white transition-colors text-sm font-medium inline-flex items-center gap-2">
                  <UserPlus className="w-4 h-4" /> Add Student
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
