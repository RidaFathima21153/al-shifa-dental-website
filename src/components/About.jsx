import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Target, Eye, ShieldCheck, Heart, Sparkles, Smile } from 'lucide-react';

function Counter({ value, suffix = '', duration = 2 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const isNumeric = !isNaN(value) && !isNaN(parseFloat(value));

  useEffect(() => {
    if (isInView && isNumeric) {
      let start = 0;
      const end = parseInt(value, 10);
      if (start === end) return;

      const totalMiliseconds = duration * 1000;
      const incrementTime = Math.max(Math.floor(totalMiliseconds / end), 25);
      
      const timer = setInterval(() => {
        start += Math.ceil(end / 40);
        if (start >= end) {
          clearInterval(timer);
          setCount(end);
        } else {
          setCount(start);
        }
      }, incrementTime);

      return () => clearInterval(timer);
    }
  }, [isInView, value, duration, isNumeric]);

  return (
    <span ref={ref} className="font-display font-bold">
      {isNumeric ? `${count.toLocaleString()}${suffix}` : value}
    </span>
  );
}

export default function About() {
  const stats = [
    { value: 'XXX+', suffix: '', label: 'Happy Patients', icon: <Smile className="h-6 w-6 text-blue-600 dark:text-blue-400" /> },
    { value: 'XX+', suffix: '', label: 'Years of Experience', icon: <Sparkles className="h-6 w-6 text-cyan-600 dark:text-cyan-400" /> },
    { value: 'XXX+', suffix: '', label: 'Treatments Completed', icon: <Heart className="h-6 w-6 text-rose-600 dark:text-rose-400" /> },
  ];

  const whyChooseUs = [
    'Fully Sterilized & Hygienic Infrastructure',
    'Experienced Specialist Doctors (MDS Surgeons)',
    'Advanced Digital Diagnosis & Dental Implants',
    'Pain-Free Treatment Technology',
    'Affordable & Transparent Pricing Structure',
    '24/7 Priority Emergency Services',
  ];

  return (
    <section id="about" className="py-24 bg-slate-50 dark:bg-slate-900/60 relative overflow-hidden">
      {/* Decorative background shapes */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-blue-400/5 rounded-full blur-3xl pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-base font-semibold tracking-wider text-blue-600 dark:text-blue-400 uppercase">
            About Our Clinic
          </h2>
          <p className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white font-display">
            A Leading Name in Premium & Modern Dental Care
          </p>
          <div className="mt-4 h-1 w-20 bg-blue-600 mx-auto rounded-full" />
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
          {/* Left Column: Mission, Vision, Why Choose Us */}
          <div className="lg:col-span-7 space-y-8 text-left">
            <div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white font-display flex items-center gap-2.5">
                <Sparkles className="h-6 w-6 text-blue-600" />
                Welcome to Al Shifa Dental Care
              </h3>
              <p className="mt-4 text-slate-600 dark:text-slate-300 leading-relaxed">
                At Al Shifa Dental Care, we combine advanced technology with warm, personalized dental treatments to deliver an outstanding patient experience. Established with the vision of offering high-quality, comprehensive oral healthcare, we cater to patients of all ages in a safe, completely sterilized, and comfortable environment.
              </p>
            </div>

            {/* Mission & Vision Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 rounded-2xl glass-card border border-slate-200/50 dark:border-slate-800">
                <div className="p-3 bg-blue-500/10 text-blue-600 dark:text-blue-400 rounded-xl inline-block mb-4">
                  <Target className="h-6 w-6" />
                </div>
                <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-2 font-display">Our Mission</h4>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  To provide highly professional, ethical, and advanced dental services, maximizing patient comfort and restoring natural smiles with precision.
                </p>
              </div>

              <div className="p-6 rounded-2xl glass-card border border-slate-200/50 dark:border-slate-800">
                <div className="p-3 bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 rounded-xl inline-block mb-4">
                  <Eye className="h-6 w-6" />
                </div>
                <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-2 font-display">Our Vision</h4>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  To be the region's most trusted oral healthcare destination, recognized for implantology, sterilization standards, and smile design.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Why Choose Us list and visual elements */}
          <div className="lg:col-span-5 p-8 rounded-3xl glass-card border border-slate-200/50 dark:border-slate-800/80 shadow-xl text-left">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6 font-display flex items-center gap-2">
              <ShieldCheck className="h-6 w-6 text-emerald-500" />
              Why Choose Al Shifa?
            </h3>
            <ul className="space-y-4">
              {whyChooseUs.map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                    <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </span>
                  <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Statistics section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="p-8 rounded-2xl glass-card border border-slate-200/50 dark:border-slate-800/60 shadow-lg text-center flex flex-col items-center justify-center gap-3 hover:-translate-y-1 transition-all duration-300 group"
            >
              <div className="p-4 rounded-full bg-slate-100 dark:bg-slate-800 group-hover:scale-110 transition-transform duration-300">
                {stat.icon}
              </div>
              <div className="text-4xl sm:text-5xl font-extrabold text-blue-600 dark:text-blue-400 font-display">
                <Counter value={stat.value} suffix={stat.suffix} />
              </div>
              <p className="text-sm font-bold tracking-wider text-slate-500 dark:text-slate-400 uppercase">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
