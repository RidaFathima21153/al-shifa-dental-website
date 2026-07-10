import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Send, Stethoscope, Key, HelpCircle, Bot, AlertTriangle } from 'lucide-react';

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      sender: 'bot',
      text: 'Hello! Welcome to Al Shifa Dental Care. I am your Dental AI Assistant. How can I help you today?',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [apiKey, setApiKey] = useState(() => localStorage.getItem('al_shifa_gemini_key') || '');
  const [showKeyPanel, setShowKeyPanel] = useState(false);
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const saveApiKey = (key) => {
    setApiKey(key);
    localStorage.setItem('al_shifa_gemini_key', key);
    setShowKeyPanel(false);
  };

  const clearApiKey = () => {
    setApiKey('');
    localStorage.removeItem('al_shifa_gemini_key');
  };

  const suggestionChips = [
    'Clinic Timings',
    'How to Book Appointment',
    'Dental Care Tips',
    'Emergency Advice',
    'Root Canal Treatment Info'
  ];

  // Smart Offline Fallback QA Engine
  const getOfflineResponse = (query) => {
    const q = query.toLowerCase();
    
    if (q.includes('timing') || q.includes('time') || q.includes('open') || q.includes('close') || q.includes('sunday')) {
      return `Our clinic timings are:\n• Monday - Saturday: 09:00 AM - 08:30 PM\n• Sunday: 10:00 AM - 02:00 PM\nFor absolute dental emergencies, we have surgical desks on standby 24/7.`;
    }
    
    if (q.includes('book') || q.includes('appoint') || q.includes('schedule') || q.includes('visit') || q.includes('doctor')) {
      return `Booking is simple! You can fill out our online "Book Appointment" form on this page, and our team will call you within 15-30 minutes. Alternatively, call us at +1 234 567 890.`;
    }
    
    if (q.includes('tip') || q.includes('hygiene') || q.includes('brush') || q.includes('floss') || q.includes('care')) {
      return `Here are some essential dental care tips from Dr. Faisal:\n1. Brush twice a day with fluoride toothpaste.\n2. Floss daily to remove plaque from tight spaces.\n3. Clean your tongue to prevent bacteria growth.\n4. Avoid sugary snacks and drinks, especially at night.\n5. Visit Al Shifa every 6 months for checkups.`;
    }

    if (q.includes('emergency') || q.includes('pain') || q.includes('ache') || q.includes('blood') || q.includes('accident') || q.includes('broken')) {
      return `⚠️ DISCLAIMER: I am an AI assistant, not a human doctor. If you are experiencing a severe dental emergency, please call our 24/7 emergency hotline at +1 234 567 890 or visit the nearest clinic immediately.\n\nFirst aid tips:\n• For severe pain: Rinse with warm salt water and apply a cold compress to the cheek.\n• For a knocked-out tooth: Keep it moist in milk or saliva and reach us within 1 hour.`;
    }

    if (q.includes('root canal') || q.includes('rct') || q.includes('treatment') || q.includes('service') || q.includes('implant') || q.includes('whitening') || q.includes('braces')) {
      return `We provide advanced, modern treatments including:\n• Root Canal (pain-free endodontics)\n• Dental Implants (permanent crowns)\n• Clear Aligners & Braces\n• Laser Whitening & Cleaning\n• Cosmetic Smile Designing\nFirst consult is free for online bookings. Which treatment would you like to explore?`;
    }

    return `I am here to assist you with Al Shifa Dental Care services, clinic timings, appointment booking guide, general dental tips, and emergency disclaimers. Could you please specify your query?`;
  };

  const handleSend = async (textToSend) => {
    if (!textToSend.trim()) return;

    const userMessage = {
      sender: 'user',
      text: textToSend,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputText('');
    setIsTyping(true);

    // AI API Call vs Local Fallback
    if (apiKey.trim()) {
      try {
        const systemPrompt = `You are a helpful, professional, and friendly Dental Assistant AI for "Al Shifa Dental Care". 
Our details:
- Chief Surgeon: Dr. Faisal K.P (BDS, MDS).
- Timings: Mon-Sat 9 AM - 8:30 PM, Sun 10 AM - 2 PM.
- Location: Ground Floor, Premium Medical Tower, Main Road, Calicut, Kerala.
- Booking: Online form on the page, or call +1 234 567 890.
- Safety: If the user asks about severe pain, bleeding, or emergencies, ALWAYS output a disclaimer that you are an AI assistant and they should contact our 24/7 hotline or a doctor immediately.
- Scope: Answer dental, oral hygiene, scheduling, and clinic treatment questions. Keep answers concise.`;

        const response = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              contents: [
                {
                  role: 'user',
                  parts: [
                    {
                      text: `${systemPrompt}\n\nUser Question: ${textToSend}\nAssistant:`
                    }
                  ]
                }
              ]
            })
          }
        );

        if (!response.ok) {
          throw new Error('API request failed');
        }

        const data = await response.json();
        const responseText = data.candidates?.[0]?.content?.parts?.[0]?.text || 'No response generated.';
        
        setIsTyping(false);
        setMessages((prev) => [
          ...prev,
          {
            sender: 'bot',
            text: responseText,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
          }
        ]);
      } catch (error) {
        console.error('Gemini API Error, falling back to local:', error);
        // Fallback on error
        setTimeout(() => {
          setIsTyping(false);
          setMessages((prev) => [
            ...prev,
            {
              sender: 'bot',
              text: `(API connection error. Running offline fallback)\n\n${getOfflineResponse(textToSend)}`,
              time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            }
          ]);
        }, 1000);
      }
    } else {
      // Local simulated response with short typing delay
      setTimeout(() => {
        setIsTyping(false);
        setMessages((prev) => [
          ...prev,
          {
            sender: 'bot',
            text: getOfflineResponse(textToSend),
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
          }
        ]);
      }, 1000);
    }
  };

  return (
    <>
      {/* Floating Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-[90] p-4 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-all duration-300"
        aria-label="Toggle Dental AI Assistant"
      >
        {isOpen ? <X className="h-6 w-6" /> : <MessageSquare className="h-6 w-6" />}
      </button>

      {/* Chat Window Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 50 }}
            className="fixed bottom-24 right-6 w-[360px] sm:w-[380px] h-[520px] rounded-3xl glass shadow-2xl border border-slate-200/60 dark:border-slate-800/80 z-[90] flex flex-col overflow-hidden text-left"
          >
            {/* Header bar */}
            <div className="p-4 bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 text-white flex items-center justify-between shadow">
              <div className="flex items-center gap-2">
                <div className="p-2 bg-white/20 rounded-xl flex items-center justify-center">
                  <Bot className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm leading-tight font-display">Dental AI Assistant</h4>
                  <span className="text-[10px] text-slate-100 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-ping" />
                    Online & Ready
                  </span>
                </div>
              </div>

              {/* API Configuration Button */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setShowKeyPanel(!showKeyPanel)}
                  className={`p-1.5 rounded-lg hover:bg-white/10 transition-colors ${
                    apiKey ? 'text-yellow-300' : 'text-slate-100'
                  }`}
                  title="Configure Gemini API Key"
                >
                  <Key className="h-4.5 w-4.5" />
                </button>
                <button onClick={() => setIsOpen(false)} className="p-1.5 rounded-lg hover:bg-white/10 transition-colors">
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Content Body Area */}
            <div className="flex-grow p-4 overflow-y-auto space-y-4 bg-slate-50/50 dark:bg-slate-900/50 relative">
              {/* API Key Panel Overlay */}
              <AnimatePresence>
                {showKeyPanel && (
                  <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="absolute inset-x-0 top-0 p-4 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 shadow-md z-20 space-y-3"
                  >
                    <div className="flex items-start gap-2.5 text-xs text-slate-500">
                      <HelpCircle className="h-4.5 w-4.5 shrink-0 text-blue-600" />
                      <span>
                        Enter your Gemini API key to activate full Gemini 2.5 Flash capabilities. Without it, the assistant uses our rules-based dental FAQ engine.
                      </span>
                    </div>
                    <div className="flex gap-2">
                      <input
                        type="password"
                        placeholder="Paste Gemini API Key"
                        defaultValue={apiKey}
                        id="key-input"
                        className="flex-grow px-3 py-2 text-xs border border-slate-200 dark:border-slate-800 rounded-lg bg-slate-50 dark:bg-slate-950 focus:outline-none focus:ring-1 focus:ring-blue-500"
                      />
                      <button
                        onClick={() => {
                          const val = document.getElementById('key-input').value;
                          saveApiKey(val);
                        }}
                        className="px-3 py-2 bg-blue-600 text-white rounded-lg text-xs font-bold hover:bg-blue-700"
                      >
                        Save
                      </button>
                    </div>
                    {apiKey && (
                      <button
                        onClick={clearApiKey}
                        className="text-[10px] text-rose-500 font-bold hover:underline"
                      >
                        Delete Stored Key
                      </button>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Chat Messages */}
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] p-3.5 rounded-2xl text-sm shadow-sm leading-relaxed ${
                      msg.sender === 'user'
                        ? 'bg-blue-600 text-white rounded-tr-none'
                        : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 rounded-tl-none border border-slate-200/50 dark:border-slate-700/50'
                    }`}
                  >
                    {/* Render newlines */}
                    <div className="whitespace-pre-line">{msg.text}</div>
                    <span
                      className={`block text-[10px] text-right mt-1.5 font-light ${
                        msg.sender === 'user' ? 'text-slate-100' : 'text-slate-400'
                      }`}
                    >
                      {msg.time}
                    </span>
                  </div>
                </div>
              ))}

              {/* Typing Indicator */}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="p-3.5 rounded-2xl bg-white dark:bg-slate-800 text-slate-400 rounded-tl-none border border-slate-200/50 dark:border-slate-700/50 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-slate-400 dark:bg-slate-500 rounded-full animate-bounce [animation-delay:-0.3s]" />
                    <span className="w-1.5 h-1.5 bg-slate-400 dark:bg-slate-500 rounded-full animate-bounce [animation-delay:-0.15s]" />
                    <span className="w-1.5 h-1.5 bg-slate-400 dark:bg-slate-500 rounded-full animate-bounce" />
                  </div>
                </div>
              )}

              <div ref={chatEndRef} />
            </div>

            {/* suggestion chips for ease of use */}
            <div className="px-4 py-2 border-t border-slate-100 dark:border-slate-800 overflow-x-auto whitespace-nowrap flex gap-2 scrollbar-none bg-white dark:bg-slate-950">
              {suggestionChips.map((chip, index) => (
                <button
                  key={index}
                  onClick={() => handleSend(chip)}
                  className="px-3 py-1.5 bg-slate-100 dark:bg-slate-800 hover:bg-blue-50 dark:hover:bg-blue-900/10 hover:text-blue-600 dark:hover:text-blue-400 rounded-full text-xs font-semibold text-slate-600 dark:text-slate-300 border border-slate-200/30 dark:border-slate-700/30 transition-colors"
                >
                  {chip}
                </button>
              ))}
            </div>

            {/* Input message form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend(inputText);
              }}
              className="p-3 bg-white dark:bg-slate-950 border-t border-slate-100 dark:border-slate-800/80 flex gap-2 items-center"
            >
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Ask about dental care, timings..."
                className="flex-grow px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-slate-950 dark:text-white focus:outline-none focus:ring-1 focus:ring-blue-500 text-sm"
              />
              <button
                type="submit"
                className="p-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 shadow-md hover:scale-105 active:scale-95 transition-all"
                aria-label="Send message"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
