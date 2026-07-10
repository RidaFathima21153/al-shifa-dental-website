import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp, Stethoscope } from 'lucide-react';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Doctor from './components/Doctor';
import Booking from './components/Booking';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Chatbot from './components/Chatbot';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem('al_shifa_theme') === 'dark' || 
      (!localStorage.getItem('al_shifa_theme') && window.matchMedia('(prefers-color-scheme: dark)').matches);
  });
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Loading animation mount
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  // Dark Mode Theme Handler
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('al_shifa_theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('al_shifa_theme', 'light');
    }
  }, [darkMode]);

  // Scroll to Top visibility
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <>
      <AnimatePresence>
        {loading && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="fixed inset-0 z-[110] bg-slate-900 flex flex-col items-center justify-center text-white"
          >
            <div className="flex flex-col items-center gap-6">
              {/* Spinner */}
              <div className="relative flex items-center justify-center">
                <div className="spinner" />
                <div className="absolute text-blue-500 animate-pulse">
                  <Stethoscope className="h-6 w-6" />
                </div>
              </div>
              <div className="text-center space-y-1">
                <span className="text-2xl font-bold tracking-wider font-display bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                  AL SHIFA DENTAL CARE
                </span>
                <p className="text-xs text-slate-400 tracking-widest font-semibold uppercase">
                  Premium Dental & Implant Centre
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {!loading && (
        <div className="min-h-screen flex flex-col bg-slate-50 text-slate-800 transition-colors duration-300 dark:bg-slate-900 dark:text-slate-100 overflow-x-hidden">
          {/* Header Navigation */}
          <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

          {/* Page Sections */}
          <main className="flex-grow">
            <Hero />
            <About />
            <Services />
            <Doctor />
            <Booking />
            <Testimonials />
            <FAQ />
            <Contact />
          </main>

          {/* Footer */}
          <Footer />

          {/* Dental AI Chatbot (Gemini / Offline) */}
          <Chatbot />

          {/* Floating WhatsApp Quick Action (Left Side) */}
          <a
            href="https://wa.me/1987654321"
            target="_blank"
            rel="noopener noreferrer"
            className="fixed bottom-6 left-6 z-[90] p-4 bg-emerald-500 text-white rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-all duration-300 flex items-center justify-center group"
            title="Chat on WhatsApp"
          >
            {/* Custom SVG logo for WhatsApp */}
            <svg
              className="h-6 w-6 fill-white"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M12.012 2.25c-5.38 0-9.756 4.376-9.756 9.756 0 1.724.448 3.407 1.3 4.887l-1.385 5.064 5.18-1.358a9.71 9.71 0 0 0 4.661 1.183c5.38 0 9.756-4.376 9.756-9.756 0-5.38-4.376-9.756-9.756-9.756zm5.836 13.882c-.24.675-1.2 1.238-1.65 1.294-.45.056-.9.281-2.925-.562-2.475-1.013-4.05-3.544-4.163-3.713-.112-.169-.956-1.275-.956-2.419 0-1.144.562-1.706.844-1.988.281-.281.562-.338.788-.338.225 0 .45 0 .619.011.18.011.416-.079.652.484.24.574.844 2.059.911 2.205.068.146.112.315.011.506-.1.191-.157.315-.315.495-.157.18-.33.405-.472.54-.157.146-.326.304-.135.63.191.326.854 1.406 1.834 2.284.979.878 1.811 1.148 2.137 1.283.326.135.517.112.709-.112.191-.225.844-.979 1.069-1.316.225-.338.45-.281.765-.169.315.112 2.003.944 2.34 1.112.338.169.562.247.641.382.079.135.079.787-.161 1.463z" />
            </svg>
            <span className="absolute left-14 bg-slate-900 text-white text-xs font-semibold px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow whitespace-nowrap pointer-events-none">
              WhatsApp Us
            </span>
          </a>

          {/* Scroll to Top (Right Side, above Chatbot toggler) */}
          <AnimatePresence>
            {showScrollTop && (
              <motion.button
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                onClick={scrollToTop}
                className="fixed bottom-24 left-6 z-[90] p-4 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 rounded-full shadow-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                aria-label="Scroll to top"
              >
                <ArrowUp className="h-5 w-5" />
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      )}
    </>
  );
}
