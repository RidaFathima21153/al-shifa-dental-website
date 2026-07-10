import React from 'react';
import { motion } from 'framer-motion';
import { 
  Sparkles, 
  ShieldCheck, 
  Baby, 
  HeartPulse, 
  Activity, 
  Wand2, 
  Smile, 
  Scissors, 
  Layers, 
  Brush 
} from 'lucide-react';

export default function Services() {
  const servicesList = [
    {
      title: 'General Dentistry',
      desc: 'Comprehensive dental examinations, X-rays, cavity fillings, and preventive consultations for full oral wellness.',
      icon: <Activity className="h-7 w-7 text-blue-600 dark:text-blue-400" />
    },
    {
      title: 'Teeth Cleaning',
      desc: 'Professional scaling and polishing to remove plaque, prevent gum disease, and restore fresh breath.',
      icon: <Brush className="h-7 w-7 text-cyan-600 dark:text-cyan-400" />
    },
    {
      title: 'Root Canal Treatment',
      desc: 'Expert endodontic procedure to save infected teeth, relieve severe dental pain, and restore function.',
      icon: <Layers className="h-7 w-7 text-emerald-600 dark:text-emerald-400" />
    },
    {
      title: 'Dental Implants',
      desc: 'Premium titanium anchors replaced with natural-looking crowns to restore missing teeth permanently.',
      icon: <ShieldCheck className="h-7 w-7 text-blue-600 dark:text-blue-400" />
    },
    {
      title: 'Tooth Extraction',
      desc: 'Safe, pain-free extraction of damaged, decayed, or crowded teeth, including wisdom tooth surgery.',
      icon: <Scissors className="h-7 w-7 text-indigo-600 dark:text-indigo-400" />
    },
    {
      title: 'Teeth Whitening',
      desc: 'Advanced medical whitening to lift stains and discolorations, giving you a bright, white smile.',
      icon: <Sparkles className="h-7 w-7 text-amber-500 dark:text-amber-400" />
    },
    {
      title: 'Pediatric Dentistry',
      desc: 'Gentle, friendly, and expert dental care designed specifically for infants, kids, and adolescents.',
      icon: <Baby className="h-7 w-7 text-pink-500 dark:text-pink-400" />
    },
    {
      title: 'Braces & Aligners',
      desc: 'Orthodontic correction with metallic, ceramic, or modern invisible clear aligners for straight teeth.',
      icon: <Smile className="h-7 w-7 text-purple-600 dark:text-purple-400" />
    },
    {
      title: 'Cosmetic Dentistry',
      desc: 'Smile makeovers, dental veneers, laminates, and gum contouring to craft your perfect aesthetic smile.',
      icon: <Wand2 className="h-7 w-7 text-violet-600 dark:text-violet-400" />
    },
    {
      title: 'Emergency Dental Care',
      desc: 'Rapid diagnostic and therapeutic intervention for severe toothaches, trauma, or fractured teeth.',
      icon: <HeartPulse className="h-7 w-7 text-rose-600 dark:text-rose-400" />
    }
  ];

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
    <section id="services" className="py-24 bg-white dark:bg-slate-950 relative overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute top-10 right-0 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-0 w-80 h-80 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-base font-semibold tracking-wider text-blue-600 dark:text-blue-400 uppercase">
            Our Services
          </h2>
          <p className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white font-display">
            Comprehensive Dental Solutions For All Your Needs
          </p>
          <div className="mt-4 h-1 w-20 bg-blue-600 mx-auto rounded-full" />
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesList.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="group p-8 rounded-3xl glass-card border border-slate-200/60 dark:border-slate-800 shadow-sm hover:shadow-xl hover:border-blue-500/30 dark:hover:border-blue-500/20 hover:-translate-y-2 transition-all duration-300 flex flex-col items-start text-left"
            >
              {/* Icon Container */}
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/80 mb-6 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300 group-hover:scale-110">
                <div className="group-hover:text-white transition-colors duration-300">
                  {service.icon}
                </div>
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold text-slate-900 dark:text-white font-display mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed mb-6 flex-grow">
                {service.desc}
              </p>

              {/* Action Link */}
              <a
                href="#booking"
                onClick={handleScrollToBooking}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors group-hover:translate-x-1 duration-300"
              >
                Book Now &rarr;
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
