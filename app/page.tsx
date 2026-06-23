"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  BookOpen, 
  ShieldCheck, 
  Layers, 
  BarChart3, 
  ArrowRight, 
  CheckCircle2, 
  Menu, 
  X, 
  ChevronDown,
  Activity,
  Award
} from 'lucide-react';

export default function LandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#030712] text-slate-100 selection:bg-indigo-500/30 overflow-x-hidden font-sans">
      
      {/* Background Radial Ambient Gradients */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-[600px] right-1/4 w-[600px] h-[600px] bg-emerald-600/5 rounded-full blur-[150px] pointer-events-none" />

      {/* Sticky Header */}
      <header className="sticky top-0 z-50 w-full border-b border-slate-800/60 bg-[#030712]/70 backdrop-blur-xl transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-500 flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <BookOpen className="h-5 w-5 text-white" />
            </div>
            <span className="text-lg font-bold tracking-tight bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
              SIWES<span className="text-indigo-500 font-medium text-sm ml-0.5 tracking-normal">Digital</span>
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-400">
            <a href="#features" className="hover:text-white transition-colors">Features</a>
            <a href="#workflow" className="hover:text-white transition-colors">How It Works</a>
            <a href="#metrics" className="hover:text-white transition-colors">Impact Analytics</a>
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <Link href="/login" className="text-sm font-medium text-slate-300 hover:text-white transition-colors px-3 py-1.5">
              Sign In
            </Link>
            <Link href="/register" className="text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-500 transition-all rounded-lg px-4 py-2 shadow-md shadow-indigo-600/10 hover:shadow-indigo-600/20">
              Get Started
            </Link>
          </div>

          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden p-1.5 text-slate-400 hover:text-white">
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-16 left-0 w-full bg-[#030712] border-b border-slate-800 px-6 py-6 z-40 flex flex-col gap-5 md:hidden"
          >
            <a href="#features" onClick={() => setMobileMenuOpen(false)} className="text-slate-300 font-medium">Features</a>
            <a href="#workflow" onClick={() => setMobileMenuOpen(false)} className="text-slate-300 font-medium">How It Works</a>
            <a href="#metrics" onClick={() => setMobileMenuOpen(false)} className="text-slate-300 font-medium">Impact Analytics</a>
            <hr className="border-slate-800" />
            <div className="flex flex-col gap-3">
              <Link href="/login" className="text-center py-2.5 rounded-lg border border-slate-800 text-slate-300 font-medium">Sign In</Link>
              <Link href="/register" className="text-center py-2.5 rounded-lg bg-indigo-600 text-white font-medium">Get Started</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24 text-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-indigo-500/30 bg-indigo-500/5 text-indigo-400 text-xs font-medium mb-6 backdrop-blur-sm"
        >
          <Award className="h-3.5 w-3.5" /> Empowering Next-Gen Technical Supervision
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight max-w-4xl mx-auto leading-[1.15]"
        >
          Digitizing the SIWES Logbook Experience for{' '}
          <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-emerald-400 bg-clip-text text-transparent">
            Modern Education
          </span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-6 text-base sm:text-lg text-slate-400 max-w-2xl mx-auto font-normal leading-relaxed"
        >
          Bridge the gap between students, academic supervisors, and industrial entities. 
          Record daily insights, coordinate dynamic verification tracks, and view direct analytics.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-10 flex flex-wrap justify-center gap-4"
        >
          <Link href="/register" className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-3.5 rounded-xl font-medium shadow-xl shadow-indigo-600/10 hover:shadow-indigo-600/20 transition-all text-sm group">
            Get Started <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
          </Link>
          <a href="#features" className="inline-flex items-center justify-center bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800/80 px-6 py-3.5 rounded-xl font-medium transition-all text-sm">
            Explore Capabilities
          </a>
        </motion.div>

        {/* Premium Dashboard Preview Card (Glassmorphism Concept) */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-16 relative rounded-2xl border border-slate-800/80 bg-slate-900/40 p-3 sm:p-4 backdrop-blur-md max-w-5xl mx-auto shadow-2xl shadow-indigo-950/20"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-indigo-500/5 to-transparent rounded-2xl pointer-events-none" />
          <div className="flex items-center justify-between border-b border-slate-800 pb-3 px-2">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-rose-500/80 block" />
              <span className="w-3 h-3 rounded-full bg-amber-500/80 block" />
              <span className="w-3 h-3 rounded-full bg-emerald-500/80 block" />
            </div>
            <div className="text-xs text-slate-500 font-mono tracking-wide bg-slate-950 px-4 py-1 rounded-md border border-slate-800/40">
              siwes-core-dashboard.v1
            </div>
            <div className="w-12" />
          </div>
          <div className="bg-[#030712]/90 rounded-xl mt-3 p-4 sm:p-6 text-left grid grid-cols-1 lg:grid-cols-3 gap-6 min-h-[300px]">
            <div className="lg:col-span-2 space-y-4">
              <div className="p-4 rounded-xl border border-slate-800/60 bg-slate-900/30 flex items-center justify-between">
                <div>
                  <h4 className="text-xs text-slate-400 uppercase font-bold tracking-wider">Current Training Matrix</h4>
                  <p className="text-xl font-semibold text-white mt-1">Full-Stack Application Delivery</p>
                </div>
                <div className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  Active Verified Log
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-xl border border-slate-800/40 bg-slate-900/10">
                  <span className="text-xs text-slate-500">Days Logged</span>
                  <p className="text-2xl font-bold mt-0.5">42 / 60</p>
                </div>
                <div className="p-4 rounded-xl border border-slate-800/40 bg-slate-900/10">
                  <span className="text-xs text-slate-500">Pending Reviews</span>
                  <p className="text-2xl font-bold mt-0.5 text-amber-400">3 Entries</p>
                </div>
              </div>
            </div>
            <div className="border border-slate-800/80 rounded-xl p-4 bg-slate-900/20 space-y-4">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Supervision Contract</h4>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-indigo-500" />
                  <div>
                    <p className="text-xs text-slate-500">Industry Representative</p>
                    <p className="text-sm font-medium text-slate-200">Engr. S. I. Jibril</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-violet-500" />
                  <div>
                    <p className="text-xs text-slate-500">Institutional Supervisor</p>
                    <p className="text-sm font-medium text-slate-200">Dr. A. B. Tafawa</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Features Blueprint Matrix Section */}
      <section id="features" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 border-t border-slate-900">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-white">
            Engineered to Replace Legacy Logbook Ecosystems
          </h2>
          <p className="mt-4 text-slate-400">
            A production-ready environment built around data security, absolute audit transparency, and cross-role efficiency.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
          
          {/* Card 1 */}
          <div className="p-6 rounded-2xl border border-slate-800/60 bg-slate-900/20 hover:border-indigo-500/30 transition-all group">
            <div className="h-10 w-10 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-400 group-hover:bg-indigo-600 group-hover:text-white transition-all">
              <Activity className="h-5 w-5" />
            </div>
            <h3 className="text-base font-semibold text-white mt-4">Real-Time Daily Logging</h3>
            <p className="text-sm text-slate-400 mt-2 leading-relaxed">
              Log daily technical updates, code milestones, or system processes with direct markdown and asset linking support.
            </p>
          </div>

          {/* Card 2 */}
          <div className="p-6 rounded-2xl border border-slate-800/60 bg-slate-900/20 hover:border-violet-500/30 transition-all group">
            <div className="h-10 w-10 rounded-xl bg-violet-500/10 flex items-center justify-center text-violet-400 group-hover:bg-violet-600 group-hover:text-white transition-all">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <h3 className="text-base font-semibold text-white mt-4">Multi-Tier Approvals</h3>
            <p className="text-sm text-slate-400 mt-2 leading-relaxed">
              Cryptographically signed single-click log confirmations for verified industrial and institution handlers.
            </p>
          </div>

          {/* Card 3 */}
          <div className="p-6 rounded-2xl border border-slate-800/60 bg-slate-900/20 hover:border-emerald-500/30 transition-all group">
            <div className="h-10 w-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-400 group-hover:bg-emerald-600 group-hover:text-white transition-all">
              <BarChart3 className="h-5 w-5" />
            </div>
            <h3 className="text-base font-semibold text-white mt-4">Performance Metrics</h3>
            <p className="text-sm text-slate-400 mt-2 leading-relaxed">
              Comprehensive analytics tracking submission speed, verification frequencies, and institutional progress charts.
            </p>
          </div>

          {/* Card 4 */}
          <div className="p-6 rounded-2xl border border-slate-800/60 bg-slate-900/20 hover:border-amber-500/30 transition-all group">
            <div className="h-10 w-10 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-400 group-hover:bg-amber-600 group-hover:text-white transition-all">
              <Layers className="h-5 w-5" />
            </div>
            <h3 className="text-base font-semibold text-white mt-4">Automated PDF Engine</h3>
            <p className="text-sm text-slate-400 mt-2 leading-relaxed">
              Generate officially indexed compliance reports instantly, eliminating manual printing and administrative overhead.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Conversion Block */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20 mb-20">
        <div className="relative rounded-3xl bg-gradient-to-r from-indigo-950/40 via-slate-900/90 to-slate-950 p-8 sm:p-12 border border-indigo-500/20 text-center overflow-hidden shadow-xl">
          <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-indigo-500/10 rounded-full blur-[80px] pointer-events-none" />
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Ready to Streamline Technical Training Governance?
          </h2>
          <p className="mt-4 text-slate-400 max-w-xl mx-auto text-sm sm:text-base">
            Equip your institution, company, or individual profile with a streamlined coordination engine.
          </p>
          <div className="mt-8 flex justify-center">
            <Link href="/register" className="inline-flex items-center gap-2 bg-white text-slate-950 px-6 py-3 rounded-xl font-semibold hover:bg-slate-100 transition-all text-sm shadow-md">
              Establish Deployment Node <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Structural Minimalist Footer */}
      <footer className="border-t border-slate-900 bg-slate-950/60 py-12 text-slate-500 text-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="h-6 w-6 rounded-md bg-indigo-600 flex items-center justify-center">
              <BookOpen className="h-3.5 w-3.5 text-white" />
            </div>
            <span className="font-semibold text-slate-300">SIWES Digital</span>
          </div>
          <p className="text-xs font-mono">&copy; {new Date().getFullYear()} SIWES Digital System. All rights reserved.</p>
        </div>
      </footer>

    </div>
  );
}