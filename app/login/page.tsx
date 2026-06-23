"use client";

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
// removed dependency on '@hookform/resolvers/zod' and use an inline resolver below
import { loginSchema } from '../src/types/auth';
import axios from 'axios';

// Minimal local replacement for the missing useAuthStore module.
// This exposes the same selector-based API used by the page:
//   const setAuth = useAuthStore((s) => s.setAuth);
type AuthUser = Record<string, any> | null;
const useAuthStore = (selector: (state: { setAuth: (user: AuthUser, token: string | null) => void }) => any) => {
  const setAuth = (user: AuthUser, token: string | null) => {
    try {
      if (token !== null && token !== undefined) {
        localStorage.setItem('siwes_auth_token', token);
      }
      if (user !== null && user !== undefined) {
        localStorage.setItem('siwes_auth_user', JSON.stringify(user));
      }
    } catch (e) {
      // ignore storage errors in environments without localStorage
    }
  };

  return selector({ setAuth });
};
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { BookOpen, Lock, Mail, Loader2, AlertCircle } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const setAuth = useAuthStore((state) => state.setAuth);
  const [apiError, setApiError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: async (values) => {
      const result = loginSchema.safeParse(values);
      if (result.success) {
        return { values: result.data, errors: {} };
      }
      const fieldErrors: Record<string, { type: string; message?: string }> = {};
      for (const issue of result.error.issues) {
        const path = issue.path.join('.');
        fieldErrors[path] = { type: issue.code, message: issue.message };
      }
      return { values: {}, errors: fieldErrors };
    },
  });

  const onSubmit = async (data: any) => {
    setLoading(true);
    setApiError(null);
    try {
      const response = await axios.post('/login', data);
      const { user, token } = response.data.data;
      
      localStorage.setItem('siwes_auth_token', token);
      setAuth(user, token);
      
      router.push('/dashboard');
    } catch (error: any) {
      setApiError(error.response?.data?.message || 'Authentication connection failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#030712] text-slate-100 flex items-center justify-center p-4 relative overflow-hidden font-sans">
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-indigo-600/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="w-full max-w-md bg-slate-900/40 border border-slate-800/80 backdrop-blur-xl rounded-2xl p-8 shadow-2xl relative z-10">
        <div className="flex flex-col items-center text-center mb-8">
          <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-500 flex items-center justify-center mb-3 shadow-lg shadow-indigo-500/10">
            <BookOpen className="h-5 w-5 text-white" />
          </div>
          <h2 className="text-xl font-bold tracking-tight text-white">Welcome Back</h2>
          <p className="text-xs text-slate-400 mt-1">Access your digital logbook workspace</p>
        </div>

        {apiError && (
          <div className="mb-5 p-3.5 rounded-xl bg-rose-500/5 border border-rose-500/20 text-rose-400 text-xs flex items-center gap-2.5">
            <AlertCircle className="h-4 w-4 shrink-0" /> {apiError}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-600" />
              <input 
                type="email" 
                {...register('email')}
                placeholder="name@institution.edu.ng"
                className="w-full rounded-xl bg-slate-950 border border-slate-800/80 pl-10 pr-4 py-3 text-sm text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-indigo-500/80 transition-colors"
              />
            </div>
            {errors.email && <p className="text-xs text-rose-400 mt-1">{errors.email.message as string}</p>}
          </div>

          <div>
            <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">Security Password</label>
            <div className="relative">
              <Lock className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-600" />
              <input 
                type="password" 
                {...register('password')}
                placeholder="••••••••"
                className="w-full rounded-xl bg-slate-950 border border-slate-800/80 pl-10 pr-4 py-3 text-sm text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-indigo-500/80 transition-colors"
              />
            </div>
            {errors.password && <p className="text-xs text-rose-400 mt-1">{errors.password.message as string}</p>}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full inline-flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-500 disabled:bg-indigo-800 text-white font-medium py-3 rounded-xl transition-all text-sm shadow-md cursor-pointer mt-2"
          >
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Sign Into Account"}
          </button>
        </form>

        <p className="text-center text-xs text-slate-500 mt-6">
          Don&apos;t have an account?{' '}
          <Link href="/register" className="text-indigo-400 hover:text-indigo-300 font-medium transition-colors">
            Register Here
          </Link>
        </p>
      </div>
    </div>
  );
}