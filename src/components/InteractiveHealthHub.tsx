import React from 'react';
import { Heart, Activity } from 'lucide-react';

interface InteractiveHealthHubProps {
  lang: 'ar' | 'fr' | 'en';
  isRTL: boolean;
}

export default function InteractiveHealthHub({ lang, isRTL }: InteractiveHealthHubProps) {
  return (
    <div className="w-full relative aspect-[4/3] flex items-center justify-center select-none pointer-events-none">
      
      {/* 1. BACKGROUND ALGERIA DIGITAL MAP & GLOWING NETWORK MESH */}
      <div className="absolute inset-0 z-0 flex items-center justify-center opacity-90 dark:opacity-75">
        <svg className="w-full h-full text-blue-500/20 dark:text-blue-400/10" viewBox="0 0 500 400" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Digital matrix grid */}
          <pattern id="conceptGrid" width="20" height="20" patternUnits="userSpaceOnUse">
            <line x1="0" y1="0" x2="20" y2="0" stroke="currentColor" strokeWidth="0.5" strokeOpacity="1" />
            <line x1="0" y1="0" x2="0" y2="20" stroke="currentColor" strokeWidth="0.5" strokeOpacity="1" />
          </pattern>
          <rect width="500" height="400" fill="url(#conceptGrid)" />
          
          {/* Map of Algeria Silhouette (Centered and scaled nicely for 500x400) */}
          <path 
            d="M260,50 L285,58 L300,75 L320,90 L335,115 L340,145 L325,175 L310,215 L270,270 L240,295 L220,285 L200,260 L180,230 L165,205 L160,175 L175,145 L190,130 L205,105 Q225,75 235,50 Z" 
            fill="url(#algeriaGrad)" 
            stroke="url(#mapBorderGrad)" 
            strokeWidth="2.5"
            strokeDasharray="6 4"
            className="animate-pulse"
            style={{ animationDuration: '4s' }}
          />
          
          {/* Glowing City Nodes & Connecting Rings */}
          {/* Algiers (North Central) */}
          <circle cx="260" cy="50" r="10" fill="#3b82f6" fillOpacity="0.15" className="animate-ping" style={{ animationDuration: '3s' }} />
          <circle cx="260" cy="50" r="4.5" fill="#3b82f6" />
          
          {/* Oran (North West) */}
          <circle cx="205" cy="105" r="8" fill="#3b82f6" fillOpacity="0.15" className="animate-ping" style={{ animationDuration: '4s' }} />
          <circle cx="205" cy="105" r="3.5" fill="#2563eb" />
          
          {/* Constantine (North East) */}
          <circle cx="315" cy="85" r="8" fill="#3b82f6" fillOpacity="0.15" className="animate-ping" style={{ animationDuration: '3.5s' }} />
          <circle cx="315" cy="85" r="3.5" fill="#2563eb" />
          
          {/* Ghardaia (Center) */}
          <circle cx="265" cy="155" r="9" fill="#14b8a6" fillOpacity="0.15" className="animate-ping" style={{ animationDuration: '4.5s' }} />
          <circle cx="265" cy="155" r="4" fill="#0d9488" />
          
          {/* Bechar (West) */}
          <circle cx="180" cy="230" r="7" fill="#3b82f6" fillOpacity="0.1" />
          <circle cx="180" cy="230" r="3" fill="#3b82f6" />
          
          {/* Ouargla (East) */}
          <circle cx="310" cy="215" r="7" fill="#3b82f6" fillOpacity="0.1" />
          <circle cx="310" cy="215" r="3" fill="#3b82f6" />
          
          {/* Tamanghasset (South) */}
          <circle cx="240" cy="290" r="9" fill="#3b82f6" fillOpacity="0.15" className="animate-ping" style={{ animationDuration: '5s' }} />
          <circle cx="240" cy="290" r="3.5" fill="#3b82f6" />

          {/* Network Connection Lines (Star shape with Ghardaia at the center) */}
          <line x1="260" y1="50" x2="265" y2="155" stroke="url(#lineGradBlue)" strokeWidth="1.5" strokeDasharray="3 3 shrink-0" />
          <line x1="205" y1="105" x2="265" y2="155" stroke="url(#lineGradBlue)" strokeWidth="1.5" strokeDasharray="3 3" />
          <line x1="315" y1="85" x2="265" y2="155" stroke="url(#lineGradBlue)" strokeWidth="1.5" strokeDasharray="3 3" />
          <line x1="180" y1="230" x2="265" y2="155" stroke="url(#lineGradTeal)" strokeWidth="1.5" strokeDasharray="3 3" />
          <line x1="310" y1="215" x2="265" y2="155" stroke="url(#lineGradTeal)" strokeWidth="1.5" strokeDasharray="3 3" />
          <line x1="240" y1="290" x2="265" y2="155" stroke="url(#lineGradBlue)" strokeWidth="1.5" strokeDasharray="3 3" />

          <defs>
            <linearGradient id="algeriaGrad" x1="160" y1="50" x2="340" y2="295" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#2563eb" stopOpacity="0.12" />
              <stop offset="50%" stopColor="#0d9488" stopOpacity="0.08" />
              <stop offset="100%" stopColor="#1e293b" stopOpacity="0.02" />
            </linearGradient>
            <linearGradient id="mapBorderGrad" x1="160" y1="50" x2="340" y2="295" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.6" />
              <stop offset="50%" stopColor="#14b8a6" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#60a5fa" stopOpacity="0.2" />
            </linearGradient>
            <linearGradient id="lineGradBlue" x1="200" y1="50" x2="300" y2="250" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#60a5fa" stopOpacity="0.1" />
            </linearGradient>
            <linearGradient id="lineGradTeal" x1="180" y1="150" x2="310" y2="230" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#14b8a6" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#2dd4bf" stopOpacity="0.1" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* 2. FOREGROUND ILLUSTRATION ELEMENTS (DOCTOR, SMARTPHONE, PATIENT) */}
      <div className="absolute inset-0 z-10 flex items-center justify-between px-6 sm:px-12 w-full">
        
        {/* LEFTSIDE: Friendly Doctor Drawing */}
        <div className="flex flex-col items-center gap-2 transform hover:scale-105 transition-transform duration-300 w-[28%]">
          <div className="relative w-18 h-18 sm:w-24 sm:h-24 flex items-center justify-center rounded-full bg-gradient-to-tr from-blue-600 via-indigo-650 to-indigo-700 border-4 border-white dark:border-slate-800 shadow-xl overflow-hidden">
            <svg className="w-full h-full text-slate-100" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Doctor background glow */}
              <circle cx="32" cy="32" r="32" fill="#3b82f6" fillOpacity="0.1" />
              {/* doctor white coat */}
              <path d="M10,58 C10,43 20,38 32,38 C44,38 54,43 54,58 Z" fill="#ffffff" />
              <path d="M20,38 L32,46 L44,38 L32,38 Z" fill="#e2e8f0" />
              <path d="M25,38 L32,50 L39,38 Z" fill="#2563eb" /> {/* tie */}
              {/* stethoscope */}
              <path d="M24,38 Q32,48 40,38" stroke="#64748b" strokeWidth="2" fill="none" />
              {/* head */}
              <circle cx="32" cy="23" r="11" fill="#ffedd5" />
              {/* glasses */}
              <rect x="22" y="21" width="8" height="5" rx="2" stroke="#1e293b" strokeWidth="1.5" fill="none" />
              <rect x="34" y="21" width="8" height="5" rx="2" stroke="#1e293b" strokeWidth="1.5" fill="none" />
              <line x1="30" y1="23" x2="34" y2="23" stroke="#1e293b" strokeWidth="1.5" />
              {/* hair */}
              <path d="M21,20 C21,12 43,12 43,20 C43,20 21,15 21,20 Z" fill="#334155" />
              {/* smile */}
              <path d="M29,29 Q32,31 35,29" stroke="#1e293b" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            <span className="absolute bottom-1 right-1 w-3.5 h-3.5 bg-emerald-500 rounded-full border-2 border-white dark:border-slate-800 animate-pulse" />
          </div>
          <div className="bg-white/80 dark:bg-slate-900/90 border border-blue-500/10 dark:border-blue-400/20 backdrop-blur-md px-3 py-1 rounded-full shadow-md text-center">
            <span className="text-[10px] sm:text-xs font-black text-slate-800 dark:text-blue-300 block font-arabic leading-none">
              {lang === 'ar' ? 'طبيب جزائري' : lang === 'fr' ? 'Médecin' : 'Physician'}
            </span>
          </div>
        </div>

        {/* MIDSECTION: Giant Smartphone Connection */}
        <div className="flex flex-col items-center gap-2 w-[32%] transform -translate-y-2">
          <div className="relative w-20 h-32 sm:w-24 sm:h-40 bg-slate-950 rounded-2xl border-4 border-slate-800 shadow-2xl flex flex-col items-center justify-start p-1.5 overflow-hidden">
            {/* Phone Screen App Content */}
            <div className="w-full h-full rounded-xl bg-gradient-to-b from-slate-900 via-slate-950 to-slate-950 flex flex-col items-center justify-between p-1.5 border border-slate-900/50">
              
              {/* Mini signal bar */}
              <div className="w-full flex justify-between items-center text-[6px] text-slate-500 font-mono px-0.5">
                <span>ATHLA 5G</span>
                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
              </div>
              
              {/* Dynamic Health Monitor graphics on smartphone screen */}
              <div className="my-auto flex flex-col items-center relative gap-1">
                <Heart className="w-8 h-8 text-red-500 animate-bounce fill-red-500/20" />
                <div className="flex items-center gap-1 bg-red-500/5 px-2 py-0.5 rounded-full border border-red-500/20">
                  <Activity className="w-3 h-3 text-red-400 animate-pulse" />
                  <span className="text-[7px] font-mono font-bold text-red-400">76 BPM</span>
                </div>
                <div className="text-[8px] font-mono text-blue-400 font-black tracking-tight mt-1">
                  ATHLA SMART
                </div>
              </div>

              {/* Speaker Indicator */}
              <div className="w-8 h-1 bg-slate-800 rounded-full mx-auto" />
            </div>

            {/* Top sensor notch */}
            <div className="absolute top-1 w-6 h-1 bg-slate-800 rounded-full" />
          </div>
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-3 py-1 rounded-full shadow-md text-center">
            <span className="text-[9px] sm:text-[10px] font-black uppercase tracking-wider block leading-none">
              ATHLA APP
            </span>
          </div>
        </div>

        {/* RIGHTSIDE: Smiling Patient Drawing */}
        <div className="flex flex-col items-center gap-2 transform hover:scale-105 transition-transform duration-300 w-[28%]">
          <div className="relative w-18 h-18 sm:w-24 sm:h-24 flex items-center justify-center rounded-full bg-gradient-to-tr from-teal-500 via-emerald-600 to-emerald-700 border-4 border-white dark:border-slate-800 shadow-xl overflow-hidden">
            <svg className="w-full h-full text-slate-100" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Patient background glow */}
              <circle cx="32" cy="32" r="32" fill="#14b8a6" fillOpacity="0.1" />
              {/* patient clothes */}
              <path d="M10,58 C10,43 20,38 32,38 C44,38 54,43 54,58 Z" fill="#0d9488" />
              <path d="M20,58 L32,46 L44,58 Z" fill="#14b8a6" /> {/* jacket collar */}
              {/* head */}
              <circle cx="32" cy="23" r="11" fill="#fbcfe8" />
              {/* glasses */}
              <circle cx="27" cy="23" r="3.5" stroke="#111827" strokeWidth="1.5" fill="none" />
              <circle cx="37" cy="23" r="3.5" stroke="#111827" strokeWidth="1.5" fill="none" />
              <line x1="30.5" y1="23" x2="33.5" y2="23" stroke="#111827" strokeWidth="1.5" />
              {/* head scarf / headwear/ hair */}
              <path d="M 21,22.5 C 20,12 44,12 43,22.5 Z" fill="#0f172a" />
              {/* smile */}
              <path d="M28,30 Q32,33 36,30" stroke="#1e293b" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            <span className="absolute bottom-1 left-1 w-3.5 h-3.5 bg-blue-500 rounded-full border-2 border-white dark:border-slate-800 animate-pulse" />
          </div>
          <div className="bg-white/80 dark:bg-slate-900/90 border border-teal-500/10 dark:border-teal-400/20 backdrop-blur-md px-3 py-1 rounded-full shadow-md text-center">
            <span className="text-[10px] sm:text-xs font-black text-slate-800 dark:text-teal-300 block font-arabic leading-none">
              {lang === 'ar' ? 'المستشير' : lang === 'fr' ? 'Patient' : 'Consultant'}
            </span>
          </div>
        </div>

      </div>

      {/* 3. DYNAMIC GLOWING ANIMATED BEAMS CONNECTING THEM */}
      <div className="absolute inset-0 z-5 pointer-events-none select-none">
        <svg className="w-full h-full" viewBox="0 0 500 400" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Doctor (aprox X=120) to Phone (aprox X=250) track */}
          <path 
            d="M 140,200 Q 195,140 250,180" 
            stroke="#3b82f6" 
            strokeWidth="3.5" 
            strokeDasharray="6 6"
            className="opacity-40 animate-[dashEffect_2s_linear_infinite]"
          />
          <path 
            d="M 140,200 Q 195,140 250,180" 
            stroke="#60a5fa" 
            strokeWidth="4" 
            strokeLinecap="round"
            strokeDasharray="10 30"
            className="animate-[dashEffect_1.2s_linear_infinite]"
          />

          {/* Patient (aprox X=380) to Phone (aprox X=250) track */}
          <path 
            d="M 360,200 Q 305,140 250,180" 
            stroke="#14b8a6" 
            strokeWidth="3.5" 
            strokeDasharray="6 6"
            className="opacity-40 animate-[dashEffect_2s_linear_infinite]"
            style={{ animationDirection: 'reverse' }}
          />
          <path 
            d="M 360,200 Q 305,140 250,180" 
            stroke="#2dd4bf" 
            strokeWidth="4" 
            strokeLinecap="round"
            strokeDasharray="10 30"
            className="animate-[dashEffect_1.2s_linear_infinite]"
            style={{ animationDirection: 'reverse' }}
          />
        </svg>
      </div>

      {/* Dynamic Keyframes for the beam dash lights */}
      <style>{`
        @keyframes dashEffect {
          to {
            stroke-dashoffset: -40;
          }
        }
      `}</style>
      
    </div>
  );
}
