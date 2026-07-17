import React, { useState } from 'react';
import { User, Building2, Bell, Shield, Save } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import Header from '../components/Layout/Header';

export default function SettingsPage() {
  const { user } = useAuth();
  const [saved, setSaved] = useState(false);
  const [clinic, setClinic] = useState(user?.clinic || '');

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const Section = ({ title, icon: Icon, children }: { title: string; icon: React.ElementType; children: React.ReactNode }) => (
    <div className="card p-6">
      <div className="flex items-center gap-2 mb-5 pb-4 border-b border-slate-100">
        <Icon className="w-4.5 h-4.5 w-[18px] h-[18px] text-indigo-500" />
        <h3 className="font-bold text-slate-900">{title}</h3>
      </div>
      {children}
    </div>
  );

  return (
    <div>
      <Header title="Settings" subtitle="Manage your account and platform preferences" />

      <div className="p-8 max-w-3xl space-y-6">

        <Section title="Profile" icon={User}>
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-white text-xl font-black"
              style={{ background: 'linear-gradient(135deg,#4f46e5,#7c3aed)' }}>
              {user?.avatar}
            </div>
            <div>
              <p className="font-bold text-slate-900">{user?.name}</p>
              <p className="text-slate-500 text-sm">{user?.email}</p>
              <span className="badge bg-indigo-100 text-indigo-700 mt-1">{user?.role}</span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-wide">Full Name</label>
              <input defaultValue={user?.name} className="input-field" readOnly />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-wide">Email</label>
              <input defaultValue={user?.email} className="input-field" readOnly />
            </div>
          </div>
        </Section>

        <Section title="Clinic Information" icon={Building2}>
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-wide">Clinic Name</label>
              <input value={clinic} onChange={e => setClinic(e.target.value)} className="input-field" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-wide">Report Currency</label>
                <select className="input-field">
                  <option>USD ($)</option>
                  <option>GHS (₵)</option>
                  <option>GBP (£)</option>
                  <option>EUR (€)</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-wide">Date Format</label>
                <select className="input-field">
                  <option>MM/DD/YYYY</option>
                  <option>DD/MM/YYYY</option>
                  <option>YYYY-MM-DD</option>
                </select>
              </div>
            </div>
          </div>
        </Section>

        <Section title="Notifications" icon={Bell}>
          <div className="space-y-4">
            {[
              ['Upload complete alerts', 'Notify when data processing finishes', true],
              ['Report generation alerts', 'Notify when reports are ready', true],
              ['Weekly summary digest', 'Receive weekly analytics summary by email', false],
            ].map(([label, desc, defaultOn]) => (
              <div key={label as string} className="flex items-center justify-between py-2">
                <div>
                  <p className="text-sm font-medium text-slate-800">{label}</p>
                  <p className="text-xs text-slate-500">{desc}</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" defaultChecked={defaultOn as boolean} className="sr-only peer" />
                  <div className="w-10 h-5 rounded-full bg-slate-200 peer-checked:bg-indigo-600 transition-colors after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:w-4 after:h-4 after:transition-all peer-checked:after:translate-x-5" />
                </label>
              </div>
            ))}
          </div>
        </Section>

        <Section title="Security" icon={Shield}>
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
            <p className="text-slate-600 text-sm">Your account is secured with JWT authentication. Sessions expire after 24 hours.</p>
            <button className="btn-secondary mt-3 text-sm">Change Password</button>
          </div>
        </Section>

        {/* Save button */}
        <div className="flex items-center gap-3">
          <button onClick={handleSave} className="btn-primary gap-2">
            <Save className="w-4 h-4" />
            Save Changes
          </button>
          {saved && (
            <span className="text-emerald-600 text-sm font-medium flex items-center gap-1.5">
              <span className="w-4 h-4 rounded-full bg-emerald-100 flex items-center justify-center text-xs">✓</span>
              Saved successfully
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
