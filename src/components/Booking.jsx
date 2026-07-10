import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Clock, User, Phone, Mail, FileText, CheckCircle, X, Sparkles } from 'lucide-react';

export default function Booking() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    date: '',
    time: '',
    treatment: '',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [showSuccess, setShowSuccess] = useState(false);

  const treatments = [
    'General Dentistry Consultation',
    'Teeth Cleaning & Scaling',
    'Root Canal Treatment',
    'Dental Implants',
    'Tooth Extraction / Wisdom Tooth Surgery',
    'Teeth Whitening',
    'Pediatric Dental Consultation',
    'Braces & Aligners',
    'Cosmetic Smile Makeover',
    'Emergency Dental Care'
  ];

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^\+?[0-9\s-]{8,15}$/.test(formData.phone)) {
      newErrors.phone = 'Please enter a valid phone number';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(formData.email)) {
      newErrors.email = 'Invalid email address';
    }

    if (!formData.date) newErrors.date = 'Preferred date is required';
    if (!formData.time) newErrors.time = 'Preferred time slot is required';
    if (!formData.treatment) newErrors.treatment = 'Please select a treatment';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      setShowSuccess(true);
    }
  };

  const closePopup = () => {
    setShowSuccess(false);
    setFormData({
      name: '',
      phone: '',
      email: '',
      date: '',
      time: '',
      treatment: '',
      message: ''
    });
  };

  return (
    <section id="booking" className="py-24 bg-white dark:bg-slate-950 relative overflow-hidden">
      {/* Decorative Blur Spheres */}
      <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-base font-semibold tracking-wider text-blue-600 dark:text-blue-400 uppercase">
            Book Appointment
          </h2>
          <p className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white font-display">
            Schedule Your Smile Consultation Online
          </p>
          <div className="mt-4 h-1 w-20 bg-blue-600 mx-auto rounded-full" />
        </div>

        {/* Form Container Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          {/* Left Column: Form Info */}
          <div className="lg:col-span-5 flex flex-col justify-between p-8 rounded-3xl glass-card border border-slate-200/50 dark:border-slate-800 text-left">
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white font-display flex items-center gap-2">
                <Sparkles className="h-6 w-6 text-blue-600" />
                Quick & Easy Scheduling
              </h3>
              <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
                Fill out the booking form to request an appointment. Our clinical coordinator will call you within 15-30 minutes to confirm your slot.
              </p>

              <div className="space-y-4 pt-4">
                <div className="flex gap-4">
                  <div className="p-3 bg-blue-500/10 text-blue-600 dark:text-blue-400 rounded-2xl h-fit">
                    <CheckCircle className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white text-sm">Flexible Slots</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Pick any morning or evening clinical timings that suit you.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="p-3 bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 rounded-2xl h-fit">
                    <CheckCircle className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white text-sm">Priority Confirmation</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Online requests get fast clinical response and slot booking.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="p-3 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 rounded-2xl h-fit">
                    <CheckCircle className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white text-sm">24/7 Digital Assistant</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Use our Dental AI Chatbot at the bottom right to verify timings or learn about procedures.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-200/50 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400">
              * Note: Online bookings must be scheduled at least 24 hours in advance. For emergency cases, please call us directly.
            </div>
          </div>

          {/* Right Column: Interactive Booking Form */}
          <div className="lg:col-span-7">
            <form onSubmit={handleSubmit} className="p-8 rounded-3xl glass-card border border-slate-200/50 dark:border-slate-800 shadow-xl space-y-6 text-left">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Name */}
                <div className="space-y-1.5">
                  <label htmlFor="name" className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                    <User className="h-3.5 w-3.5" /> Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-xl border bg-slate-50/50 dark:bg-slate-900/50 text-slate-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all ${
                      errors.name ? 'border-rose-500' : 'border-slate-200 dark:border-slate-800'
                    }`}
                    placeholder="Enter your name"
                  />
                  {errors.name && <p className="text-xs text-rose-500 font-semibold">{errors.name}</p>}
                </div>

                {/* Phone */}
                <div className="space-y-1.5">
                  <label htmlFor="phone" className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                    <Phone className="h-3.5 w-3.5" /> Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-xl border bg-slate-50/50 dark:bg-slate-900/50 text-slate-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all ${
                      errors.phone ? 'border-rose-500' : 'border-slate-200 dark:border-slate-800'
                    }`}
                    placeholder="e.g. +91 98765 43210"
                  />
                  {errors.phone && <p className="text-xs text-rose-500 font-semibold">{errors.phone}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Email */}
                <div className="space-y-1.5">
                  <label htmlFor="email" className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                    <Mail className="h-3.5 w-3.5" /> Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-xl border bg-slate-50/50 dark:bg-slate-900/50 text-slate-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all ${
                      errors.email ? 'border-rose-500' : 'border-slate-200 dark:border-slate-800'
                    }`}
                    placeholder="yourname@domain.com"
                  />
                  {errors.email && <p className="text-xs text-rose-500 font-semibold">{errors.email}</p>}
                </div>

                {/* Treatment Selection */}
                <div className="space-y-1.5">
                  <label htmlFor="treatment" className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                    <FileText className="h-3.5 w-3.5" /> Desired Treatment
                  </label>
                  <select
                    id="treatment"
                    name="treatment"
                    value={formData.treatment}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-xl border bg-slate-50/50 dark:bg-slate-900/50 text-slate-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all ${
                      errors.treatment ? 'border-rose-500' : 'border-slate-200 dark:border-slate-800'
                    }`}
                  >
                    <option value="">Select Treatment...</option>
                    {treatments.map((t, index) => (
                      <option key={index} value={t}>{t}</option>
                    ))}
                  </select>
                  {errors.treatment && <p className="text-xs text-rose-500 font-semibold">{errors.treatment}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Preferred Date */}
                <div className="space-y-1.5">
                  <label htmlFor="date" className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5" /> Preferred Date
                  </label>
                  <input
                    type="date"
                    id="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    min={new Date().toISOString().split('T')[0]}
                    className={`w-full px-4 py-3 rounded-xl border bg-slate-50/50 dark:bg-slate-900/50 text-slate-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all ${
                      errors.date ? 'border-rose-500' : 'border-slate-200 dark:border-slate-800'
                    }`}
                  />
                  {errors.date && <p className="text-xs text-rose-500 font-semibold">{errors.date}</p>}
                </div>

                {/* Preferred Time Slot */}
                <div className="space-y-1.5">
                  <label htmlFor="time" className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5" /> Preferred Time
                  </label>
                  <select
                    id="time"
                    name="time"
                    value={formData.time}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-xl border bg-slate-50/50 dark:bg-slate-900/50 text-slate-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all ${
                      errors.time ? 'border-rose-500' : 'border-slate-200 dark:border-slate-800'
                    }`}
                  >
                    <option value="">Select Time Slot...</option>
                    <option value="Morning (09:30 AM - 11:30 AM)">Morning (09:30 AM - 11:30 AM)</option>
                    <option value="Mid-day (11:30 AM - 01:30 PM)">Mid-day (11:30 AM - 01:30 PM)</option>
                    <option value="Evening (04:30 PM - 06:30 PM)">Evening (04:30 PM - 06:30 PM)</option>
                    <option value="Late Evening (06:30 PM - 08:30 PM)">Late Evening (06:30 PM - 08:30 PM)</option>
                  </select>
                  {errors.time && <p className="text-xs text-rose-500 font-semibold">{errors.time}</p>}
                </div>
              </div>

              {/* Message */}
              <div className="space-y-1.5">
                <label htmlFor="message" className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                  Message / Special Notes
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="3"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 text-slate-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
                  placeholder="Tell us about any specific pain, dental history, or requests (optional)"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full py-4 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold rounded-2xl shadow-xl shadow-blue-500/20 hover:shadow-blue-500/30 transition-all duration-300 transform active:scale-[0.98]"
              >
                Schedule Appointment Now
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Success Dialog Modal */}
      <AnimatePresence>
        {showSuccess && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closePopup}
              className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm"
            />

            {/* Popup Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-lg p-8 rounded-3xl glass-card border border-white/20 shadow-2xl text-center z-10 overflow-hidden"
            >
              <button
                onClick={closePopup}
                className="absolute top-4 right-4 p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors"
                aria-label="Close dialog"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 mb-6">
                <CheckCircle className="h-10 w-10" />
              </div>

              <h3 className="text-2xl font-bold font-display text-slate-900 dark:text-white mb-2">
                Request Submitted!
              </h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">
                Thank you, <span className="font-semibold text-slate-900 dark:text-white">{formData.name}</span>. Your dental appointment request has been logged successfully.
              </p>

              {/* Summary Block */}
              <div className="bg-slate-50 dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/50 dark:border-slate-800 text-left space-y-3 mb-6 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-400">Treatment:</span>
                  <span className="font-semibold text-slate-800 dark:text-slate-200 text-right">{formData.treatment}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Preferred Date:</span>
                  <span className="font-semibold text-slate-800 dark:text-slate-200">{formData.date}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Time Slot:</span>
                  <span className="font-semibold text-slate-800 dark:text-slate-200">{formData.time}</span>
                </div>
                <div className="flex justify-between border-t border-slate-200/40 dark:border-slate-800/40 pt-2.5">
                  <span className="text-slate-400">Phone Contact:</span>
                  <span className="font-semibold text-blue-600 dark:text-blue-400">{formData.phone}</span>
                </div>
              </div>

              <p className="text-xs text-slate-400 dark:text-slate-500 mb-6">
                Our clinical desk will call you shortly to confirm the surgeon's availability and finalize the slot.
              </p>

              <button
                onClick={closePopup}
                className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-lg shadow-blue-500/20 transition-all duration-300"
              >
                Okay, Perfect!
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
