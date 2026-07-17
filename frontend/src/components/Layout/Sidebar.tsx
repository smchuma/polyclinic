import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import {
  LayoutDashboard, Upload, FileText, Settings,
  Activity, ChevronRight, LogOut
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useData } from '../../contexts/DataContext';

const navItems = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/upload', icon: Upload, label: 'Upload Data' },
  { to: '/reports', icon: FileText, label: 'Reports' },
  { to: '/settings', icon: Settings, label: 'Settings' },
];

export default function Sidebar() {
  const { user, logout } = useAuth();
  const { uploadStatus } = useData();
  const location = useLocation();

  return (
    <aside className="fixed left-0 top-0 h-full w-64 flex flex-col z-30" style={{ background: '#0f172a' }}>
      {/* Logo */}
      <div className="flex items-center gap-3 px-6 py-5 border-b border-white/10">
        <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{ background: 'linear-gradient(135deg,#4f46e5,#7c3aed)' }}>
          <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white">
            <rect x="9" y="2" width="6" height="20" rx="2"/>
            <rect x="2" y="9" width="20" height="6" rx="2"/>
          </svg>
        </div>
        <div>
          <div className="text-white font-bold text-base leading-none">PolyCare</div>
          <div className="text-slate-400 text-xs mt-0.5">Analytics Platform</div>
        </div>
      </div>

      {/* Data status indicator */}
      {uploadStatus.hasData && (
        <div className="mx-4 mt-4 px-3 py-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-emerald-400 text-xs font-medium">Live Data Active</span>
          </div>
          <p className="text-slate-400 text-xs mt-0.5 truncate">{uploadStatus.filename}</p>
        </div>
      )}

      {/* Navigation */}
      <nav className="flex-1 px-4 py-4 space-y-1 overflow-y-auto">
        <p className="text-slate-500 text-xs font-semibold uppercase tracking-widest px-3 mb-3">Navigation</p>
        {navItems.map(({ to, icon: Icon, label }) => {
          const active = location.pathname === to;
          return (
            <NavLink
              key={to}
              to={to}
              className={`group flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                active
                  ? 'text-white'
                  : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
              style={active ? { background: 'linear-gradient(135deg,#4f46e5,#7c3aed)' } : {}}
            >
              <div className="flex items-center gap-3">
                <Icon className={`w-4.5 h-4.5 w-[18px] h-[18px] transition-colors ${active ? 'text-white' : 'text-slate-500 group-hover:text-slate-300'}`} />
                {label}
              </div>
              {active && <ChevronRight className="w-3.5 h-3.5 text-white/60" />}
              {label === 'Upload Data' && !uploadStatus.hasData && (
                <span className="w-2 h-2 rounded-full bg-amber-400" title="No data uploaded" />
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* Activity indicator */}
      <div className="mx-4 mb-4 px-3 py-3 rounded-xl bg-white/5 border border-white/10">
        <div className="flex items-center gap-2 mb-2">
          <Activity className="w-3.5 h-3.5 text-indigo-400" />
          <span className="text-slate-400 text-xs font-medium">System Status</span>
        </div>
        <div className="space-y-1.5">
          {['Data Engine', 'Report Gen', 'API Server'].map((item, i) => (
            <div key={item} className="flex items-center justify-between">
              <span className="text-slate-500 text-xs">{item}</span>
              <div className="flex items-center gap-1">
                <div className={`w-1.5 h-1.5 rounded-full ${i < 2 ? 'bg-emerald-400' : 'bg-emerald-400'}`} />
                <span className="text-emerald-400 text-xs">Online</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* User */}
      <div className="px-4 pb-5 border-t border-white/10 pt-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center text-white text-sm font-bold flex-shrink-0"
            style={{ background: 'linear-gradient(135deg,#4f46e5,#7c3aed)' }}>
            {user?.avatar}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-white text-sm font-medium truncate">{user?.name}</p>
            <p className="text-slate-400 text-xs truncate">{user?.role}</p>
          </div>
          <button
            onClick={logout}
            title="Sign out"
            className="p-1.5 text-slate-500 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-colors"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </aside>
  );
}
