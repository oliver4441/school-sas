'use client';

import { motion } from 'framer-motion';
import {
  GraduationCap, Users, BookOpen, CreditCard, BarChart3, Bell,
  Shield, Smartphone, FileText, TrendingUp, CheckCircle, ArrowRight, Star
} from 'lucide-react';
import Link from 'next/link';

const features = [
  { icon: Users, title: 'Student Management', desc: 'Admission, profiles, transfers, graduation — complete student lifecycle.', color: 'text-blue-400', bg: 'bg-blue-400/10' },
  { icon: BookOpen, title: 'Academic Records', desc: 'Subjects, classes, timetables, and curriculum tracking.', color: 'text-purple-400', bg: 'bg-purple-400/10' },
  { icon: FileText, title: 'Exam & Results', desc: 'Create exams, enter marks, generate report cards automatically.', color: 'text-orange-400', bg: 'bg-orange-400/10' },
  { icon: CreditCard, title: 'Fee Management', desc: 'Track fee balances, M-Pesa payments, receipts, and arrears.', color: 'text-green-400', bg: 'bg-green-400/10' },
  { icon: BarChart3, title: 'Analytics & Reports', desc: 'Enrollment trends, financial reports, performance analytics.', color: 'text-cyan-400', bg: 'bg-cyan-400/10' },
  { icon: Bell, title: 'Communication', desc: 'SMS, WhatsApp, and email notifications to parents and staff.', color: 'text-yellow-400', bg: 'bg-yellow-400/10' },
  { icon: Smartphone, title: 'Mobile First', desc: 'Works perfectly on phones — for parents, teachers, and admins.', color: 'text-pink-400', bg: 'bg-pink-400/10' },
  { icon: Shield, title: 'Role-Based Access', desc: 'Admin, teacher, parent, student — each sees only what they need.', color: 'text-emerald-400', bg: 'bg-emerald-400/10' },
];

const stats = [
  { value: '10,000+', label: 'Schools in Kenya' },
  { value: '5M+', label: 'Students' },
  { value: '98%', label: 'Uptime' },
  { value: '24/7', label: 'Support' },
];

const testimonials = [
  { name: 'Mrs. Wanjiku', role: 'Principal, Kericho Primary', text: 'School SAS transformed how we manage our school. Fee tracking alone saved us hours every week.' },
  { name: 'Mr. Ochieng', role: 'Deputy, Kisumu Secondary', text: 'The exam results system is incredible. Report cards that used to take days now take minutes.' },
  { name: 'Mrs. Akinyi', role: 'Bursar, Mombasa Academy', text: 'M-Pesa integration means parents pay on time. Our collection rate improved by 40%.' },
];

const pricing = [
  { name: 'Free', price: 'KES 0', period: '/month', features: ['Up to 50 students', 'Basic student records', 'Manual fee tracking', 'Email support'], cta: 'Start Free', highlight: false },
  { name: 'Basic', price: 'KES 2,500', period: '/month', features: ['Up to 300 students', 'Exam management', 'M-Pesa payments', 'SMS notifications', 'Report cards'], cta: 'Get Started', highlight: true },
  { name: 'Pro', price: 'KES 5,000', period: '/month', features: ['Unlimited students', 'Full analytics', 'WhatsApp integration', 'Multi-branch', 'Priority support', 'API access'], cta: 'Get Started', highlight: false },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0a0f1a]">
      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0a0f1a]/80 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
              <GraduationCap className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-xl text-white">School SAS</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm text-slate-400 hover:text-white transition-colors">Features</a>
            <a href="#pricing" className="text-sm text-slate-400 hover:text-white transition-colors">Pricing</a>
            <a href="#testimonials" className="text-sm text-slate-400 hover:text-white transition-colors">Testimonials</a>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/login" className="text-sm text-slate-400 hover:text-white transition-colors px-4 py-2">Sign In</Link>
            <Link href="/signup" className="text-sm bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg font-medium transition-colors">Get Started</Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute top-[-200px] right-[-200px] w-[600px] h-[600px] bg-blue-600/10 blur-[150px] rounded-full pointer-events-none" />
        <div className="absolute bottom-[-200px] left-[-200px] w-[500px] h-[500px] bg-purple-600/10 blur-[120px] rounded-full pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-blue-500/10 border border-blue-500/20 rounded-full text-blue-400 text-sm mb-8">
                <Star className="w-4 h-4" /> Built for Kenyan Schools
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
                The Complete School
                <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent"> Management </span>
                Platform
              </h1>
              <p className="text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto mb-10">
                Manage students, teachers, fees, exams, and parent communication — all from one modern platform. Built for Kenyan schools, by Kenyan developers.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link href="/signup" className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-semibold text-lg transition-all hover:scale-105">
                  Start Free <ArrowRight className="w-5 h-5" />
                </Link>
                <Link href="#features" className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 text-white px-8 py-3 rounded-xl font-semibold text-lg transition-colors border border-white/10">
                  See Features
                </Link>
              </div>
            </motion.div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20 max-w-3xl mx-auto">
            {stats.map((stat, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + i * 0.1 }} className="text-center">
                <div className="text-2xl sm:text-3xl font-bold text-white">{stat.value}</div>
                <div className="text-sm text-slate-500 mt-1">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Everything Your School Needs</h2>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto">Replace spreadsheets, paper registers, and manual processes with one integrated platform.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}
                className="p-6 rounded-2xl bg-white/[0.03] border border-white/[0.06] hover:border-white/10 transition-colors group">
                <div className={`w-12 h-12 rounded-xl ${f.bg} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <f.icon className={`w-6 h-6 ${f.color}`} />
                </div>
                <h3 className="font-semibold text-white text-lg mb-2">{f.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 relative">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Get Started in 3 Steps</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: '01', title: 'Sign Up', desc: 'Create your school account in 2 minutes. No credit card required.' },
              { step: '02', title: 'Set Up', desc: 'Add your classes, subjects, teachers, and students. Import from Excel if you have data.' },
              { step: '03', title: 'Go Live', desc: 'Start managing fees, exams, and sending notifications to parents immediately.' },
            ].map((s, i) => (
              <div key={i} className="text-center">
                <div className="text-5xl font-bold text-blue-500/20 mb-4">{s.step}</div>
                <h3 className="text-xl font-semibold text-white mb-2">{s.title}</h3>
                <p className="text-slate-400">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Trusted by School Leaders</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <div key={i} className="p-6 rounded-2xl bg-white/[0.03] border border-white/[0.06]">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, j) => <Star key={j} className="w-4 h-4 text-yellow-400 fill-yellow-400" />)}
                </div>
                <p className="text-slate-300 mb-4 leading-relaxed">"{t.text}"</p>
                <div>
                  <div className="font-semibold text-white">{t.name}</div>
                  <div className="text-sm text-slate-500">{t.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 relative">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Simple, Transparent Pricing</h2>
            <p className="text-slate-400 text-lg">Start free. Scale as you grow.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {pricing.map((p, i) => (
              <div key={i} className={`p-8 rounded-2xl border ${p.highlight ? 'bg-blue-600/10 border-blue-500/30 ring-1 ring-blue-500/20' : 'bg-white/[0.03] border-white/[0.06]'}`}>
                {p.highlight && <div className="text-xs font-semibold text-blue-400 uppercase tracking-wider mb-4">Most Popular</div>}
                <h3 className="text-xl font-semibold text-white mb-2">{p.name}</h3>
                <div className="flex items-baseline gap-1 mb-6">
                  <span className="text-4xl font-bold text-white">{p.price}</span>
                  <span className="text-slate-500">{p.period}</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {p.features.map((f, j) => (
                    <li key={j} className="flex items-center gap-2 text-slate-300 text-sm">
                      <CheckCircle className="w-4 h-4 text-green-400 shrink-0" /> {f}
                    </li>
                  ))}
                </ul>
                <Link href="/signup" className={`block text-center py-3 rounded-xl font-semibold transition-colors ${p.highlight ? 'bg-blue-600 hover:bg-blue-700 text-white' : 'bg-white/5 hover:bg-white/10 text-white border border-white/10'}`}>
                  {p.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="p-12 rounded-3xl bg-gradient-to-br from-blue-600/20 to-purple-600/20 border border-blue-500/10">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Ready to Transform Your School?</h2>
            <p className="text-slate-400 text-lg mb-8 max-w-2xl mx-auto">Join hundreds of Kenyan schools already using School SAS to save time and improve results.</p>
            <Link href="/signup" className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all hover:scale-105">
              Start Free Today <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                <GraduationCap className="w-4 h-4 text-white" />
              </div>
              <span className="font-bold text-white">School SAS</span>
            </div>
            <div className="text-sm text-slate-500">
              &copy; {new Date().getFullYear()} Omix Systems. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
