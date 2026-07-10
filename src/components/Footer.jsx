import React from 'react';
import { Stethoscope, Heart } from 'lucide-react';

export default function Footer() {
  const handleQuickScroll = (e, id) => {
    e.preventDefault();
    const element = document.querySelector(id);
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
    <footer className="bg-slate-900 text-slate-400 pt-16 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Logo & About */}
          <div className="space-y-4 text-left">
            <div className="flex items-center gap-2 cursor-pointer" onClick={(e) => handleQuickScroll(e, '#home')}>
              <div className="p-2 bg-blue-600 text-white rounded-lg flex items-center justify-center">
                <Stethoscope className="h-5 w-5" />
              </div>
              <div>
                <span className="text-lg font-bold tracking-tight text-white font-display">
                  AL SHIFA
                </span>
                <span className="block text-[8px] tracking-widest text-slate-500 font-semibold uppercase leading-none mt-0.5">
                  DENTAL CARE
                </span>
              </div>
            </div>
            <p className="text-xs leading-relaxed text-slate-400 pt-2">
              Combining cutting-edge medical technologies with personalized care to restore beautiful smiles safely and comfortably. Your oral health is our lifetime commitment.
            </p>
            {/* Social Icons */}
            <div className="flex items-center gap-4 pt-2">
              <a href="#" className="p-2 rounded-lg bg-slate-800 hover:bg-blue-600 hover:text-white transition-all flex items-center justify-center" aria-label="Facebook">
                <svg className="h-4.5 w-4.5 fill-current" viewBox="0 0 24 24"><path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z"/></svg>
              </a>
              <a href="#" className="p-2 rounded-lg bg-slate-800 hover:bg-sky-500 hover:text-white transition-all flex items-center justify-center" aria-label="Twitter">
                <svg className="h-4.5 w-4.5 fill-current" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
              </a>
              <a href="#" className="p-2 rounded-lg bg-slate-800 hover:bg-pink-600 hover:text-white transition-all flex items-center justify-center" aria-label="Instagram">
                <svg className="h-4.5 w-4.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
              </a>
              <a href="#" className="p-2 rounded-lg bg-slate-800 hover:bg-blue-700 hover:text-white transition-all flex items-center justify-center" aria-label="LinkedIn">
                <svg className="h-4.5 w-4.5 fill-current" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4 text-left">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider font-display">Quick Links</h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <a href="#home" onClick={(e) => handleQuickScroll(e, '#home')} className="hover:text-white transition-colors">Home</a>
              </li>
              <li>
                <a href="#about" onClick={(e) => handleQuickScroll(e, '#about')} className="hover:text-white transition-colors">About Clinic</a>
              </li>
              <li>
                <a href="#services" onClick={(e) => handleQuickScroll(e, '#services')} className="hover:text-white transition-colors">Treatments</a>
              </li>
              <li>
                <a href="#doctor" onClick={(e) => handleQuickScroll(e, '#doctor')} className="hover:text-white transition-colors">Specialist Surgeon</a>
              </li>
              <li>
                <a href="#booking" onClick={(e) => handleQuickScroll(e, '#booking')} className="hover:text-white transition-colors">Book Appointment</a>
              </li>
            </ul>
          </div>

          {/* Treatments list */}
          <div className="space-y-4 text-left">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider font-display">Key Services</h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <a href="#services" onClick={(e) => handleQuickScroll(e, '#services')} className="hover:text-white transition-colors">Dental Implants</a>
              </li>
              <li>
                <a href="#services" onClick={(e) => handleQuickScroll(e, '#services')} className="hover:text-white transition-colors">Root Canal Treatment</a>
              </li>
              <li>
                <a href="#services" onClick={(e) => handleQuickScroll(e, '#services')} className="hover:text-white transition-colors">Pediatric Dentistry</a>
              </li>
              <li>
                <a href="#services" onClick={(e) => handleQuickScroll(e, '#services')} className="hover:text-white transition-colors">Braces & Aligners</a>
              </li>
              <li>
                <a href="#services" onClick={(e) => handleQuickScroll(e, '#services')} className="hover:text-white transition-colors">Cosmetic Dentistry</a>
              </li>
            </ul>
          </div>

          {/* Legal / Info */}
          <div className="space-y-4 text-left text-xs leading-relaxed">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider font-display">Legal & Emergency</h4>
            <p>
              For urgent queries or severe dental pain, please visit our clinic immediately or call our 24/7 helpline at +1 234 567 890.
            </p>
            <div className="pt-2">
              <span className="block text-slate-500 font-semibold">ISO 9001:2015 Accredited</span>
              <span className="block text-slate-500 font-semibold mt-1">Reg No: ALSH-2026-IND</span>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-800/80 pt-8 mt-8 flex flex-col md:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <div className="space-y-1 text-center md:text-left">
            <p>© {new Date().getFullYear()} Al Shifa Dental Care. All rights reserved.</p>
            <p className="text-[11px] text-slate-600 dark:text-slate-500 font-semibold">Demo website designed by Rida Fathima for presentation purposes.</p>
          </div>
          <p className="flex items-center gap-1">
            Made with <Heart className="h-3 w-3 text-rose-500 fill-rose-500" /> for perfect smiles.
          </p>
        </div>
      </div>
    </footer>
  );
}
