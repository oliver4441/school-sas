'use client';

import { useState } from 'react';
import { Bell, Plus, X, Send, Users, UserCheck } from 'lucide-react';

interface Notice {
  id: string;
  title: string;
  body: string;
  audience: string;
  priority: string;
  sentVia: string[];
  date: string;
}

const mockNotices: Notice[] = [
  { id: '1', title: 'PTA Meeting — Term 1 2026', body: 'All parents are invited to the PTA meeting on Saturday, 5th July 2026 at 10:00 AM in the school hall.', audience: 'PARENTS', priority: 'HIGH', sentVia: ['SMS', 'WHATSAPP'], date: '2026-06-15' },
  { id: '2', title: 'Mid-Term Exams Timetable', body: 'Mid-term examinations will begin on 23rd June 2026. All students must be in full uniform.', audience: 'ALL', priority: 'NORMAL', sentVia: ['PORTAL', 'SMS'], date: '2026-06-10' },
  { id: '3', title: 'Fee Payment Reminder', body: 'This is a reminder that Term 1 fees should be paid in full by 30th June 2026.', audience: 'PARENTS', priority: 'URGENT', sentVia: ['SMS', 'WHATSAPP', 'EMAIL'], date: '2026-06-08' },
];

export default function NoticesPage() {
  const [notices, setNotices] = useState(mockNotices);
  const [showAdd, setShowAdd] = useState(false);

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div><h1 className="text-2xl font-bold text-white">Notices & Communication</h1><p className="text-slate-400 text-sm mt-1">{notices.length} notices sent</p></div>
        <button onClick={() => setShowAdd(true)} className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium"><Plus className="w-4 h-4" /> Send Notice</button>
      </div>

      <div className="space-y-4">
        {notices.map(notice => (
          <div key={notice.id} className="p-5 rounded-2xl bg-white/[0.03] border border-white/[0.06]">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${notice.priority === 'URGENT' ? 'bg-red-500/10' : notice.priority === 'HIGH' ? 'bg-orange-500/10' : 'bg-blue-500/10'}`}>
                  <Bell className={`w-5 h-5 ${notice.priority === 'URGENT' ? 'text-red-400' : notice.priority === 'HIGH' ? 'text-orange-400' : 'text-blue-400'}`} />
                </div>
                <div>
                  <h3 className="font-semibold text-white">{notice.title}</h3>
                  <div className="flex items-center gap-3 mt-1 text-xs text-slate-500">
                    <span className="flex items-center gap-1"><Users className="w-3 h-3" />{notice.audience}</span>
                    <span>{notice.date}</span>
                  </div>
                </div>
              </div>
              <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${notice.priority === 'URGENT' ? 'bg-red-500/10 text-red-400' : notice.priority === 'HIGH' ? 'bg-orange-500/10 text-orange-400' : 'bg-slate-500/10 text-slate-400'}`}>
                {notice.priority}
              </span>
            </div>
            <p className="text-sm text-slate-400 mb-3">{notice.body}</p>
            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-500">Sent via:</span>
              {notice.sentVia.map(via => (
                <span key={via} className="px-2 py-0.5 rounded-full text-xs bg-white/5 text-slate-400">{via}</span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {showAdd && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="w-full max-w-xl bg-[#141929] rounded-2xl border border-white/10 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-white/5">
              <h2 className="text-xl font-bold text-white">Send Notice</h2>
              <button onClick={() => setShowAdd(false)} className="text-slate-500 hover:text-white"><X className="w-5 h-5" /></button>
            </div>
            <form className="p-6 space-y-4">
              <div><label className="block text-sm font-medium text-slate-300 mb-1.5">Title</label><input placeholder="Notice title" className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 text-sm" /></div>
              <div><label className="block text-sm font-medium text-slate-300 mb-1.5">Message</label><textarea rows={4} placeholder="Type your message..." className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 text-sm resize-none" /></div>
              <div className="grid grid-cols-2 gap-4">
                <div><label className="block text-sm font-medium text-slate-300 mb-1.5">Audience</label><select className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-blue-500 text-sm"><option>ALL</option><option>PARENTS</option><option>TEACHERS</option><option>STUDENTS</option></select></div>
                <div><label className="block text-sm font-medium text-slate-300 mb-1.5">Priority</label><select className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-blue-500 text-sm"><option>NORMAL</option><option>HIGH</option><option>URGENT</option></select></div>
              </div>
              <div><label className="block text-sm font-medium text-slate-300 mb-1.5">Send Via</label><div className="flex gap-3">
                {['SMS', 'WHATSAPP', 'EMAIL', 'PORTAL'].map(via => (
                  <label key={via} className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/5 border border-white/10 cursor-pointer hover:border-blue-500/30 transition-colors">
                    <input type="checkbox" className="rounded" />
                    <span className="text-sm text-slate-300">{via}</span>
                  </label>
                ))}
              </div></div>
              <div className="flex justify-end gap-3 pt-4">
                <button type="button" onClick={() => setShowAdd(false)} className="px-6 py-2.5 rounded-xl bg-white/5 text-slate-300 hover:bg-white/10 text-sm font-medium">Cancel</button>
                <button type="submit" className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium inline-flex items-center gap-2"><Send className="w-4 h-4" /> Send Notice</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
