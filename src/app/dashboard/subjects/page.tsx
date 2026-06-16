'use client';

import { useEffect, useState } from 'react';
import { BookOpen, Plus, X } from 'lucide-react';

interface Subject {
  id: string;
  name: string;
  code: string;
  type: string;
  classes: string;
  teacher: string;
}

const mockSubjects: Subject[] = [
  { id: '1', name: 'Mathematics', code: 'MAT', type: 'COMPULSORY', classes: 'Form 1-4', teacher: 'Mr. James Koech' },
  { id: '2', name: 'English', code: 'ENG', type: 'COMPULSORY', classes: 'Form 1-4', teacher: 'Mrs. Grace Langat' },
  { id: '3', name: 'Kiswahili', code: 'KIS', type: 'COMPULSORY', classes: 'Form 1-4', teacher: 'Mr. Samuel Kiprono' },
  { id: '4', name: 'Physics', code: 'PHY', type: 'OPTIONAL', classes: 'Form 1-4', teacher: 'Mr. James Koech' },
  { id: '5', name: 'Chemistry', code: 'CHE', type: 'OPTIONAL', classes: 'Form 1-4', teacher: 'Mr. Daniel Kirui' },
  { id: '6', name: 'Biology', code: 'BIO', type: 'OPTIONAL', classes: 'Form 1-4', teacher: 'Mr. Daniel Kirui' },
  { id: '7', name: 'History', code: 'HIS', type: 'OPTIONAL', classes: 'Form 1-4', teacher: 'Mrs. Hellen Chebet' },
  { id: '8', name: 'Geography', code: 'GEO', type: 'OPTIONAL', classes: 'Form 1-4', teacher: 'Mr. Samuel Kiprono' },
  { id: '9', name: 'CRE', code: 'CRE', type: 'OPTIONAL', classes: 'Form 1-4', teacher: 'Mrs. Hellen Chebet' },
  { id: '10', name: 'Business Studies', code: 'BST', type: 'OPTIONAL', classes: 'Form 3-4', teacher: 'Mr. Samuel Kiprono' },
];

export default function SubjectsPage() {
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAdd, setShowAdd] = useState(false);

  useEffect(() => {
    setTimeout(() => { setSubjects(mockSubjects); setLoading(false); }, 300);
  }, []);

  if (loading) return <div className="text-slate-500 text-center py-12">Loading...</div>;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div><h1 className="text-2xl font-bold text-white">Subjects</h1><p className="text-slate-400 text-sm mt-1">{subjects.length} subjects</p></div>
        <button onClick={() => setShowAdd(true)} className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium"><Plus className="w-4 h-4" /> Add Subject</button>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {subjects.map(subject => (
          <div key={subject.id} className="p-5 rounded-2xl bg-white/[0.03] border border-white/[0.06] hover:border-blue-500/20 transition-colors">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center">
                  <BookOpen className="w-5 h-5 text-purple-400" />
                </div>
                <div>
                  <h3 className="font-semibold text-white">{subject.name}</h3>
                  <p className="text-xs text-slate-500">{subject.code}</p>
                </div>
              </div>
              <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${subject.type === 'COMPULSORY' ? 'bg-blue-500/10 text-blue-400' : 'bg-slate-500/10 text-slate-400'}`}>
                {subject.type}
              </span>
            </div>
            <div className="text-sm text-slate-400">
              <span>Classes: {subject.classes}</span>
              <span className="mx-2">|</span>
              <span>{subject.teacher}</span>
            </div>
          </div>
        ))}
      </div>

      {showAdd && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="w-full max-w-lg bg-[#141929] rounded-2xl border border-white/10">
            <div className="flex items-center justify-between p-6 border-b border-white/5">
              <h2 className="text-xl font-bold text-white">Add Subject</h2>
              <button onClick={() => setShowAdd(false)} className="text-slate-500 hover:text-white"><X className="w-5 h-5" /></button>
            </div>
            <form className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div><label className="block text-sm font-medium text-slate-300 mb-1.5">Subject Name</label><input placeholder="Mathematics" className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 text-sm" /></div>
                <div><label className="block text-sm font-medium text-slate-300 mb-1.5">Code</label><input placeholder="MAT" className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 text-sm" /></div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div><label className="block text-sm font-medium text-slate-300 mb-1.5">Type</label><select className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-blue-500 text-sm"><option>COMPULSORY</option><option>OPTIONAL</option><option>TECHNICAL</option></select></div>
                <div><label className="block text-sm font-medium text-slate-300 mb-1.5">Assigned Teacher</label><input placeholder="Select teacher" className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 text-sm" /></div>
              </div>
              <div className="flex justify-end gap-3 pt-4">
                <button type="button" onClick={() => setShowAdd(false)} className="px-6 py-2.5 rounded-xl bg-white/5 text-slate-300 hover:bg-white/10 text-sm font-medium">Cancel</button>
                <button type="submit" className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium">Add Subject</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
