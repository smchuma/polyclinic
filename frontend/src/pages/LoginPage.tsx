import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Lock, Mail, ChevronRight, Activity, Users, TrendingUp, Shield } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

const features = [
  { icon: TrendingUp, title: 'Real-time Analytics',     desc: 'Track revenue, expenses, and KPIs live' },
  { icon: Users,      title: 'Patient Intelligence',    desc: 'Volume trends and demographic insights' },
  { icon: Activity,   title: 'Clinical Insights',       desc: 'Top diagnoses and service utilization' },
  { icon: Shield,     title: 'Compliance Reports',      desc: 'Automated regulatory documentation' },
];

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(email, password);
      navigate('/dashboard');
    } catch (err: any) {
      setError(err?.response?.data?.error || 'Invalid email or password. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const fillDemo = (email: string, pw: string) => { setEmail(email); setPassword(pw); setError(''); };

  return (
    <div className="min-h-screen flex">
      {/* LEFT PANEL */}
      <div className="hidden lg:flex lg:w-[58%] relative overflow-hidden flex-col justify-between p-12"
        style={{ background: 'linear-gradient(135deg, #1e3a8a 0%, #312e81 45%, #4c1d95 100%)' }}>

        {/* Decorative blobs */}
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-10 translate-x-32 -translate-y-32"
          style={{ background: 'radial-gradient(circle, #818cf8, transparent)' }} />
        <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full opacity-10 -translate-x-20 translate-y-20"
          style={{ background: 'radial-gradient(circle, #a5b4fc, transparent)' }} />
        <div className="absolute top-1/2 left-1/2 w-64 h-64 rounded-full opacity-5 -translate-x-1/2 -translate-y-1/2"
          style={{ background: 'radial-gradient(circle, #c4b5fd, transparent)' }} />

        {/* Grid pattern overlay */}
        <div className="absolute inset-0 opacity-5"
          style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,.1) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.1) 1px,transparent 1px)', backgroundSize: '40px 40px' }} />

        {/* Logo */}
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-16">
            <div className="w-12 h-12 rounded-2xl flex items-center justify-center" style={{ background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(10px)' }}>
              <svg viewBox="0 0 24 24" className="w-7 h-7 fill-white">
                <rect x="9" y="2" width="6" height="20" rx="2"/>
                <rect x="2" y="9" width="20" height="6" rx="2"/>
              </svg>
            </div>
            <div>
              <div className="text-white font-black text-2xl tracking-tight">PolyCare</div>
              <div className="text-indigo-300 text-xs font-medium tracking-widest uppercase">Analytics</div>
            </div>
          </div>

          <h1 className="text-4xl font-black text-white leading-tight mb-4">
            Clinical Intelligence<br />
            <span style={{ background: 'linear-gradient(135deg,#a5b4fc,#c4b5fd)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              Platform
            </span>
          </h1>
          <p className="text-indigo-200 text-base leading-relaxed max-w-md">
            Upload your clinic data and unlock powerful dashboards, automated reports, and actionable insights — no analysis experience needed.
          </p>
        </div>

        {/* Features */}
        <div className="relative z-10 grid grid-cols-2 gap-4 my-10">
          {features.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="flex gap-3 p-4 rounded-2xl" style={{ background: 'rgba(255,255,255,0.07)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.12)' }}>
              <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: 'rgba(165,180,252,0.2)' }}>
                <Icon className="w-4.5 h-4.5 w-[18px] h-[18px] text-indigo-300" />
              </div>
              <div>
                <p className="text-white text-sm font-semibold leading-tight">{title}</p>
                <p className="text-indigo-300 text-xs mt-0.5 leading-snug">{desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Stats strip */}
        <div className="relative z-10 flex items-center gap-8 pt-6 border-t border-white/10">
          {[['3,847+', 'Patients Tracked'], ['8', 'Report Types'], ['99.9%', 'Uptime']].map(([val, label]) => (
            <div key={label}>
              <div className="text-white text-xl font-black">{val}</div>
              <div className="text-indigo-300 text-xs mt-0.5">{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* RIGHT PANEL — FORM */}
      <div className="flex-1 flex items-center justify-center bg-white px-8 py-12">
        <div className="w-full max-w-md animate-slide-in-right">

          {/* Mobile logo */}
          <div className="flex items-center gap-2 mb-8 lg:hidden">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg,#4f46e5,#7c3aed)' }}>
              <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white"><rect x="9" y="2" width="6" height="20" rx="2"/><rect x="2" y="9" width="20" height="6" rx="2"/></svg>
            </div>
            <span className="text-slate-900 font-black text-xl">PolyCare</span>
          </div>

          <div className="mb-8">
            <h2 className="text-3xl font-black text-slate-900">Welcome back</h2>
            <p className="text-slate-500 mt-2">Sign in to access your analytics dashboard</p>
          </div>

          {/* Demo credentials banner */}
          <div className="mb-6 p-4 rounded-2xl border border-indigo-100 bg-indigo-50">
            <p className="text-indigo-700 text-xs font-semibold mb-2 uppercase tracking-wide">Demo Access</p>
            <div className="space-y-1.5">
              {[
                ['Admin', 'admin@polycare.com', 'admin123'],
                ['Analyst', 'demo@polycare.com', 'demo123'],
              ].map(([role, em, pw]) => (
                <button
                  key={role}
                  onClick={() => fillDemo(em, pw)}
                  className="w-full flex items-center justify-between px-3 py-2 rounded-xl bg-white border border-indigo-100 hover:border-indigo-300 hover:bg-indigo-50 transition-colors group"
                >
                  <div className="text-left">
                    <span className="text-indigo-700 text-xs font-medium">{role}: </span>
                    <span className="text-slate-600 text-xs">{em}</span>
                  </div>
                  <ChevronRight className="w-3.5 h-3.5 text-indigo-400 group-hover:translate-x-0.5 transition-transform" />
                </button>
              ))}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">Email address</label>
              <div className="relative">
                <Mail className="w-4.5 h-4.5 w-[18px] h-[18px] text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="you@clinic.com"
                  required
                  className="input-field pl-10"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">Password</label>
              <div className="relative">
                <Lock className="w-4.5 h-4.5 w-[18px] h-[18px] text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type={showPw ? 'text' : 'password'}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  required
                  className="input-field pl-10 pr-11"
                />
                <button
                  type="button"
                  onClick={() => setShowPw(v => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors p-1"
                >
                  {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Error */}
            {error && (
              <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-600 text-sm flex items-start gap-2">
                <div className="w-4 h-4 mt-0.5 rounded-full bg-red-500 text-white flex-shrink-0 flex items-center justify-center text-xs font-bold">!</div>
                {error}
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full py-3.5 text-base mt-2"
            >
              {loading ? (
                <>
                  <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" className="opacity-25" />
                    <path fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" className="opacity-75" />
                  </svg>
                  Signing in...
                </>
              ) : (
                <>Sign in to Dashboard <ChevronRight className="w-4 h-4" /></>
              )}
            </button>
          </form>

          <p className="text-center text-slate-400 text-xs mt-8">
            By signing in you agree to our{' '}
            <span className="text-indigo-600 cursor-pointer hover:underline">Terms of Service</span>
            {' '}and{' '}
            <span className="text-indigo-600 cursor-pointer hover:underline">Privacy Policy</span>
          </p>
        </div>
      </div>
    </div>
  );
}
