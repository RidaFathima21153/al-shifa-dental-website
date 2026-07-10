import React from 'react';
import { Star, Quote } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Testimonials() {
  const reviews = [
    {
      name: 'Rohan Sharma',
      treatment: 'Root Canal Treatment',
      rating: 5,
      text: 'I was extremely scared of getting a root canal, but Dr. Faisal made the entire process completely pain-free and comfortable. The sterilization standards here are outstanding!',
      date: '2 weeks ago'
    },
    {
      name: 'Sarah Joseph',
      treatment: 'Dental Implants',
      rating: 5,
      text: 'I got two implants done at Al Shifa and the results are amazing. They look and feel exactly like my natural teeth. Highly recommend their implant specialist.',
      date: '1 month ago'
    },
    {
      name: 'Aisha Rahman',
      treatment: 'Invisalign Aligners',
      rating: 5,
      text: 'Superb experience with clear aligners. The doctors are highly experienced MDS specialists, and they explained everything clearly. The clinic is extremely clean and modern.',
      date: '3 weeks ago'
    }
  ];

  return (
    <section id="testimonials" className="py-24 bg-slate-50 dark:bg-slate-900/60 relative overflow-hidden">
      <div className="absolute top-10 left-10 w-72 h-72 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-base font-semibold tracking-wider text-blue-600 dark:text-blue-400 uppercase">
            Testimonials
          </h2>
          <p className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white font-display">
            What Our Happy Patients Say
          </p>
          <div className="mt-4 h-1 w-20 bg-blue-600 mx-auto rounded-full" />
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((rev, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="p-8 rounded-3xl glass-card border border-slate-200/50 dark:border-slate-800/80 shadow-md hover:shadow-xl hover:border-blue-500/20 transition-all duration-300 flex flex-col justify-between text-left relative group"
            >
              {/* Quote Icon Background overlay */}
              <div className="absolute top-6 right-6 text-slate-200/50 dark:text-slate-800/30 select-none pointer-events-none group-hover:scale-110 transition-transform duration-300">
                <Quote className="h-10 w-10" />
              </div>

              <div>
                {/* Rating */}
                <div className="flex gap-1 mb-4">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="h-4.5 w-4.5 fill-amber-400 text-amber-400" />
                  ))}
                </div>

                {/* Feedback */}
                <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed italic mb-6">
                  "{rev.text}"
                </p>
              </div>

              {/* Patient Info */}
              <div className="flex items-center gap-3.5 pt-4 border-t border-slate-200/40 dark:border-slate-800/40 mt-auto">
                <div className="h-10 w-10 rounded-full bg-blue-100 dark:bg-blue-950 flex items-center justify-center font-bold text-blue-600 dark:text-blue-400 text-sm shadow-inner uppercase">
                  {rev.name.charAt(0)}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white font-display">
                    {rev.name}
                  </h4>
                  <span className="block text-[11px] text-blue-600 dark:text-blue-400 font-semibold uppercase tracking-wider">
                    {rev.treatment}
                  </span>
                </div>
                <span className="ml-auto text-[10px] text-slate-400 font-medium">
                  {rev.date}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
