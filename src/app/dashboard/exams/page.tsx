'use client';

import { useEffect, useState } from 'react';
import { FileText, Plus, Calendar, Clock, CheckCircle, X } from 'lucide-react';

interface Exam {
  id: string;
  name: string;
  class: string;
  term: string;
  year: number;
  startDate: string;
  endDate: string;
  status: string;
  subjects: number;
}

const mockExams: Exam[] = [
  { id: '1', name: 'Mid-Term Exam', class: 'Form 1', term: 'Term 1', year: 2026, startDate: '2026-06-23', endDate: '2026-06-27', status: 'UPCOMING', subjects: 10 },
  { id: '2', name: 'Mid-Term Exam', class: 'Form 2', term: 'Term 1', year: 2026, startDate: '2026-06-23', endDate: '2026-06-27', status: 'UPCOMING', subjects: 11 },
  { id: '3', name: 'End-Term Exam', class: 'Form 1', term: 'Term 1', year: 2026, startDate: '2026-04-07', endDate: '2026-04-11', status: 'COMPLETED', subjects: 10 },
  { id: '4', name: 'CAT 1', class: 'Form 3', term: 'Term 1', year: 2026, startDate: '2026-03-10', endDate: '2026-03-12', status: 'COMPLETED', subjects: 9 },
];

export default function ExamsPage() {
  const [exams, setExams] = useState<Exam[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAdd, setShowAdd] = useState(false);

  useEffect(() => {
    setTimeout(() => { setExams(mockExams); setLoading(false); }, 300);
  }, []);

  if (loading) return <div className="text-slate-500 text-center py-12">Loading...</div>;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div><h1 className="text-2xl font-bold text-white">Exams</h1><p className="text-slate-400 text-sm mt-1">{exams.length} exams</p></div>
        <button onClick={() => setShowAdd(true)} className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium"><Plus className="w-4 h-4" /> Create Exam</button>
      </div>

      <div className="space-y-4">
        {exams.map(exam => (
          <div key={exam.id} className="p-5 rounded-2xl bg-white/[0.03] border border-white/[0.06] hover:border-blue-500/20 transition-colors">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${exam.status === 'COMPLETED' ? 'bg-green-500/10' : exam.status === 'ONGOING' ? 'bg-blue-500/10' : 'bg-orange-500/10'}`}>
                  {exam.status === 'COMPLETED' ? <CheckCircle className="w-6 h-6 text-green-400" /> : <FileText className={`w-6 h-6 ${exam.status === 'ONGOING' ? 'text-blue-400' : 'text-orange-400'}`} />}
                </div>
                <div>
                  <h3 className="font-semibold text-white">{exam.name} — {exam.class}</h3>
                  <div className="flex items-center gap-4 mt-1 text-sm text-slate-500">
                    <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" />{exam.startDate} to {exam.endDate}</span>
                    <span>{exam.term} {exam.year}</span>
                    <span>{exam.subjects} subjects</span>
                  </div>
                </div>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-medium ${exam.status === 'COMPLETED' ? 'bg-green-500/10 text-green-400' : exam.status === 'ONGOING' ? 'bg-blue-500/10 text-blue-400' : 'bg-orange-500/10 text-orange-400'}`}>
                {exam.status}
              </span>
            </div>
          </div>
        ))}
      </div>

      {showAdd && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="w-full max-w-xl bg-[#141929] rounded-2xl border border-white/10">
            <div className="flex items-center justify-between p-6 border-b border-white/5">
              <h2 className="text-xl font-bold text-white">Create Exam</h2>
              <button onClick={() => setShowAdd(false)} className="text-slate-500 hover:text-white"><X className="w-5 h-5" /></button>
            </div>
            <form className="p-6 space-y-4">
              <div><label className="block text-sm font-medium text-slate-300 mb-1.5">Exam Name</label><input placeholder="Mid-Term Exam" className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 text-sm" /></div>
              <div className="grid grid-cols-2 gap-4">
                <div><label className="block text-sm font-medium text-slate-300 mb-1.5">Class</label><select className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-blue-500 text-sm"><option>Form 1</option><option>Form 2</option><option>Form 3</option><option>Form 4</option></select></div>
                <div><label className="block text-sm font-medium text-slate-300 mb-1.5">Term</label><select className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-blue-500 text-sm"><option>Term 1</option><option>Term 2</option><option>Term 3</option></select></div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div><label className="block text-sm font-medium text-slate-300 mb-1.5">Start Date</label><input type="date" className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-blue-500 text-sm" /></div>
                <div><label className="block text-sm font-medium text-slate-300 mb-1.5">End Date</label><input type="date" className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-blue-500 text-sm" /></div>
              </div>
              <div className="flex justify-end gap-3 pt-4">
                <button type="button" onClick={() => setShowAdd(false)} className="px-6 py-2.5 rounded-xl bg-white/5 text-slate-300 hover:bg-white/10 text-sm font-medium">Cancel</button>
                <button type="submit" className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium">Create Exam</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
