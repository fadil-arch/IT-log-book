"use client";

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '../src/store/useAuthStore';
import { BookOpen, LogOut, User, LayoutDashboard, FileSpreadsheet, Settings } from 'lucide-react';
import Link from 'next/link';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { user, isAuthenticated, clearAuth } = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    // Structural Guard Rail
    if (!isAuthenticated) {
      router.replace('/login');
    }
  }, [isAuthenticated, router]);

  if (!isAuthenticated || !user) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-500" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex">
      {/* Side Navigation Hub */}
      <aside className="w-64 border-r border-slate-900 bg-slate-900/20 p-4 flex flex-col justify-between hidden md:flex">
        <div className="space-y-6">
          <div className="flex items-center gap-2.5 px-2 py-1">
            <div className="h-8 w-8 rounded-lg bg-indigo-600 flex items-center justify-center">
              <BookOpen className="h-4 w-4 text-white" />
            </div>
            <span className="font-bold text-sm tracking-wide">SIWES Workspace</span>
          </div>

          <nav className="space-y-1">
            <Link href="/dashboard" className="flex items-center gap-3 px-3 py-2 rounded-lg bg-indigo-600/10 text-indigo-400 text-sm font-medium">
              <LayoutDashboard className="h-4 w-4" /> Dashboard
            </Link>
            <Link href="/dashboard/logs" className="flex items-center gap-3 px-3 py-2 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-900/50 text-sm font-medium transition-colors">
              <FileSpreadsheet className="h-4 w-4" /> Operational Logs
            </Link>
            <Link href="/dashboard/settings" className="flex items-center gap-3 px-3 py-2 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-900/50 text-sm font-medium transition-colors">
              <Settings className="h-4 w-4" /> Configuration
            </Link>
          </nav>
        </div>

        {/* User Workspace Profile Footer Segment */}
        <div className="border-t border-slate-900 pt-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="h-9 w-9 rounded-full bg-slate-800 flex items-center justify-center text-slate-300 font-bold border border-slate-700/60">
              {user.name.charAt(0).toUpperCase()}
            </div>
            <div className="truncate max-w-[120px]">
              <p className="text-xs font-semibold text-slate-200 truncate">{user.name}</p>
              <p className="text-[10px] text-indigo-400 font-medium uppercase tracking-wider">{user.role.name.replace('_', ' ')}</p>
            </div>
          </div>
          <button 
            onClick={() => { clearAuth(); router.push('/login'); }}
            className="p-1.5 text-slate-500 hover:text-rose-400 rounded-lg hover:bg-rose-500/5 transition-all"
            title="Terminate Session"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </aside>

      {/* Main Panel Content Stream */}
      <div className="flex-1 flex flex-col overflow-y-auto">
        <header className="h-14 border-b border-slate-900 flex items-center justify-between px-6 md:px-8 bg-slate-950/40 backdrop-blur-sm">
          <h2 className="text-sm font-semibold text-slate-300 capitalize">
            Operational Workspace / {user.role.name.replace('_', ' ')} Portal
          </h2>
          <div className="h-6 w-6 rounded-full bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center">
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 block" />
          </div>
        </header>
        <main className="p-6 md:p-8 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}