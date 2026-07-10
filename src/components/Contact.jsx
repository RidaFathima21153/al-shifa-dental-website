import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, MessageSquare, Send, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Contact() {
  const [newsEmail, setNewsEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [subError, setSubError] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!newsEmail.trim()) {
      setSubError('Email is required');
      return;
    }
    if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(newsEmail)) {
      setSubError('Please enter a valid email address');
      return;
    }
    setSubError('');
    setSubscribed(true);
    setNewsEmail('');
    setTimeout(() => {
      setSubscribed(false);
    }, 4000);
  };

  return (
    <section id="contact" className="py-24 bg-slate-50 dark:bg-slate-900/60 relative overflow-hidden">
      {/* Background shape */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-base font-semibold tracking-wider text-blue-600 dark:text-blue-400 uppercase">
            Contact Us
          </h2>
          <p className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white font-display">
            Get in Touch with Al Shifa Team
          </p>
          <div className="mt-4 h-1 w-20 bg-blue-600 mx-auto rounded-full" />
        </div>

        {/* Contact Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch mb-16">
          {/* Left Column: Details */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8 text-left">
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white font-display">
                Clinic Location & Contact
              </h3>
              <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
                Have an oral emergency or need to ask a question? Contact us via any channel below. Our coordinators are always happy to help.
              </p>

              {/* Detail Items */}
              <div className="space-y-4">
                <div className="flex gap-4 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/40 dark:border-slate-800 shadow-sm">
                  <div className="p-3 bg-blue-500/10 text-blue-600 dark:text-blue-400 rounded-xl h-fit">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white text-sm">Clinic Address</h4>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                      Al Shifa Dental Care, Ground Floor, Premium Medical Tower, Main Road, Calicut, Kerala, PIN 673001
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/40 dark:border-slate-800 shadow-sm">
                  <div className="p-3 bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 rounded-xl h-fit">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white text-sm">Call/WhatsApp Contacts</h4>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                      Desk: +1 234 567 890 <br />
                      WhatsApp: +1 987 654 321
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/40 dark:border-slate-800 shadow-sm">
                  <div className="p-3 bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 rounded-xl h-fit">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white text-sm">Email Address</h4>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                      info@alshifadentalcare.com <br />
                      support@alshifadentalcare.com
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/40 dark:border-slate-800 shadow-sm">
                  <div className="p-3 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 rounded-xl h-fit">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white text-sm">Working Hours</h4>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                      Mon - Sat: 09:00 AM - 08:30 PM <br />
                      Sunday: 10:00 AM - 02:00 PM
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick WhatsApp CTA */}
            <a
              href="https://wa.me/1987654321"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-2xl shadow-xl shadow-emerald-500/25 transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 text-sm"
            >
              <MessageSquare className="h-5 w-5 fill-white text-emerald-600" />
              Chat on WhatsApp
            </a>
          </div>

          {/* Right Column: Google Maps Placeholder */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-6 p-4 rounded-3xl glass-card border border-slate-200/50 dark:border-slate-800 shadow-xl">
            {/* Map Frame */}
            <div className="relative rounded-2xl overflow-hidden bg-slate-200 dark:bg-slate-800 w-full h-[320px] md:h-full min-h-[300px]">
              {/* Premium Google Map embed fallback style */}
              <iframe
                src="https://www.google.com/maps/embed?pb=!11m18!1m12!1m3!1d3913.0649774659976!2d75.7872658!3d11.2587531!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba6593bf1000001%3A0xc3fa5c3ca532f79d!2sCalicut%20Main%20Road%20Calicut%20Kerala!5e0!3m2!1sen!2sin!4v1714101414141!5m2!1sen!2sin"
                className="absolute inset-0 w-full h-full border-0 filter grayscale dark:invert-[0.9] dark:opacity-85"
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Al Shifa Dental Care Location Map"
              ></iframe>
            </div>
          </div>
        </div>

        {/* Newsletter Subscription Bar */}
        <div className="p-8 md:p-12 rounded-3xl bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 text-white shadow-xl shadow-blue-500/20 text-center md:text-left relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.1),transparent)] pointer-events-none" />
          <div className="max-w-xl space-y-2 relative z-10">
            <h3 className="text-2xl font-bold font-display">Subscribe to Our Newsletter</h3>
            <p className="text-sm text-slate-100 font-light">
              Get monthly dental tips, clinical updates, and special discounts on diagnostics and cosmetic surgeries straight to your inbox.
            </p>
          </div>

          <div className="w-full md:w-auto min-w-[320px] relative z-10">
            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3">
              <div className="flex-grow space-y-1">
                <input
                  type="email"
                  value={newsEmail}
                  onChange={(e) => {
                    setNewsEmail(e.target.value);
                    if (subError) setSubError('');
                  }}
                  className="w-full px-4 py-3.5 rounded-xl text-slate-900 bg-white placeholder-slate-400 focus:outline-none text-sm border-2 border-transparent focus:border-blue-300"
                  placeholder="Enter your email address"
                />
                {subError && <p className="text-left text-xs text-rose-200 font-semibold pl-1">{subError}</p>}
              </div>

              <button
                type="submit"
                className="px-6 py-3.5 bg-slate-900 hover:bg-slate-950 text-white font-semibold rounded-xl flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transition-all duration-300 shrink-0 text-sm active:scale-98"
              >
                <Send className="h-4 w-4" /> Subscribe
              </button>
            </form>

            <AnimatePresence>
              {subscribed && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="absolute left-0 right-0 mt-3 p-2 bg-emerald-500 text-white text-xs font-semibold rounded-lg flex items-center justify-center gap-1.5 shadow"
                >
                  <CheckCircle2 className="h-4 w-4" /> Successfully subscribed to newsletter!
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
