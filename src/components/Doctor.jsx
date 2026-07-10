import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ShieldAlert, GraduationCap, Clock, Award, Languages } from 'lucide-react';

export default function Doctor() {
  return (
    <section id="doctor" className="py-24 bg-slate-50 dark:bg-slate-900/60 relative overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Title with DEMO PREVIEW badge */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 text-xs font-bold uppercase tracking-wider">
            DEMO PREVIEW
          </div>
          <h2 className="text-base font-semibold tracking-wider text-slate-500 dark:text-slate-400 uppercase">
            Meet the Doctor
          </h2>
          <p className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white font-display">
            Doctor Profile
          </p>
          <div className="mt-4 h-1 w-20 bg-blue-600 mx-auto rounded-full" />
        </div>

        {/* Doctor Profile Card Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          {/* Left Column: Placeholder Silhouette Frame */}
          <div className="lg:col-span-5 flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative group p-4 rounded-3xl glass border border-slate-200 dark:border-slate-800 shadow-xl max-w-md w-full h-full flex items-center justify-center"
            >
              <div className="relative rounded-2xl overflow-hidden aspect-[4/5] bg-slate-100 dark:bg-slate-800/80 flex flex-col items-center justify-center p-8 text-slate-400 dark:text-slate-500 w-full">
                <div className="p-6 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 mb-4 animate-pulse">
                  <svg className="w-20 h-20" fill="none" stroke="currentColor" strokeWidth="1.2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                  </svg>
                </div>
                <span className="text-xs font-bold uppercase tracking-widest text-slate-450 dark:text-slate-550">
                  Profile Avatar
                </span>

                {/* Floating Demo Preview badge */}
                <div className="absolute bottom-4 left-4 right-4 p-3.5 rounded-2xl glass border border-white/20 text-white flex items-center justify-between shadow-lg">
                  <div>
                    <h4 className="text-sm font-bold text-slate-850 dark:text-white leading-tight">Doctor Profile</h4>
                    <p className="text-[10px] text-slate-500 dark:text-slate-400">Coming Soon</p>
                  </div>
                  <div className="px-3 py-1 bg-blue-600 text-white text-[10px] font-bold rounded-lg shadow-md uppercase tracking-wider">
                    Demo Preview
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Placeholder Details Card */}
          <div className="lg:col-span-7 space-y-8 text-left flex flex-col justify-between">
            <div className="p-8 rounded-3xl glass-card border border-slate-200/50 dark:border-slate-800 shadow-xl space-y-6 flex-grow">
              <h3 className="text-3xl font-bold text-slate-900 dark:text-white font-display">
                Doctor Profile Coming Soon
              </h3>
              
              {/* Grid for placeholders */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Qualifications */}
                <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/40 dark:border-slate-800/80">
                  <h4 className="text-xs font-bold text-slate-405 dark:text-slate-500 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                    <GraduationCap className="h-4.5 w-4.5 text-blue-600" /> Qualifications
                  </h4>
                  <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                    Will be updated after clinic approval.
                  </span>
                </div>

                {/* Experience */}
                <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/40 dark:border-slate-800/80">
                  <h4 className="text-xs font-bold text-slate-405 dark:text-slate-500 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                    <Sparkles className="h-4.5 w-4.5 text-cyan-600" /> Experience
                  </h4>
                  <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                    To be updated.
                  </span>
                </div>

                {/* Consultation Timings */}
                <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/40 dark:border-slate-800/80">
                  <h4 className="text-xs font-bold text-slate-405 dark:text-slate-500 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                    <Clock className="h-4.5 w-4.5 text-emerald-600" /> Consultation timings
                  </h4>
                  <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                    To be updated.
                  </span>
                </div>

                {/* Languages */}
                <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/40 dark:border-slate-800/80">
                  <h4 className="text-xs font-bold text-slate-405 dark:text-slate-500 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                    <Languages className="h-4.5 w-4.5 text-indigo-600" /> Languages
                  </h4>
                  <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                    To be updated.
                  </span>
                </div>
              </div>

              {/* Achievements / Highlights */}
              <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/40 dark:border-slate-800/80">
                <h4 className="text-xs font-bold text-slate-405 dark:text-slate-500 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                  <Award className="h-4.5 w-4.5 text-yellow-500" /> Achievements
                </h4>
                <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                  To be updated.
                </span>
              </div>
            </div>

            {/* Bottom Concept Demo Note */}
            <div className="p-6 rounded-2xl border border-rose-500/20 bg-rose-500/5 dark:bg-rose-500/5 text-slate-600 dark:text-slate-300 text-xs flex items-start gap-3.5 leading-relaxed">
              <ShieldAlert className="h-5 w-5 text-rose-500 shrink-0 mt-0.5" />
              <span>
                This is a concept website created for demonstration purposes. All doctor information, images, services, timings, and other content will be replaced with the clinic's official details upon approval.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
