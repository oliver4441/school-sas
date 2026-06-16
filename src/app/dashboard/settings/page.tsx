'use client';

import { useState } from 'react';
import { School, Save, Upload, Bell, Shield, CreditCard, Users } from 'lucide-react';

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState('school');

  const tabs = [
    { id: 'school', label: 'School Profile', icon: School },
    { id: 'users', label: 'User Management', icon: Users },
    { id: 'billing', label: 'Billing & Plan', icon: CreditCard },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'security', label: 'Security', icon: Shield },
  ];

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-white">Settings</h1>
        <p className="text-slate-400 text-sm mt-1">Manage your school configuration</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Tabs */}
        <div className="lg:w-56 shrink-0">
          <div className="space-y-1">
            {tabs.map(tab => (
              <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  activeTab === tab.id ? 'bg-blue-600/10 text-blue-400' : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}>
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 max-w-2xl">
          {activeTab === 'school' && (
            <div className="space-y-6">
              <h2 className="text-lg font-semibold text-white">School Profile</h2>
              <div className="space-y-4">
                <div><label className="block text-sm font-medium text-slate-300 mb-1.5">School Name</label><input defaultValue="Kericho High School" className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-blue-500 text-sm" /></div>
                <div className="grid grid-cols-2 gap-4">
                  <div><label className="block text-sm font-medium text-slate-300 mb-1.5">Email</label><input defaultValue="info@kerichohigh.ac.ke" className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-blue-500 text-sm" /></div>
                  <div><label className="block text-sm font-medium text-slate-300 mb-1.5">Phone</label><input defaultValue="0712345678" className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-blue-500 text-sm" /></div>
                </div>
                <div><label className="block text-sm font-medium text-slate-300 mb-1.5">Address</label><input defaultValue="Kericho, Kenya" className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-blue-500 text-sm" /></div>
                <div className="grid grid-cols-2 gap-4">
                  <div><label className="block text-sm font-medium text-slate-300 mb-1.5">County</label><select className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-blue-500 text-sm"><option>Kericho</option><option>Nairobi</option><option>Kisumu</option><option>Nakuru</option><option>Mombasa</option></select></div>
                  <div><label className="block text-sm font-medium text-slate-300 mb-1.5">School Type</label><select className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-blue-500 text-sm"><option>SECONDARY</option><option>PRIMARY</option><option>MIXED</option></select></div>
                </div>
                <div><label className="block text-sm font-medium text-slate-300 mb-1.5">School Logo</label><div className="flex items-center gap-4"><div className="w-16 h-16 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center"><Upload className="w-6 h-6 text-slate-500" /></div><button className="px-4 py-2 rounded-lg bg-white/5 text-slate-300 text-sm hover:bg-white/10 transition-colors">Upload Logo</button></div></div>
                <button className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-xl text-sm font-medium"><Save className="w-4 h-4" /> Save Changes</button>
              </div>
            </div>
          )}

          {activeTab === 'billing' && (
            <div className="space-y-6">
              <h2 className="text-lg font-semibold text-white">Billing & Plan</h2>
              <div className="p-5 rounded-2xl bg-blue-600/10 border border-blue-500/20">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-lg font-bold text-white">Basic Plan</span>
                  <span className="px-3 py-1 rounded-full bg-blue-500/20 text-blue-400 text-xs font-medium">Active</span>
                </div>
                <p className="text-slate-400 text-sm mb-4">KES 2,500/month — Up to 300 students</p>
                <button className="px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition-colors">Upgrade Plan</button>
              </div>
              <div>
                <h3 className="text-sm font-medium text-slate-300 mb-3">Payment History</h3>
                <div className="space-y-2">
                  {[{ date: 'Jun 1, 2026', amount: 'KES 2,500', status: 'Paid' }, { date: 'May 1, 2026', amount: 'KES 2,500', status: 'Paid' }, { date: 'Apr 1, 2026', amount: 'KES 2,500', status: 'Paid' }].map((inv, i) => (
                    <div key={i} className="flex items-center justify-between px-4 py-3 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                      <div><div className="text-sm text-white">{inv.date}</div><div className="text-xs text-slate-500">Monthly subscription</div></div>
                      <div className="text-right"><div className="text-sm font-medium text-white">{inv.amount}</div><div className="text-xs text-green-400">{inv.status}</div></div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'users' && (
            <div className="space-y-6">
              <h2 className="text-lg font-semibold text-white">User Management</h2>
              <p className="text-slate-400 text-sm">Manage admin accounts and permissions.</p>
              <div className="space-y-2">
                {[{ name: 'Gideon Kipkirui', email: 'admin@school.ac.ke', role: 'ADMIN' }].map((u, i) => (
                  <div key={i} className="flex items-center justify-between px-4 py-3 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400 text-sm font-bold">{u.name[0]}</div>
                      <div><div className="text-sm font-medium text-white">{u.name}</div><div className="text-xs text-slate-500">{u.email}</div></div>
                    </div>
                    <span className="px-2 py-0.5 rounded-full text-xs bg-blue-500/10 text-blue-400">{u.role}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'notifications' && (
            <div className="space-y-6">
              <h2 className="text-lg font-semibold text-white">Notification Settings</h2>
              <div className="space-y-4">
                {[{ label: 'SMS Notifications', desc: 'Send SMS for fee reminders and notices', enabled: true }, { label: 'WhatsApp Integration', desc: 'Send notices via WhatsApp', enabled: true }, { label: 'Email Notifications', desc: 'Email reports and notices', enabled: false }, { label: 'Payment Reminders', desc: 'Auto-remind parents about pending fees', enabled: true }].map((setting, i) => (
                  <div key={i} className="flex items-center justify-between px-4 py-3 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                    <div><div className="text-sm font-medium text-white">{setting.label}</div><div className="text-xs text-slate-500">{setting.desc}</div></div>
                    <div className={`w-10 h-6 rounded-full relative cursor-pointer transition-colors ${setting.enabled ? 'bg-blue-600' : 'bg-white/10'}`}>
                      <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-transform ${setting.enabled ? 'left-5' : 'left-1'}`} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'security' && (
            <div className="space-y-6">
              <h2 className="text-lg font-semibold text-white">Security</h2>
              <div className="space-y-4">
                <div><label className="block text-sm font-medium text-slate-300 mb-1.5">Current Password</label><input type="password" placeholder="Enter current password" className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 text-sm" /></div>
                <div><label className="block text-sm font-medium text-slate-300 mb-1.5">New Password</label><input type="password" placeholder="Enter new password" className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 text-sm" /></div>
                <div><label className="block text-sm font-medium text-slate-300 mb-1.5">Confirm New Password</label><input type="password" placeholder="Confirm new password" className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 text-sm" /></div>
                <button className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-xl text-sm font-medium"><Shield className="w-4 h-4" /> Update Password</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
