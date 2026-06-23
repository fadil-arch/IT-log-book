"use client";

import React from 'react';
import { useQuery } from '@tanstack/react-query';
import apiClient from '../../src/services/apiClient';
import { Users, Building2, FileCheck2, Activity, Loader2 } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

export default function AdminAnalyticsDashboard() {
  const { data: analytics, isLoading } = useQuery({
    queryKey: ['admin-analytics'],
    queryFn: async () => {
      const response = await apiClient.get('/admin/analytics');
      return response.data.data;
    }
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="h-8 w-8 animate-spin text-indigo-500" />
      </div>
    );
  }

  const kpiCards = [
    { title: 'Enrolled Interns', value: analytics?.kpis?.total_students || 0, icon: Users, color: 'text-blue-400' },
    { title: 'Active Deployments', value: analytics?.kpis?.active_placements || 0, icon: Activity, color: 'text-emerald-400' },
    { title: 'Partner Entities', value: analytics?.kpis?.partner_companies || 0, icon: Building2, color: 'text-violet-400' },
    { title: 'Unverified Entries', value: analytics?.kpis?.pending_logs_review || 0, icon: FileCheck2, color: 'text-amber-400' },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-white tracking-tight">System Administration Control</h1>
        <p className="text-xs text-slate-400 mt-1">Real-time performance metrics and monitoring across the platform.</p>
      </div>

      {/* KPI Stats Aggregation Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpiCards.map((card, idx) => {
          const IconComponent = card.icon;
          return (
            <div key={idx} className="p-5 border border-slate-900 rounded-xl bg-slate-900/20 backdrop-blur-sm flex items-center justify-between">
              <div>
                <span className="text-[11px] uppercase font-bold tracking-wider text-slate-500">{card.title}</span>
                <p className="text-2xl font-bold text-white mt-1">{card.value}</p>
              </div>
              <div className={`h-10 w-10 rounded-lg bg-slate-950 border border-slate-800/60 flex items-center justify-center ${card.color}`}>
                <IconComponent className="h-5 w-5" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Recharts Analytics Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Weekly Log Submissions Area Chart */}
        <div className="p-5 border border-slate-900 rounded-xl bg-slate-900/10 space-y-4">
          <div>
            <h3 className="text-sm font-semibold text-slate-300">System Activity Velocity</h3>
            <p className="text-[11px] text-slate-500">Total daily logs submitted institution-wide per week</p>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={analytics?.log_trends} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="logColor" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis dataKey="week" stroke="#64748b" fontSize={11} tickLine={false} />
                <YAxis stroke="#64748b" fontSize={11} tickLine={false} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', color: '#f8fafc' }} />
                <Area type="monotone" dataKey="count" stroke="#6366f1" strokeWidth={2} fillOpacity={1} fill="url(#logColor)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Corporate Sector Allocation Bar Chart */}
        <div className="p-5 border border-slate-900 rounded-xl bg-slate-900/10 space-y-4">
          <div>
            <h3 className="text-sm font-semibold text-slate-300">Placement Industrial Densities</h3>
            <p className="text-[11px] text-slate-500">Distribution of active interns mapped against market sectors</p>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={analytics?.sector_distribution} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis dataKey="sector" stroke="#64748b" fontSize={11} tickLine={false} />
                <YAxis stroke="#64748b" fontSize={11} tickLine={false} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', color: '#f8fafc' }} />
                <Bar dataKey="placement_count" fill="#10b981" radius={[4, 4, 0, 0]} barSize={32} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>
    </div>
  );
}