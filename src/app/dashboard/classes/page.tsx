'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Users, Plus, X, GraduationCap } from 'lucide-react';

interface ClassRoom {
  id: string;
  name: string;
  stream: string;
  teacher: string;
  capacity: number;
  enrolled: number;
  subjects: number;
}

const mockClasses: ClassRoom[] = [
  { id: '1', name: 'Form 1', stream: 'A', teacher: 'Mr. James Koech', capacity: 40, enrolled: 38, subjects: 10 },
  { id: '2', name: 'Form 1', stream: 'B', teacher: 'Mrs. Grace Langat', capacity: 40, enrolled: 35, subjects: 10 },
  { id: '3', name: 'Form 2', stream: 'A', teacher: 'Mr. Daniel Kirui', capacity: 40, enrolled: 40, subjects: 11 },
  { id: '4', name: 'Form 2', stream: 'B', teacher: 'Mrs. Hellen Chebet', capacity: 40, enrolled: 32, subjects: 11 },
  { id: '5', name: 'Form 3', stream: 'A', teacher: 'Mr. Samuel Kiprono', capacity: 40, enrolled: 36, subjects: 9 },
  { id: '6', name: 'Form 4', stream: 'A', teacher: 'Mr. James Koech', capacity: 40, enrolled: 39, subjects: 8 },
];

export default function ClassesPage() {
  const [classes, setClasses] = useState<ClassRoom[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAdd, setShowAdd] = useState(false);

  useEffect(() => {
    setTimeout(() => { setClasses(mockClasses); setLoading(false); }, 300);
  }, []);

  if (loading) return <div className="text-slate-500 text-center py-12">Loading...</div>;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white">Classes</h1>
          <p className="text-slate-400 text-sm mt-1">{classes.length} classes</p>
        </div>
        <button onClick={() => setShowAdd(true)} className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
          <Plus className="w-4 h-4" /> Add Class
        </button>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {classes.map((cls, i) => (
          <motion.div key={cls.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
            className="p-5 rounded-2xl bg-white/[0.03] border border-white/[0.06] hover:border-blue-500/20 transition-colors group cursor-pointer">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center">
                  <GraduationCap className="w-5 h-5 text-blue-400" />
                </div>
                <div>
                  <h3 className="font-semibold text-white">{cls.name} {cls.stream}</h3>
                  <p className="text-xs text-slate-500">{cls.teacher}</p>
                </div>
              </div>
              <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-green-500/10 text-green-400">Active</span>
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div className="text-center">
                <div className="text-lg font-bold text-white">{cls.enrolled}</div>
                <div className="text-xs text-slate-500">Students</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-bold text-white">{cls.capacity}</div>
                <div className="text-xs text-slate-500">Capacity</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-bold text-white">{cls.subjects}</div>
                <div className="text-xs text-slate-500">Subjects</div>
              </div>
            </div>
            <div className="mt-3 h-1.5 rounded-full bg-white/5">
              <div className="h-full rounded-full bg-gradient-to-r from-blue-500 to-purple-500" style={{ width: `${(cls.enrolled / cls.capacity) * 100}%` }} />
            </div>
          </motion.div>
        ))}
      </div>

      {showAdd && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="w-full max-w-lg bg-[#141929] rounded-2xl border border-white/10">
            <div className="flex items-center justify-between p-6 border-b border-white/5">
              <h2 className="text-xl font-bold text-white">Add Class</h2>
              <button onClick={() => setShowAdd(false)} className="text-slate-500 hover:text-white"><X className="w-5 h-5" /></button>
            </div>
            <form className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div><label className="block text-sm font-medium text-slate-300 mb-1.5">Class Name</label><select className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-blue-500 text-sm"><option>Form 1</option><option>Form 2</option><option>Form 3</option><option>Form 4</option><option>Grade 1</option><option>Grade 2</option><option>Grade 3</option><option>Grade 4</option><option>Grade 5</option><option>Grade 6</option><option>Grade 7</option><option>Grade 8</option></select></div>
                <div><label className="block text-sm font-medium text-slate-300 mb-1.5">Stream</label><input placeholder="A, B, C..." className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 text-sm" /></div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div><label className="block text-sm font-medium text-slate-300 mb-1.5">Class Teacher</label><input placeholder="Select teacher" className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 text-sm" /></div>
                <div><label className="block text-sm font-medium text-slate-300 mb-1.5">Capacity</label><input type="number" placeholder="40" className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 text-sm" /></div>
              </div>
              <div className="flex justify-end gap-3 pt-4">
                <button type="button" onClick={() => setShowAdd(false)} className="px-6 py-2.5 rounded-xl bg-white/5 text-slate-300 hover:bg-white/10 text-sm font-medium">Cancel</button>
                <button type="submit" className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium">Add Class</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
