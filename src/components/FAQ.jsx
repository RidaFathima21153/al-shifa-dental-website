import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle } from 'lucide-react';

export default function FAQ() {
  const faqs = [
    {
      q: 'What are the clinic timings of Al Shifa Dental Care?',
      a: 'We are open Monday through Saturday from 09:00 AM to 08:30 PM, and on Sundays from 10:00 AM to 02:00 PM. We also offer 24/7 priority services for emergency cases.'
    },
    {
      q: 'How can I book a dental appointment?',
      a: 'You can use the modern online booking form on this website, call our desk directly at +1 234 567 890, or chat with our Gemini-powered Dental AI Assistant at the bottom right to request a callback.'
    },
    {
      q: 'Is my first consultation free?',
      a: 'Yes! All patients booking their appointment online through our website are eligible for a completely free first dental consultation and diagnostic digital dental report.'
    },
    {
      q: 'Do you offer pain-free dental treatments?',
      a: 'Absolutely. We utilize advanced pain-free anesthesia technology, computerized dental injectables, and micro-dentistry lasers to ensure maximum patient comfort and minimal post-treatment discomfort.'
    },
    {
      q: 'How often should I get a dental cleaning done?',
      a: 'Dentists recommend undergoing professional scaling, polishing, and oral checkups every 6 months to prevent plaque buildup, decay, and gum disease.'
    }
  ];

  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-24 bg-white dark:bg-slate-950 relative overflow-hidden">
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-base font-semibold tracking-wider text-blue-600 dark:text-blue-400 uppercase">
            FAQ
          </h2>
          <p className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white font-display">
            Frequently Asked Questions
          </p>
          <div className="mt-4 h-1 w-20 bg-blue-600 mx-auto rounded-full" />
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = activeIndex === index;
            return (
              <div
                key={index}
                className={`rounded-2xl border transition-all duration-300 ${
                  isOpen
                    ? 'border-blue-500/30 bg-blue-50/20 dark:bg-blue-900/10'
                    : 'border-slate-200 dark:border-slate-800 bg-slate-50/30 dark:bg-slate-900/30'
                }`}
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
                >
                  <span className="flex items-center gap-3 font-semibold text-slate-800 dark:text-slate-200 text-base font-display pr-4">
                    <HelpCircle className={`h-5 w-5 shrink-0 ${isOpen ? 'text-blue-600 dark:text-blue-400' : 'text-slate-400'}`} />
                    {faq.q}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 text-slate-400 shrink-0 transition-transform duration-300 ${
                      isOpen ? 'transform rotate-180 text-blue-600 dark:text-blue-400' : ''
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 pt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300 border-t border-slate-200/40 dark:border-slate-800/40 mt-1">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
