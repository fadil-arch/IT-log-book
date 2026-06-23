"use client";

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { registerSchema } from '../src/types/auth';
import { useAuthStore } from '../src/store/useAuthStore';
import apiClient from '../src/services/apiClient';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { BookOpen, User, Mail, Lock, GraduationCap, Loader2, AlertCircle } from 'lucide-react';

export default function RegisterPage() {
  const router = useRouter();
  const setAuth = useAuthStore((state) => state.setAuth);
  const [apiError, setApiError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (data: any) => {
    setLoading(true);
    setApiError(null);
    try {
      const response = await apiClient.post('/register/student', data);
      const { user, token } = response.data.data;
      
      localStorage.setItem('siwes_auth_token', token);
      setAuth(user, token);
      
      router.push('/dashboard');
    } catch (error: any) {
      setApiError(error.response?.data?.message || 'Registration transaction failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#030712] text-slate-100 flex items-center justify-center p-4 relative overflow-hidden font-sans">
      <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-indigo-600/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="w-full max-w-xl bg-slate-900/40 border border-slate-800/80 backdrop-blur-xl rounded-2xl p-6 sm:p-8 shadow-2xl relative z-10 my-8">
        <div className="flex flex-col items-center text-center mb-6">
          <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-500 flex items-center justify-center mb-3">
            <BookOpen className="h-5 w-5 text-white" />
          </div>
          <h2 className="text-xl font-bold tracking-tight text-white">Student Enrollment</h2>
          <p className="text-xs text-slate-400 mt-1">Setup your unified SIWES tracking profile</p>
        </div>

        {apiError && (
          <div className="mb-5 p-3.5 rounded-xl bg-rose-500/5 border border-rose-500/20 text-rose-400 text-xs flex items-center gap-2.5">
            <AlertCircle className="h-4 w-4 shrink-0" /> {apiError}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Full Name</label>
              <div className="relative">
                <User className="absolute left-3 top-3 h-4 w-4 text-slate-600" />
                <input 
                  type="text" 
                  {...register('name')}
                  placeholder="John Doe"
                  className="w-full rounded-xl bg-slate-950 border border-slate-800/80 pl-9 pr-4 py-2.5 text-sm text-slate-200 focus:outline-none focus:border-indigo-500/80 transition-colors"
                />
              </div>
              {errors.name && <p className="text-xs text-rose-400 mt-1">{errors.name.message as string}</p>}
            </div>

            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 h-4 w-4 text-slate-600" />
                <input 
                  type="email" 
                  {...register('email')}
                  placeholder="johndoe@student.edu.ng"
                  className="w-full rounded-xl bg-slate-950 border border-slate-800/80 pl-9 pr-4 py-2.5 text-sm text-slate-200 focus:outline-none focus:border-indigo-500/80 transition-colors"
                />
              </div>
              {errors.email && <p className="text-xs text-rose-400 mt-1">{errors.email.message as string}</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-1">
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Matric Number</label>
              <input 
                type="text" 
                {...register('matric_number')}
                placeholder="UG/CSC/22/1001"
                className="w-full rounded-xl bg-slate-950 border border-slate-800/80 px-4 py-2.5 text-sm text-slate-200 focus:outline-none focus:border-indigo-500/80 transition-colors"
              />
              {errors.matric_number && <p className="text-xs text-rose-400 mt-1">{errors.matric_number.message as string}</p>}
            </div>

            <div className="sm:col-span-1">
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Department</label>
              <select 
                {...register('department_id')}
                className="w-full rounded-xl bg-slate-950 border border-slate-800/80 px-3 py-2.5 text-sm text-slate-400 focus:outline-none focus:border-indigo-500/80 transition-colors appearance-none"
              >
                <option value="">Select Option</option>
                <option value="1">Computer Science</option>
                <option value="2">Electrical Engineering</option>
              </select>
              {errors.department_id && <p className="text-xs text-rose-400 mt-1">{errors.department_id.message as string}</p>}
            </div>

            <div className="sm:col-span-1">
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Admission Year</label>
              <input 
                type="text" 
                {...register('admission_year')}
                placeholder={new Date().getFullYear().toString()}
                className="w-full rounded-xl bg-slate-950 border border-slate-800/80 px-4 py-2.5 text-sm text-slate-200 focus:outline-none focus:border-indigo-500/80 transition-colors"
              />
              {errors.admission_year && <p className="text-xs text-rose-400 mt-1">{errors.admission_year.message as string}</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 h-4 w-4 text-slate-600" />
                <input 
                  type="password" 
                  {...register('password')}
                  placeholder="••••••••"
                  className="w-full rounded-xl bg-slate-950 border border-slate-800/80 pl-9 pr-4 py-2.5 text-sm text-slate-200 focus:outline-none focus:border-indigo-500/80 transition-colors"
                />
              </div>
              {errors.password && <p className="text-xs text-rose-400 mt-1">{errors.password.message as string}</p>}
            </div>

            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Confirm Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 h-4 w-4 text-slate-600" />
                <input 
                  type="password" 
                  {...register('password_confirmation')}
                  placeholder="••••••••"
                  className="w-full rounded-xl bg-slate-950 border border-slate-800/80 pl-9 pr-4 py-2.5 text-sm text-slate-200 focus:outline-none focus:border-indigo-500/80 transition-colors"
                />
              </div>
              {errors.password_confirmation && <p className="text-xs text-rose-400 mt-1">{errors.password_confirmation.message as string}</p>}
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full inline-flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-500 disabled:bg-indigo-800 text-white font-medium py-3 rounded-xl transition-all text-sm shadow-md cursor-pointer mt-4"
          >
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Register & Create Profile"}
          </button>
        </form>

        <p className="text-center text-xs text-slate-500 mt-6">
          Already verified?{' '}
          <Link href="/login" className="text-indigo-400 hover:text-indigo-300 font-medium transition-colors">
            Sign In Instead
          </Link>
        </p>
      </div>
    </div>
  );
}