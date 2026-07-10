import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ShieldAlert } from 'lucide-react';

export default function Doctor() {
  return (
    <section id="doctor" className="py-24 bg-slate-50 dark:bg-slate-900/60 relative overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-base font-semibold tracking-wider text-blue-600 dark:text-blue-400 uppercase">
            Meet the Doctor
          </h2>
          <p className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white font-display">
            Doctor Profile
          </p>
          <div className="mt-4 h-1 w-20 bg-blue-600 mx-auto rounded-full" />
        </div>

        {/* Doctor Profile Card Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Placeholder Silhouette Frame */}
          <div className="lg:col-span-5 flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative group p-4 rounded-3xl glass border border-slate-200 dark:border-slate-800 shadow-xl max-w-md w-full"
            >
              <div className="relative rounded-2xl overflow-hidden aspect-[4/5] bg-slate-100 dark:bg-slate-800/80 flex flex-col items-center justify-center p-8 text-slate-400 dark:text-slate-500">
                <div className="p-6 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 mb-4 animate-pulse">
                  <svg className="w-20 h-20" fill="none" stroke="currentColor" strokeWidth="1.2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                  </svg>
                </div>
                <span className="text-xs font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
                  Profile Illustration
                </span>

                {/* Floating Demo Preview badge */}
                <div className="absolute bottom-4 left-4 right-4 p-3.5 rounded-2xl glass border border-white/20 text-white flex items-center justify-between shadow-lg">
                  <div>
                    <h4 className="text-sm font-bold text-slate-850 dark:text-white leading-tight">Doctor Profile</h4>
                    <p className="text-[10px] text-slate-500 dark:text-slate-400">Official Profile Coming Soon</p>
                  </div>
                  <div className="px-3 py-1 bg-blue-600 text-white text-[10px] font-bold rounded-lg shadow-md uppercase tracking-wider">
                    Demo Preview
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Placeholder Details Card */}
          <div className="lg:col-span-7 space-y-8 text-left">
            <div className="p-8 rounded-3xl glass-card border border-slate-200/50 dark:border-slate-800 shadow-xl space-y-6">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 bg-blue-500/10 text-blue-600 dark:text-blue-400 text-xs font-bold rounded-lg uppercase tracking-wider">
                  Demo Preview
                </span>
              </div>
              
              <h3 className="text-3xl font-bold text-slate-900 dark:text-white font-display">
                Doctor Profile Coming Soon
              </h3>
              
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-base">
                This section will be updated with the clinic's official doctor information after approval.
              </p>

              <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/40 dark:border-slate-800 flex items-start gap-4">
                <div className="p-3 bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 rounded-xl">
                  <Sparkles className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white font-display">Conceptual Layout</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                    This area is configured to present official surgeon credentials, specializations, consultation timetables, and clinical history in a modern glassmorphism UI once approved.
                  </p>
                </div>
              </div>
            </div>

            {/* Bottom Concept Demo Note */}
            <div className="p-6 rounded-2xl border border-rose-500/20 bg-rose-500/5 dark:bg-rose-500/5 text-slate-600 dark:text-slate-300 text-xs flex items-start gap-3.5 leading-relaxed">
              <ShieldAlert className="h-5 w-5 text-rose-500 shrink-0 mt-0.5" />
              <span>
                This website is a concept demo created to showcase the design and functionality. All doctor details, images, services, and contact information will be replaced with the clinic's official content upon approval.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
