import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Phone, ArrowRight, Award, Shield, ThumbsUp } from 'lucide-react';

export default function Hero() {
  const handleScrollToBooking = (e) => {
    e.preventDefault();
    const element = document.querySelector('#booking');
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden">
      {/* Background Image with Elegant Blue Gradients Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/dental_hero_banner.png"
          alt="Smiling Patient Background"
          className="w-full h-full object-cover object-center scale-105 filter brightness-[0.85] dark:brightness-[0.4]"
        />
        {/* Soft Blue Gradients for Contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-slate-900/50 to-transparent dark:from-slate-950/95 dark:via-slate-950/70" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-50 via-transparent to-transparent dark:from-slate-900" />
      </div>

      {/* Decorative Blur Spheres */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse z-0 pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl z-0 pointer-events-none" />

      {/* Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Hero Text Content */}
          <div className="lg:col-span-7 space-y-8 text-left">
            {/* Tagline Badge */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass border border-blue-500/20 text-blue-400 font-semibold text-xs tracking-wider uppercase"
            >
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
              Accredited Dental Excellence
            </motion.div>

            {/* Main Headline */}
            <div className="space-y-4">
              <motion.h1
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 }}
                className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight font-display"
              >
                Your Smile, <br />
                <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                  Our Priority.
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="max-w-xl text-lg text-slate-300 dark:text-slate-300 font-normal leading-relaxed"
              >
                Experience world-class, premium, and pain-free dental treatments at Al Shifa Dental Care. Our dedicated specialists utilize state-of-the-art tech to bring you trusted oral health.
              </motion.p>
            </div>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex flex-wrap gap-4"
            >
              {/* Primary CTA */}
              <a
                href="#booking"
                onClick={handleScrollToBooking}
                className="inline-flex items-center gap-2.5 px-7 py-4 font-semibold rounded-2xl bg-blue-600 hover:bg-blue-700 text-white shadow-xl shadow-blue-500/25 hover:shadow-blue-600/35 transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0"
              >
                <Calendar className="h-5 w-5" />
                Book Appointment
              </a>

              {/* Secondary CTA */}
              <a
                href="tel:+1234567890"
                className="inline-flex items-center gap-2.5 px-7 py-4 font-semibold rounded-2xl glass text-white hover:bg-white/10 transition-all duration-300 border border-white/20 hover:-translate-y-0.5 active:translate-y-0"
              >
                <Phone className="h-5 w-5 text-cyan-400" />
                Call Now
              </a>
            </motion.div>

            {/* trust markers */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="grid grid-cols-3 gap-4 pt-6 border-t border-slate-700/50 max-w-lg"
            >
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-lg bg-blue-500/10 text-blue-400">
                  <Award className="h-5 w-5" />
                </div>
                <span className="text-xs font-semibold text-slate-300">ISO Certified</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400">
                  <Shield className="h-5 w-5" />
                </div>
                <span className="text-xs font-semibold text-slate-300">Safe & Sterile</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400">
                  <ThumbsUp className="h-5 w-5" />
                </div>
                <span className="text-xs font-semibold text-slate-300">Top Rated</span>
              </div>
            </motion.div>
          </div>

          {/* Hero Feature Glass Card (Right column overlay) */}
          <div className="lg:col-span-5 hidden lg:block">
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.3 }}
              className="p-8 rounded-3xl glass-card backdrop-blur-xl border border-white/10 text-slate-100 glow-blue text-left"
            >
              <h3 className="text-2xl font-bold font-display text-white mb-4">Clinic Schedule</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center py-2 border-b border-white/10">
                  <span className="text-slate-300">Mon - Sat:</span>
                  <span className="font-semibold text-blue-400">09:00 AM - 08:30 PM</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-white/10">
                  <span className="text-slate-300">Sunday:</span>
                  <span className="font-semibold text-emerald-400">10:00 AM - 02:00 PM</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-slate-300">Emergency:</span>
                  <span className="font-semibold text-rose-400">24/7 Available</span>
                </div>
              </div>

              {/* Promo box */}
              <div className="mt-8 p-4 rounded-2xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-white">First Consultation Free</h4>
                  <p className="text-xs text-slate-300">Apply for online booking</p>
                </div>
                <a
                  href="#booking"
                  onClick={handleScrollToBooking}
                  className="p-2 rounded-xl bg-blue-600 hover:bg-blue-700 transition-colors"
                >
                  <ArrowRight className="h-5 w-5 text-white" />
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
