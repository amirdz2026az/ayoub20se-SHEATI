import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Stethoscope, 
  Video, 
  Calendar, 
  Search, 
  MapPin, 
  Globe, 
  Menu, 
  X, 
  Heart, 
  ShieldCheck, 
  User, 
  ArrowRight,
  ArrowLeft,
  ChevronDown,
  HeartPulse,
  Syringe,
  Clock,
  Phone,
  Facebook,
  Instagram,
  Linkedin,
  Youtube,
  Sun,
  Moon,
  MessageSquare,
  Database
} from 'lucide-react';
import SignupFlow from './components/SignupFlow';
import LoginFlow from './components/LoginFlow';
import PatientDashboard from './components/PatientDashboard';
import TermsAndConditions from './components/TermsAndConditions';
import PrivacyPolicy from './components/PrivacyPolicy';
import DoctorDashboard from './components/DoctorDashboard';
import AboutUs from './components/AboutUs';
import Services from './components/Services';
import ContactUs from './components/ContactUs';
import InteractiveHealthHub from './components/InteractiveHealthHub';
import DatabaseExplorer from './components/DatabaseExplorer';
import { DICT, Lang } from './lib/i18n';
import { NEW_MUNICIPALITIES } from './data/municipalities';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { auth, db } from './lib/firebase';

const WhatsappIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
  </svg>
);

const WILAYAS = [
  "01 - أدرار", "02 - الشلف", "03 - الأغواط", "04 - أم البواقي", "05 - باتنة", "06 - بجاية",
  "07 - بسكرة", "08 - بشار", "09 - البليدة", "10 - البويرة", "11 - تمنراست", "12 - تبسة",
  "13 - تلمسان", "14 - تيارت", "15 - تيزي وزو", "16 - الجزائر", "17 - الجلفة", "18 - جيجل",
  "19 - سطيف", "20 - سعيدة", "21 - سكيكدة", "22 - سيدي بلعباس", "23 - عنابة", "24 - قالمة",
  "25 - قسنطينة", "26 - المدية", "27 - مستغانم", "28 - المسيلة", "29 - معسكر", "30 - ورقلة",
  "31 - وهران", "32 - البيض", "33 - إليزي", "34 - برج بوعريريج", "35 - بومرداس", "36 - الطارف",
  "37 - تندوف", "38 - تيسمسيلت", "39 - الوادي", "40 - خنشلة", "41 - سوق أهراس", "42 - تيبازة",
  "43 - ميلة", "44 - عين الدفلى", "45 - النعامة", "46 - عين تموشنت", "47 - غرداية", "48 - غليزان",
  "49 - تيميمون", "50 - برج باجي مختار", "51 - أولاد جلال", "52 - بني عباس", "53 - إن صالح",
  "54 - إن قزام", "55 - تقرت", "56 - جانت", "57 - المغير", "58 - المنيعة"
];

export default function App() {
  const [lang, setLang] = useState<Lang>('ar');
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [view, setView] = useState<'landing' | 'patient_dashboard' | 'doctor_dashboard' | 'login' | 'signup' | 'about' | 'services' | 'contact'>('landing');
  const [firebaseUser, setFirebaseUser] = useState<any>(null);
  const [userProfile, setUserProfile] = useState<any>(null);
  const [isDbExplorerOpen, setIsDbExplorerOpen] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (u) => {
      if (u) {
        setFirebaseUser(u);
        try {
          const profileSnap = await getDoc(doc(db, 'users', u.uid));
          if (profileSnap.exists()) {
            const profile = profileSnap.data();
            setUserProfile(profile);
            if (profile.role === 'doctor') {
              setView('doctor_dashboard');
            } else {
              setView('patient_dashboard');
            }
          } else {
            const fallbackProfile = { uid: u.uid, email: u.email, name: u.displayName || 'مريض افتراضي', role: 'patient' };
            setUserProfile(fallbackProfile);
            setView('patient_dashboard');
          }
        } catch (err) {
          console.error("Error fetching user profile from Firestore: ", err);
          const fallbackProfile = { uid: u.uid, email: u.email, name: u.displayName || 'مريض افتراضي', role: 'patient' };
          setUserProfile(fallbackProfile);
          setView('patient_dashboard');
        }
      } else {
        setFirebaseUser(null);
        setUserProfile(null);
      }
    });
    return () => unsubscribe();
  }, []);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isTermsOpen, setIsTermsOpen] = useState(false);
  const [isPrivacyPolicyOpen, setIsPrivacyPolicyOpen] = useState(false);
  const [wilayaSearch, setWilayaSearch] = useState('');
  const [showWilayaDropdown, setShowWilayaDropdown] = useState(false);
  const [baladiyaSearch, setBaladiyaSearch] = useState('');
  const [showBaladiyaDropdown, setShowBaladiyaDropdown] = useState(false);
  const [showSplash, setShowSplash] = useState(true);
  const [showSearchAlert, setShowSearchAlert] = useState(false);
  const [showSocialAlert, setShowSocialAlert] = useState(false);
  const [logoIndex, setLogoIndex] = useState(0);

  useEffect(() => {
    if (showSocialAlert) {
      const timer = setTimeout(() => {
        setShowSocialAlert(false);
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [showSocialAlert]);

  useEffect(() => {
    const handleTriggerSocial = () => {
      setShowSocialAlert(true);
    };
    window.addEventListener('triggerSocialToast', handleTriggerSocial);

    const handleNavigateTab = (e: Event) => {
      const customEvent = e as CustomEvent;
      if (customEvent.detail === 'book') {
        setView('landing');
        setTimeout(() => {
          window.scrollTo({ top: 450, behavior: 'smooth' });
        }, 150);
      } else {
        setView(customEvent.detail);
      }
    };
    window.addEventListener('navigateToTab', handleNavigateTab as EventListener);
    
    const timer = setInterval(() => {
      setLogoIndex((prev) => (prev + 1) % 4);
    }, 3000);
    
    return () => {
      window.removeEventListener('triggerSocialToast', handleTriggerSocial);
      window.removeEventListener('navigateToTab', handleNavigateTab as EventListener);
      clearInterval(timer);
    };
  }, []);
  
  const filteredWilayas = WILAYAS.filter(w => w.includes(wilayaSearch));
  
  const selectedWilaya = WILAYAS.find(w => w === wilayaSearch);
  const baladiyaList = selectedWilaya ? (NEW_MUNICIPALITIES[selectedWilaya] || []) : [];
  const filteredBaladiyas = baladiyaList.filter(b => b.includes(baladiyaSearch));
  
  const t = DICT[lang];
  const isRTL = t.dir === 'rtl';

  useEffect(() => {
    if (!wilayaSearch || !WILAYAS.includes(wilayaSearch)) {
      setBaladiyaSearch('');
    }
  }, [wilayaSearch]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 5000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    document.documentElement.dir = t.dir;
    document.documentElement.lang = lang;
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [lang, t.dir, theme]);

  const toggleLang = () => {
    if (lang === 'ar') setLang('en');
    else if (lang === 'en') setLang('fr');
    else setLang('ar');
  };

  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  if (showSplash) {
    return (
      <div className={`relative min-h-screen w-full flex flex-col items-center justify-center text-white overflow-hidden ${isRTL ? 'font-arabic' : ''}`} dir={isRTL ? 'rtl' : 'ltr'}>
        {/* Full-Screen Background Image */}
        <div className="absolute inset-0 w-full h-full z-0">
          <img 
            src="https://i.pinimg.com/736x/09/7f/d8/097fd8cfafcb83bf8b969a7cb0d161c7.jpg" 
            alt="Athla Welcome Fullscreen" 
            className="w-full h-full object-cover select-none pointer-events-none transition-transform duration-1000 scale-102"
            referrerPolicy="no-referrer"
          />
          {/* Dark luxury glass overlay for excellent visibility */}
          <div className="absolute inset-0 bg-slate-950/65 backdrop-blur-[1px]" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-slate-950/70" />
        </div>

        {/* Floating Top-Tier Content */}
        <div className="relative z-10 flex flex-col items-center max-w-xl px-6 text-center animate-fade-in">
          <h1 className="text-5xl md:text-7xl font-sans font-black text-white tracking-tight drop-shadow-[0_4px_16px_rgba(0,0,0,0.85)] mb-4">
            {lang === 'ar' ? 'أتهلا في صحتك' : "Athla f'Shatak"}
          </h1>
          
          <p className="text-emerald-400 text-xl md:text-2xl font-bold tracking-wide max-w-md leading-relaxed drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
            {lang === 'ar' ? 'صحتك الرقمية... في متناولك' : 'Your digital health... within your reach'}
          </p>

          {/* Glowing Animated Progress Dots */}
          <div className="mt-10 flex gap-2 justify-center drop-shadow-md">
            <span className="w-3.5 h-3.5 bg-blue-500 rounded-full animate-bounce shadow-[0_0_10px_#3b82f6]" style={{ animationDelay: '0ms' }} />
            <span className="w-3.5 h-3.5 bg-indigo-500 rounded-full animate-bounce shadow-[0_0_10px_#6366f1]" style={{ animationDelay: '150ms' }} />
            <span className="w-3.5 h-3.5 bg-emerald-500 rounded-full animate-bounce shadow-[0_0_10px_#10b981]" style={{ animationDelay: '300ms' }} />
          </div>
        </div>
      </div>
    );
  }

  if (view === 'patient_dashboard') {
    return <PatientDashboard lang={lang} setLang={setLang} theme={theme} setTheme={setTheme} userProfile={userProfile} onLogout={async () => { await signOut(auth); setView('landing'); }} />;
  }

  if (view === 'doctor_dashboard') {
    return <DoctorDashboard theme={theme} setTheme={setTheme} userProfile={userProfile} onLogout={async () => { await signOut(auth); setView('landing'); }} />;
  }

  if (view === 'login') {
    return (
      <LoginFlow
        onClose={() => setView('landing')}
        isRTL={isRTL}
        onLoginSuccess={(role) => {
          if (role === 'doctor') {
            setView('doctor_dashboard');
          } else {
            setView('patient_dashboard');
          }
        }}
      />
    );
  }

  if (view === 'signup') {
    return (
      <SignupFlow
        onClose={() => setView('landing')}
        isRTL={isRTL}
        onSuccess={() => {
          setView('patient_dashboard');
        }}
      />
    );
  }

  return (
    <div className={`min-h-screen font-sans bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white dark:bg-slate-950 dark:text-slate-100 transition-colors duration-300 ${isRTL ? 'text-right' : 'text-left'}`}>
      <TermsAndConditions
        isOpen={isTermsOpen}
        onClose={() => setIsTermsOpen(false)}
        lang={lang}
      />
      
      <PrivacyPolicy
        isOpen={isPrivacyPolicyOpen}
        onClose={() => setIsPrivacyPolicyOpen(false)}
        lang={lang}
      />

      {/* Navigation */}
      <nav className="bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800 sticky top-0 z-40 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-12">
          <div className="flex justify-between items-center py-6 relative">
            {/* Brand */}
            <div className="flex items-center gap-3 cursor-pointer group shrink-0" onClick={() => setView('landing')}>
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 dark:from-blue-500 dark:to-indigo-500 flex items-center justify-center text-white transition-all duration-300 shadow-sm group-hover:scale-105 relative overflow-hidden">
                <AnimatePresence mode="wait">
                  {logoIndex === 0 && (
                    <motion.div
                      key="syringe"
                      initial={{ opacity: 0, scale: 0.5, rotate: -90 }}
                      animate={{ opacity: 1, scale: 1, rotate: 0 }}
                      exit={{ opacity: 0, scale: 0.5, rotate: 90 }}
                      transition={{ duration: 0.35, ease: 'easeInOut' }}
                      className="absolute inset-0 flex items-center justify-center"
                    >
                      <Syringe className="w-6 h-6 text-white stroke-[2.3]" />
                    </motion.div>
                  )}
                  {logoIndex === 1 && (
                    <motion.div
                      key="heart"
                      initial={{ opacity: 0, scale: 0.5, rotate: -90 }}
                      animate={{ opacity: 1, scale: 1.1, rotate: 0 }}
                      exit={{ opacity: 0, scale: 0.5, rotate: 90 }}
                      transition={{ duration: 0.35, ease: 'easeInOut' }}
                      className="absolute inset-0 flex items-center justify-center"
                    >
                      <Heart className="w-6 h-6 text-white fill-current stroke-[2.3]" />
                    </motion.div>
                  )}
                  {logoIndex === 2 && (
                    <motion.div
                      key="pulse"
                      initial={{ opacity: 0, scale: 0.5, rotate: -90 }}
                      animate={{ opacity: 1, scale: 1, rotate: 0 }}
                      exit={{ opacity: 0, scale: 0.5, rotate: 90 }}
                      transition={{ duration: 0.35, ease: 'easeInOut' }}
                      className="absolute inset-0 flex items-center justify-center"
                    >
                      <HeartPulse className="w-6 h-6 text-white stroke-[2.3] animate-pulse" />
                    </motion.div>
                  )}
                  {logoIndex === 3 && (
                    <motion.div
                      key="stethoscope"
                      initial={{ opacity: 0, scale: 0.5, rotate: -90 }}
                      animate={{ opacity: 1, scale: 1, rotate: 0 }}
                      exit={{ opacity: 0, scale: 0.5, rotate: 90 }}
                      transition={{ duration: 0.35, ease: 'easeInOut' }}
                      className="absolute inset-0 flex items-center justify-center"
                    >
                      <Stethoscope className="w-6 h-6 text-white stroke-[2.3]" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
              <span id="nav-brand-title" className="font-black text-2xl text-blue-650 dark:text-blue-400 tracking-tight leading-none font-arabic whitespace-nowrap">أتهلا في صحتك</span>
            </div>

            {/* Desktop Nav Links (Centered in a beautiful frame/tray) */}
            <div className="hidden md:flex lg:absolute lg:left-1/2 lg:-translate-x-1/2 items-center justify-center gap-2 md:gap-3 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border border-slate-200/80 dark:border-slate-800/90 rounded-2xl px-2.5 py-1 shadow-[0_12px_30px_-10px_rgba(0,0,0,0.06),0_0_20px_2px_rgba(59,130,246,0.03)] dark:shadow-[0_12px_40px_-12px_rgba(0,0,0,0.5),0_0_20px_2px_rgba(59,130,246,0.05)] h-[48px] w-auto transition-all duration-300 hover:border-blue-500/35 dark:hover:border-blue-400/30 z-20">
              {([
                { key: 'landing', label: t.nav.home },
                { key: 'about', label: t.nav.about },
                { key: 'services', label: t.nav.services },
                { key: 'contact', label: t.nav.contact }
              ] as const).map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setView(tab.key)}
                  className="relative px-3.5 md:px-4.5 lg:px-5.5 rounded-xl text-center text-xs lg:text-sm font-bold transition-all duration-350 cursor-pointer select-none overflow-hidden h-full flex items-center justify-center font-arabic group/btn whitespace-nowrap"
                >
                  {view === tab.key && (
                    <motion.div
                      layoutId="activeTabSelection"
                      className="absolute inset-0 bg-gradient-to-r from-blue-50/90 to-indigo-50/70 dark:from-blue-950/40 dark:to-indigo-950/30 border border-blue-200/50 dark:border-blue-800/40 shadow-[0_2px_12px_rgba(59,130,246,0.1)] rounded-xl"
                      transition={{ type: "spring", stiffness: 350, damping: 25 }}
                    />
                  )}
                  <span className={`relative z-10 transition-all duration-350 flex flex-col items-center ${view === tab.key ? 'text-blue-650 dark:text-blue-400 font-extrabold scale-[1.02]' : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 hover:scale-[1.02]'}`}>
                    <span>{tab.label}</span>
                    {/* Tiny responsive under-indicator for active tab list */}
                    {view === tab.key && (
                      <motion.span 
                        layoutId="activeUnderlineDot" 
                        className="w-1.5 h-1.5 bg-blue-500 dark:bg-blue-400 rounded-full mt-0.5 shadow-[0_0_6px_#3b82f6]"
                        transition={{ type: "spring", stiffness: 350, damping: 25 }}
                      />
                    )}
                  </span>
                </button>
              ))}
            </div>

            {/* Actions */}
            <div className="hidden md:flex items-center gap-4 shrink-0">
              <div className="flex items-center gap-4 md:gap-5">
                {/* Elegant Settings Tray/Frame */}
                <div className="flex items-center gap-2 md:gap-2.5 bg-slate-100/55 dark:bg-slate-900/50 backdrop-blur-xl border border-slate-200/50 dark:border-slate-800 rounded-2xl p-1.5 shadow-sm h-[44px] transition-all duration-300">
                  <motion.button 
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.92 }}
                    onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                    className="flex items-center justify-center w-9 h-9 rounded-xl text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-white dark:hover:bg-slate-800 hover:shadow-[0_2px_10px_-2px_rgba(59,130,246,0.1)] cursor-pointer transition-all duration-200 overflow-hidden"
                    title={theme === 'dark' ? 'الوضع المضيء' : 'الوضع الداكن'}
                  >
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.div
                        key={theme}
                        initial={{ y: -12, opacity: 0, rotate: -90 }}
                        animate={{ y: 0, opacity: 1, rotate: 0 }}
                        exit={{ y: 12, opacity: 0, rotate: 90 }}
                        transition={{ type: "spring", stiffness: 300, damping: 20 }}
                      >
                        {theme === 'dark' ? (
                          <Sun className="w-4.5 h-4.5 text-amber-500 fill-amber-300 dark:fill-amber-950/20 stroke-[2]" />
                        ) : (
                          <Moon className="w-4.5 h-4.5 text-indigo-600 fill-indigo-100 stroke-[2]" />
                        )}
                      </motion.div>
                    </AnimatePresence>
                  </motion.button>
                  <motion.button 
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={toggleLang}
                    className="flex items-center gap-1.5 px-3.5 h-9 text-xs font-black text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-white dark:hover:bg-slate-800 hover:shadow-[0_2px_10px_-2px_rgba(59,130,246,0.1)] rounded-xl cursor-pointer transition-all duration-200 uppercase tracking-wider font-mono"
                  >
                    <motion.div
                      animate={{ rotate: [0, 15, -15, 0] }}
                      transition={{ 
                        repeat: Infinity, 
                        repeatDelay: 4, 
                        duration: 1.2, 
                        ease: "easeOut" 
                      }}
                      className="text-blue-650 dark:text-blue-450"
                    >
                      <Globe className="w-4 h-4 stroke-[2]" />
                    </motion.div>
                    <span className="font-arabic text-[11px] font-extrabold text-slate-700 dark:text-slate-300">
                      {lang === 'ar' ? 'العربية' : 'English'}
                    </span>
                  </motion.button>
                </div>

                {/* Elegant separator */}
                <div className="h-5 w-px bg-slate-200/80 dark:bg-slate-800" />

                <button 
                  onClick={() => setView('login')}
                  className="px-5 py-2 text-sm font-bold text-blue-650 dark:text-blue-400 bg-blue-50/40 dark:bg-blue-950/20 border border-blue-200/40 dark:border-blue-800/40 rounded-full hover:bg-blue-600/5 dark:hover:bg-blue-500/5 hover:border-blue-500 dark:hover:border-blue-400 transition-all duration-300 hover:scale-[1.03] active:scale-95 cursor-pointer animate-wavy-glow"
                >
                  {t.nav.login}
                </button>
                <button 
                  onClick={() => setView('signup')}
                  className="px-6 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-500 dark:to-indigo-500 text-white text-sm font-bold rounded-full shadow-sm hover:brightness-110 active:scale-95 transition-all duration-300 hover:-translate-y-0.5 relative overflow-hidden group cursor-pointer animate-wavy-glow"
                >
                  <span className="absolute inset-0 w-full h-full bg-white/10 dark:bg-white/5 transform -translate-x-full group-hover:translate-x-full transition-transform duration-500"></span>
                  <span className="relative">{t.nav.signup}</span>
                </button>
              </div>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center gap-4">
              <button 
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                className="flex items-center justify-center w-8 h-8 rounded-full text-slate-400 dark:text-slate-500 dark:text-slate-400 hover:text-blue-600 hover:bg-blue-50 dark:bg-blue-900/30 dark:hover:bg-blue-900/50 transition-colors"
              >
                {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
              <button onClick={toggleLang} className="uppercase text-sm font-medium text-slate-600 dark:text-slate-400">
                {lang}
              </button>
              <button 
                className="text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-500"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800 p-4 flex flex-col gap-2 transition-colors duration-300">
            <button onClick={() => { setView('landing'); setMobileMenuOpen(false); }} className={`font-bold px-4 py-3 rounded-xl text-start ${view === 'landing' ? 'text-blue-700 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30 font-bold' : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 font-bold'}`}>{t.nav.home}</button>
            <button onClick={() => { setView('about'); setMobileMenuOpen(false); }} className={`font-bold px-4 py-3 rounded-xl text-start ${view === 'about' ? 'text-blue-700 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30-bold' : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 font-bold'}`}>{t.nav.about}</button>
            <button onClick={() => { setView('services'); setMobileMenuOpen(false); }} className={`font-bold px-4 py-3 rounded-xl text-start ${view === 'services' ? 'text-blue-700 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30 font-bold' : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 font-bold'}`}>{t.nav.services}</button>
            <button onClick={() => { setView('contact'); setMobileMenuOpen(false); }} className={`font-bold px-4 py-3 rounded-xl text-start ${view === 'contact' ? 'text-blue-700 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30 font-bold' : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 font-bold'}`}>{t.nav.contact}</button>
            <hr className="border-slate-100 dark:border-slate-800 my-2" />
            <div className="flex flex-col gap-2">
              <button 
                onClick={() => {
                  setMobileMenuOpen(false);
                  setView('login');
                }}
                className="text-blue-700 dark:text-blue-400 py-2 border border-blue-100 dark:border-blue-800/50 rounded-lg font-medium"
              >
                {t.nav.login}
              </button>
              <button 
                onClick={() => {
                  setMobileMenuOpen(false);
                  setView('signup');
                }}
                className="bg-blue-600 text-white py-2 rounded-lg font-medium"
              >
                {t.nav.signup}
              </button>
            </div>
          </div>
        )}
      </nav>

      {view === 'landing' && (
        <>
          {/* Hero Section */}
          <section className="hero relative overflow-hidden bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-100 transition-colors duration-300 min-h-[calc(100vh-96px)] flex items-center pt-12 pb-16 md:pt-16 md:pb-20">
            {/* Custom Animation Styles */}
            <style>{`
              @keyframes laserScanning {
                0% { top: 0%; opacity: 0.2; }
                10% { opacity: 1; }
                90% { opacity: 1; }
                100% { top: 100%; opacity: 0.2; }
              }
              .animate-laser-scanning {
                animation: laserScanning 4.5s linear infinite;
              }
              @keyframes spinSlow {
                from { transform: rotate(0deg); }
                to { transform: rotate(360deg); }
              }
              @keyframes reverseSpinSlow {
                from { transform: rotate(360deg); }
                to { transform: rotate(0deg); }
              }
              .animate-spin-slow {
                animation: spinSlow 50s linear infinite;
              }
              .animate-reverse-spin-slow {
                animation: reverseSpinSlow 35s linear infinite;
              }
            `}</style>

            {/* Digital blueprint grid & matrix particles */}
            <div className="absolute inset-0 z-0 opacity-20 dark:opacity-40 mix-blend-multiply dark:mix-blend-screen pointer-events-none">
              <svg className="w-full h-full text-slate-200 dark:text-teal-500/10" viewBox="0 0 100 100" preserveAspectRatio="none">
                <defs>
                  <pattern id="matrixGrid" width="4" height="4" patternUnits="userSpaceOnUse">
                    <path d="M 4 0 L 0 0 0 4" fill="none" stroke="currentColor" strokeWidth="0.15" />
                  </pattern>
                </defs>
                <rect width="100" height="100" fill="url(#matrixGrid)" />
              </svg>
            </div>

            {/* Glowing orbs */}
            <div className="absolute top-[20%] left-[10%] w-[400px] h-[400px] rounded-full bg-teal-500/5 dark:bg-teal-500/10 blur-[130px] pointer-events-none -z-10" />
            <div className="absolute bottom-[10%] right-[5%] w-[500px] h-[500px] rounded-full bg-blue-500/5 dark:bg-blue-600/10 blur-[150px] pointer-events-none -z-10" />

            <div className={`container max-w-7xl mx-auto px-4 sm:px-12 relative z-10 flex flex-col ${isRTL ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-12 lg:gap-16`}>

              {/* HERO SIDE CONTENT */}
              <div className={`hero-content lg:w-1/2 w-full flex flex-col gap-8 ${isRTL ? 'text-right' : 'text-left'} ${isRTL ? 'lg:items-end' : 'lg:items-start'}`}>
                
                <div className="flex flex-col gap-4">
                  <div className={`mt-1 flex ${isRTL ? 'lg:justify-end justify-start' : 'justify-start'}`}>
                    <h2 className="text-[11px] sm:text-xs font-black text-teal-600 dark:text-teal-400 bg-teal-50 dark:bg-teal-950/30 border border-teal-100 dark:border-teal-900/30 rounded-full px-4 py-1.5 inline-flex items-center font-arabic tracking-wide shadow-sm uppercase">
                      {lang === 'ar' ? 'أتهلا في صحتك — صحتُك أولويتنا' : lang === 'fr' ? "Athla f'Shatak — Votre santé... notre priorité" : "Athla f'Shatak — Your health... our priority"}
                    </h2>
                  </div>

                  <h1 className="text-4xl sm:text-5xl md:text-5xl lg:text-5xl font-black text-slate-900 dark:text-white leading-tight font-arabic tracking-tight">
                    {lang === 'ar' ? (
                      <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-700 via-blue-600 to-slate-900 dark:from-white dark:via-blue-100 dark:to-blue-400 block sm:inline">صحتك بين أيدٍ أمينة، احجز موعدك بكل سهولة</span>
                    ) : lang === 'fr' ? (
                      <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-700 via-blue-600 to-slate-900 dark:from-white dark:via-blue-100 dark:to-blue-400">Votre santé numérique à portée de main</span>
                    ) : (
                      <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-700 via-blue-600 to-slate-900 dark:from-white dark:via-blue-100 dark:to-blue-400">Digital Healthcare in Your Hands</span>
                    )}
                  </h1>

                  <p className="mt-3 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed font-semibold font-arabic max-w-xl">
                    {lang === 'ar' ? 'نربطك بأفضل الأطباء والمختصين في منطقتك. رعاية طبية متكاملة، استشارات عن بُعد، ومواعيد دقيقة لضمان راحتك.' :
                     lang === 'fr' ? 'Réservez votre rendez-vous, contactez votre médecin et gérez votre parcours de santé en un seul endroit.' :
                     'Book your appointment, connect with your doctor, and manage your health journey from one place.'}
                  </p>
                </div>

                {/* Primary/Secondary Buttons */}
                <div className={`buttons flex flex-row flex-wrap gap-4 items-center w-full ${isRTL ? 'justify-start' : 'justify-start'}`}>
                  <button 
                    onClick={() => {
                      setView('patient_dashboard');
                    }}
                    className="primary flex-grow sm:flex-none flex items-center justify-center gap-2.5 bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-500 hover:to-cyan-500 dark:from-teal-500 dark:to-cyan-600 text-white dark:text-slate-950 px-8 py-4 rounded-2xl font-black transition-all shadow-[0_4px_14px_rgba(13,148,136,0.25)] dark:shadow-[0_0_25px_rgba(20,184,166,0.35)] hover:-translate-y-1 active:scale-95 cursor-pointer text-base"
                  >
                    <Calendar className="w-5 h-5 stroke-[2.5]" />
                    {lang === 'ar' ? 'حجز موعد فوري' : lang === 'fr' ? 'Prendre RDV' : 'Book Appointment'}
                  </button>

                  <button 
                    onClick={() => {
                      setView('patient_dashboard');
                    }}
                    className="secondary flex-grow sm:flex-none flex items-center justify-center gap-2.5 bg-slate-50 hover:bg-slate-100 dark:bg-slate-900/60 text-slate-700 dark:text-teal-400 border border-slate-200 dark:border-teal-500/30 px-8 py-4 rounded-2xl font-black transition-all hover:-translate-y-1 active:scale-95 cursor-pointer text-base shadow-sm hover:shadow-md dark:shadow-[0_0_15px_rgba(20,184,166,0.1)]"
                  >
                    <Video className="w-5 h-5 stroke-[2.5]" />
                    {lang === 'ar' ? 'استشارة مرئية مباشرة' : lang === 'fr' ? 'Téléconsulter' : 'Live Consultation'}
                  </button>
                </div>

              </div>

              {/* HERO SIDE IMAGE: SPECTACULAR SCI-FI HOLOGRAPHIC DIAGNOSTICS PLATFORM */}
              <div className="hero-image lg:w-1/2 w-full relative flex justify-center items-center">
                
                {/* Neon Aura Rings */}
                <div className="absolute w-[105%] h-[105%] rounded-[3rem] border border-teal-500/10 pointer-events-none -z-5 animate-spin-slow" />
                <div className="absolute w-[101%] h-[101%] rounded-[2.8rem] border border-cyan-500/25 pointer-events-none -z-5 animate-reverse-spin-slow" />

                {/* Laser scan line overlay effect */}
                <div className="absolute inset-x-0 h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent shadow-[0_0_15px_#22d3ee] rounded-full z-20 animate-laser-scanning pointer-events-none" />

                {/* Main Pinterest Image centerpiece wrapper */}
                <div className="relative z-10 w-full md:w-[610px] md:h-[410px] rounded-[2rem] overflow-hidden border border-slate-200/80 dark:border-teal-500/20 shadow-[0_20px_50px_rgba(0,0,0,0.08)] dark:shadow-[0_25px_60px_-15px_rgba(20,184,166,0.3)] bg-white dark:bg-slate-950 transition-all duration-300 hover:scale-[1.015] hover:border-teal-400/50">
                  <img
                    src="https://i.pinimg.com/736x/29/c5/62/29c5620a762a5b03f4e0941f3fa6a252.jpg"
                    alt="Athla f'Shatak Cybernetic Diagnostic Graphic"
                    className="w-full md:w-[610px] md:h-[410px] object-cover select-none opacity-100 hover:opacity-95 transition-all duration-300 rounded-[2rem]"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                      const fallbackEl = document.getElementById('hero-fallback-container');
                      if (fallbackEl) fallbackEl.classList.remove('hidden');
                    }}
                  />
                </div>

                {/* Backup vector fallback */}
                <div 
                  id="hero-fallback-container" 
                  className="w-full max-w-xl hidden relative z-10"
                >
                  <InteractiveHealthHub lang={lang} isRTL={isRTL} />
                </div>

                {/* Glow Aura Background Effect */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-teal-500/5 dark:bg-teal-500/10 rounded-full blur-3xl pointer-events-none -z-15" />
              </div>

            </div>
          </section>

          {/* Floating Search Bar (Completely redone in glassmorphic neon design) */}
          <div className="max-w-5xl mx-auto px-4 -mt-16 md:-mt-8 relative z-20 pb-20 bg-white dark:bg-slate-950">
            <div className="bg-white/95 dark:bg-slate-900/90 backdrop-blur-2xl p-5 rounded-3xl shadow-[0_20px_50px_rgba(15,23,42,0.08)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.7)] border border-slate-150 dark:border-slate-800/80 flex flex-col md:flex-row items-center gap-4 transition-all duration-300 hover:border-teal-500/30">
              <div className="flex-1 w-full relative flex items-center">
                <Search className={`absolute ${isRTL ? 'right-6' : 'left-6'} text-teal-600 dark:text-teal-400 w-5 h-5`} />
                <input 
                  type="text" 
                  placeholder={t.search.placeholder1}
                  className={`w-full bg-slate-50 dark:bg-slate-950/45 border border-slate-200 dark:border-slate-800 py-4 text-base ${isRTL ? 'pr-14 pl-6' : 'pl-14 pr-6'} rounded-2xl outline-none focus:border-teal-500 font-semibold text-slate-800 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500`} 
                />
              </div>
              
              <div className="hidden md:block w-px h-12 bg-slate-200 dark:bg-slate-800"></div>
              
              <div className="flex-1 w-full relative">
                <div className="relative flex items-center">
                  <MapPin className={`absolute ${isRTL ? 'right-6' : 'left-6'} text-teal-600 dark:text-teal-400 w-5 h-5 pointer-events-none`} />
                  <input 
                     type="text" 
                     placeholder={lang === 'ar' ? "اختر الولاية" : lang === 'fr' ? "Choisir la wilaya" : "Select Wilaya"}
                     value={showWilayaDropdown ? wilayaSearch : (wilayaSearch || '')}
                     onChange={(e) => {
                       setWilayaSearch(e.target.value);
                       setShowWilayaDropdown(true);
                     }}
                     onFocus={() => setShowWilayaDropdown(true)}
                     onBlur={() => setTimeout(() => setShowWilayaDropdown(false), 250)}
                     className={`w-full bg-slate-50 dark:bg-slate-950/45 border border-slate-200 dark:border-slate-800 py-4 text-base ${isRTL ? 'pr-14 pl-12' : 'pl-14 pr-12'} rounded-2xl outline-none focus:border-teal-500 font-semibold text-slate-800 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500`} 
                  />
                  <ChevronDown className={`absolute ${isRTL ? 'left-6' : 'right-6'} w-5 h-5 text-teal-500 dark:text-teal-400 transition-transform pointer-events-none ${showWilayaDropdown ? 'rotate-180' : ''}`} />
                </div>

                {showWilayaDropdown && (
                  <div className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl overflow-hidden z-50 animate-in fade-in slide-in-from-top-2 max-h-64 flex flex-col">
                    <div className="overflow-y-auto">
                      {filteredWilayas.length > 0 ? (
                        filteredWilayas.map((w, idx) => (
                          <div 
                            key={w}
                            onMouseDown={(e) => {
                              e.preventDefault();
                              setWilayaSearch(w);
                              setShowWilayaDropdown(false);
                            }}
                            className={`px-4 py-3 cursor-pointer hover:bg-teal-50 hover:text-teal-600 dark:hover:bg-teal-500/10 dark:hover:text-teal-400 text-slate-700 dark:text-slate-300 font-semibold transition-all ${idx !== filteredWilayas.length - 1 ? 'border-b border-slate-100 dark:border-slate-800' : ''} ${wilayaSearch === w ? 'bg-teal-50 text-teal-600 dark:bg-teal-500/20 dark:text-teal-400' : ''}`}
                          >
                            {w}
                          </div>
                        ))
                      ) : (
                        <div className="px-4 py-6 text-center text-slate-500 font-medium">
                          {lang === 'ar' ? "لا توجد ولاية بهذا الاسم" : lang === 'fr' ? "Aucune wilaya trouvée" : "No wilaya found"}
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>

              <div className="hidden md:block w-px h-12 bg-slate-200 dark:bg-slate-800"></div>

              <div className="flex-1 w-full relative">
                <div className="relative flex items-center">
                  <MapPin className={`absolute ${isRTL ? 'right-6' : 'left-6'} text-teal-600 dark:text-teal-400 w-5 h-5 pointer-events-none`} />
                  <input 
                    type="text" 
                    placeholder={
                      lang === 'ar' 
                        ? (wilayaSearch && WILAYAS.includes(wilayaSearch) ? "اختر البلدية" : "اختر الولاية أولاً")
                        : lang === 'fr'
                        ? (wilayaSearch && WILAYAS.includes(wilayaSearch) ? "Choisir la commune" : "Sélectionnez la wilaya d'abord")
                        : (wilayaSearch && WILAYAS.includes(wilayaSearch) ? "Select Municipality" : "Select Wilaya first")
                    }
                    value={showBaladiyaDropdown ? baladiyaSearch : (baladiyaSearch || '')}
                    onChange={(e) => {
                      setBaladiyaSearch(e.target.value);
                      setShowBaladiyaDropdown(true);
                    }}
                    onFocus={() => {
                      if (wilayaSearch && WILAYAS.includes(wilayaSearch)) {
                        setShowBaladiyaDropdown(true);
                      }
                    }}
                    onBlur={() => setTimeout(() => setShowBaladiyaDropdown(false), 250)}
                    disabled={!wilayaSearch || !WILAYAS.includes(wilayaSearch)}
                    className={`w-full bg-slate-50 dark:bg-slate-950/45 border border-slate-200 dark:border-slate-800 py-4 text-base ${isRTL ? 'pr-14 pl-12' : 'pl-14 pr-12'} rounded-2xl outline-none focus:border-teal-500 font-semibold text-slate-800 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 disabled:opacity-40 disabled:cursor-not-allowed`} 
                  />
                  <ChevronDown className={`absolute ${isRTL ? 'left-6' : 'right-6'} w-5 h-5 text-teal-500 dark:text-teal-400 transition-transform pointer-events-none ${showBaladiyaDropdown ? 'rotate-180' : ''}`} />
                </div>

                {showBaladiyaDropdown && wilayaSearch && WILAYAS.includes(wilayaSearch) && (
                  <div className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl overflow-hidden z-20 animate-in fade-in slide-in-from-top-2 max-h-64 flex flex-col">
                    <div className="overflow-y-auto">
                      {filteredBaladiyas.length > 0 ? (
                        filteredBaladiyas.map((b, idx) => (
                          <div 
                            key={b}
                            onMouseDown={(e) => {
                              e.preventDefault();
                              setBaladiyaSearch(b);
                              setShowBaladiyaDropdown(false);
                            }}
                            className={`px-4 py-3 cursor-pointer hover:bg-teal-50 hover:text-teal-600 dark:hover:bg-teal-500/10 dark:hover:text-teal-400 text-slate-700 dark:text-slate-300 font-semibold transition-all ${idx !== filteredBaladiyas.length - 1 ? 'border-b border-slate-100 dark:border-slate-800' : ''} ${baladiyaSearch === b ? 'bg-teal-50 text-teal-600 dark:bg-teal-500/20 dark:text-teal-400' : ''}`}
                          >
                            {b}
                          </div>
                        ))
                      ) : (
                        <div className="px-4 py-6 text-center text-slate-500 font-medium">
                          {lang === 'ar' ? "لا توجد بلدية بهذا الاسم" : lang === 'fr' ? "Aucune commune trouvée" : "No municipality found"}
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
              
              <button 
                onClick={() => setShowSearchAlert(true)}
                className="bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-500 hover:to-cyan-500 text-white rounded-2xl px-10 py-4 font-black whitespace-nowrap transition-all shadow-[0_4px_14px_rgba(13,148,136,0.2)] hover:shadow-[0_4px_20px_rgba(13,148,136,0.35)] flex items-center justify-center gap-3 w-full md:w-auto cursor-pointer"
              >
                {t.search.button}
                <ArrowIcon className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Features Section - Reborn in Glowing Biotech Panels */}
          <div className="py-24 bg-slate-50 dark:bg-slate-950 relative overflow-hidden border-t border-slate-100 dark:border-slate-900/60">
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-slate-200 dark:via-teal-500/30 to-transparent" />
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
              <div className="text-center max-w-2xl mx-auto mb-16">
                <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight font-arabic">
                  {t.features.title}
                </h2>
                <div className="w-24 h-1 bg-gradient-to-r from-teal-500 to-cyan-400 rounded-full mx-auto mt-6 shadow-[0_0_10px_#14b8a6]"></div>
              </div>

              <div className="grid md:grid-cols-3 gap-8">
                {/* Feature 1 */}
                <div className="bg-white dark:bg-slate-900 backdrop-blur-md rounded-3xl p-8 border border-slate-100 dark:border-slate-800/80 shadow-md hover:shadow-xl hover:border-teal-500/30 dark:hover:border-teal-500/40 hover:-translate-y-1.5 transition-all duration-300 group">
                  <div className="w-14 h-14 bg-teal-50 dark:bg-teal-500/10 text-teal-600 dark:text-teal-400 rounded-2xl flex justify-center items-center mb-6 group-hover:scale-110 border border-teal-100 dark:border-teal-500/20 shadow-sm dark:shadow-[0_0_15px_rgba(20,184,166,0.15)] transition-all">
                    <Stethoscope className="w-7 h-7" />
                  </div>
                  <h3 className="text-2xl font-black text-slate-900 dark:text-white mb-3 font-arabic group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors">{t.features.f1_title}</h3>
                  <p className="text-slate-500 dark:text-slate-400 font-bold leading-relaxed font-arabic">{t.features.f1_desc}</p>
                </div>

                {/* Feature 2 */}
                <div className="bg-white dark:bg-slate-900 backdrop-blur-md rounded-3xl p-8 border border-slate-100 dark:border-slate-800/80 shadow-md hover:shadow-xl hover:border-teal-500/30 dark:hover:border-teal-500/40 hover:-translate-y-1.5 transition-all duration-300 group">
                  <div className="w-14 h-14 bg-cyan-50 dark:bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 rounded-2xl flex justify-center items-center mb-6 group-hover:scale-110 border border-cyan-100 dark:border-cyan-500/20 shadow-sm dark:shadow-[0_0_15px_rgba(6,182,212,0.15)] transition-all">
                    <Video className="w-7 h-7" />
                  </div>
                  <h3 className="text-2xl font-black text-slate-900 dark:text-white mb-3 font-arabic group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">{t.features.f2_title}</h3>
                  <p className="text-slate-500 dark:text-slate-400 font-bold leading-relaxed font-arabic">{t.features.f2_desc}</p>
                </div>

                {/* Feature 3 */}
                <div className="bg-white dark:bg-slate-900 backdrop-blur-md rounded-3xl p-8 border border-slate-100 dark:border-slate-800/80 shadow-md hover:shadow-xl hover:border-teal-500/30 dark:hover:border-teal-500/40 hover:-translate-y-1.5 transition-all duration-300 group">
                  <div className="w-14 h-14 bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 rounded-2xl flex justify-center items-center mb-6 group-hover:scale-110 border border-emerald-100 dark:border-emerald-500/20 shadow-sm dark:shadow-[0_0_15px_rgba(16,185,129,0.15)] transition-all">
                    <Calendar className="w-7 h-7" />
                  </div>
                  <h3 className="text-2xl font-black text-slate-900 dark:text-white mb-3 font-arabic group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">{t.features.f3_title}</h3>
                  <p className="text-slate-500 dark:text-slate-400 font-bold leading-relaxed font-arabic">{t.features.f3_desc}</p>
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      {view === 'about' && <AboutUs lang={lang} isRTL={isRTL} />}
      {view === 'services' && <Services lang={lang} isRTL={isRTL} />}
      {view === 'contact' && <ContactUs lang={lang} isRTL={isRTL} />}

      {/* Main Footer */}
      <footer className="bg-blue-950 text-blue-50/70 py-16 border-t border-blue-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12 border-b border-blue-900/50 pb-12">
            <div className="md:col-span-1">
              <div className="flex items-center gap-3 mb-6 cursor-pointer group" onClick={() => setView('landing')}>
                <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center transition-all duration-300 shadow-[0_0_15px_rgba(59,130,246,0.5)] group-hover:scale-105">
                  <Heart className="w-6 h-6 text-white drop-shadow-[0_0_8px_rgba(255,255,255,0.7)]" />
                </div>
                <span className="text-2xl font-bold text-white tracking-tight font-arabic">
                  أتهلا في صحتك
                </span>
              </div>
              <p className="font-medium text-blue-100/80 leading-relaxed mb-6">
                منصتك الرقمية الرائدة للرعاية الصحية في الجزائر. سهولة، أمان، واهتمام فائق بصحتك.
              </p>
            </div>
            
            <div>
              <h4 className="text-white font-bold mb-6 text-lg">خدماتنا</h4>
              <ul className="space-y-4 font-medium">
                <li><button onClick={() => setView('landing')} className="hover:text-blue-400 transition-colors">البحث عن طبيب</button></li>
                <li><button onClick={() => setView('services')} className="hover:text-blue-400 transition-colors">الاستشارات عن بعد</button></li>
                <li><button onClick={() => setView('services')} className="hover:text-blue-400 transition-colors">حجز المواعيد</button></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-white font-bold mb-6 text-lg">روابط سريعة</h4>
              <ul className="space-y-4 font-medium">
                <li><button onClick={() => setView('about')} className="hover:text-blue-400 transition-colors">من نحن</button></li>
                <li><button onClick={() => setView('contact')} className="hover:text-blue-400 transition-colors">اتصل بنا</button></li>
                <li><button onClick={(e) => { e.preventDefault(); setIsTermsOpen(true); }} className="hover:text-blue-400 transition-colors">الشروط والأحكام</button></li>
                <li><button onClick={(e) => { e.preventDefault(); setIsPrivacyPolicyOpen(true); }} className="hover:text-blue-400 transition-colors">سياسة الخصوصية</button></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-6 text-lg">تواصل معنا</h4>
              <ul className="space-y-4 font-medium">
                <li className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-blue-900/50 flex items-center justify-center text-blue-400"><Clock className="w-4 h-4" /></div>
                  <span dir="ltr">cont.sehatidz@gmail.com</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-blue-900/50 flex items-center justify-center text-blue-400"><Phone className="w-4 h-4" /></div>
                  <div className="flex flex-col" dir="ltr">
                    <span>0799762819</span>
                    <span>0792762144</span>
                  </div>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-blue-900/50 flex items-center justify-center text-blue-400"><MapPin className="w-4 h-4" /></div>
                  <span>البليدة ـ الجزائر</span>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="flex flex-col items-center justify-center gap-6">
            <div className="flex items-center gap-6">
              <motion.a 
                whileHover={{ scale: 1.15, rotate: 5 }}
                whileTap={{ scale: 0.95 }}
                onClick={(e) => { e.preventDefault(); setShowSocialAlert(true); }}
                href="#" 
                className="flex items-center justify-center text-white hover:text-blue-400 transition-colors cursor-pointer"
                title="Facebook"
              >
                <Facebook className="w-8 h-8" />
              </motion.a>
              <motion.a 
                whileHover={{ scale: 1.15, rotate: -5 }}
                whileTap={{ scale: 0.95 }}
                onClick={(e) => { e.preventDefault(); setShowSocialAlert(true); }}
                href="#" 
                className="flex items-center justify-center text-white hover:text-pink-400 transition-colors cursor-pointer"
                title="Instagram"
              >
                <Instagram className="w-8 h-8" />
              </motion.a>
              <motion.a 
                whileHover={{ scale: 1.15, rotate: 5 }}
                whileTap={{ scale: 0.95 }}
                onClick={(e) => { e.preventDefault(); setShowSocialAlert(true); }}
                href="#" 
                className="flex items-center justify-center text-white hover:text-blue-300 transition-colors cursor-pointer"
                title="LinkedIn"
              >
                <Linkedin className="w-8 h-8" />
              </motion.a>
              <motion.a 
                whileHover={{ scale: 1.15, rotate: -5 }}
                whileTap={{ scale: 0.95 }}
                onClick={(e) => { e.preventDefault(); setShowSocialAlert(true); }}
                href="#" 
                className="flex items-center justify-center text-white hover:text-red-500 transition-colors cursor-pointer"
                title="YouTube"
              >
                <Youtube className="w-8 h-8" />
              </motion.a>
              <motion.a 
                whileHover={{ scale: 1.15, rotate: 5 }}
                whileTap={{ scale: 0.95 }}
                onClick={(e) => { e.preventDefault(); setShowSocialAlert(true); }}
                href="#" 
                className="flex items-center justify-center text-white hover:text-emerald-400 transition-colors cursor-pointer"
                title="WhatsApp"
              >
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12.031 0C5.385 0 0 5.385 0 12.032c0 2.128.556 4.204 1.611 6.03L.046 23.954l6.046-1.584A12.015 12.015 0 0 0 12.031 24c6.645 0 12.03-5.384 12.03-12.028C24.062 5.385 18.677 0 12.031 0zm3.593 17.202c-.544 1.528-3.09 1.942-4.225 1.574-1.396-.453-3.237-1.574-4.839-3.178-1.601-1.601-2.721-3.44-3.174-4.834-.367-1.135.048-3.681 1.58-4.225.594-.211 1.137-.042 1.488.351.464.519 1.144 1.986 1.258 2.213.116.227.18.498.051.815-.126.319-.344.593-.666.903-.319.309-.64.663-.64.663s3.155 4.382 7.026 5.86c0 0 .356-.322.665-.643.311-.324.586-.541.905-.667.319-.129.59-.064.815.051.228.115 1.696.796 2.214 1.26.392.352.56.896.349 1.489z" />
                </svg>
              </motion.a>
            </div>
            <div className="text-center font-medium text-sm text-blue-100/60">
              <p>جميع الحقوق محفوظة منصة أتهلا في صحتك 2026</p>
            </div>
          </div>
        </div>
      </footer>

      {showSearchAlert && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 sm:p-6">
          <div 
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity"
            onClick={() => setShowSearchAlert(false)}
          ></div>
          <div 
            className="relative w-full max-w-lg bg-white dark:bg-slate-900 rounded-[2.5rem] shadow-2xl p-8 flex flex-col items-center text-center overflow-hidden animate-in fade-in zoom-in-95 duration-350 border border-slate-100 dark:border-slate-800"
            dir={isRTL ? 'rtl' : 'ltr'}
          >
            {/* Pulsing Stethoscope Icon container */}
            <div className="w-20 h-20 bg-blue-50 dark:bg-blue-900/40 rounded-full flex items-center justify-center mb-6 relative">
              <div className="absolute inset-0 bg-blue-400 rounded-full animate-ping opacity-20"></div>
              <Stethoscope className="w-10 h-10 text-blue-600 dark:text-blue-400" />
            </div>

            <h3 className="text-2xl font-black text-slate-900 dark:text-white mb-3 font-arabic">
              {lang === 'ar' 
                ? "حالياً يوجد أطباء مسجلين!" 
                : lang === 'fr' 
                ? "Actuellement, il y a des médecins inscrits !" 
                : "Currently, there are registered doctors!"}
            </h3>
            
            <p className="text-slate-505 dark:text-slate-350 font-medium leading-relaxed mb-8 text-sm sm:text-base font-arabic">
              {lang === 'ar' 
                ? "المنصة تحتوي بنشاط على أطباء مسجلين في مختلف التخصصات والولايات. الرجاء تسجيل الدخول أو إنشاء حساب مريض جديد للتمكن من حجز موعد فوري أو إجراء استشارة عن بعد."
                : lang === 'fr' 
                ? "La plateforme compte activement des médecins inscrits dans diverses spécialités et wilayas. Veuillez vous connecter ou créer un compte patient pour réserver un rendez-vous ou faire une consultation."
                : "The platform actively has doctors registered in various specialties and wilayas. Please log in or create a patient account to book appointment or conduct a consultation."}
            </p>

            <div className="flex flex-col sm:flex-row gap-3 w-full">
              <button 
                onClick={() => {
                  setShowSearchAlert(false);
                  setView('login');
                }}
                className="flex-1 px-6 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-2xl transition-all shadow-md shadow-blue-200 dark:shadow-none cursor-pointer text-sm font-arabic"
              >
                {t.nav.login}
              </button>
              <button 
                onClick={() => {
                  setShowSearchAlert(false);
                  setView('signup');
                }}
                className="flex-1 px-6 py-3.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-205 dark:hover:bg-slate-700 text-slate-800 dark:text-white font-bold rounded-2xl transition-all cursor-pointer text-sm font-arabic"
              >
                {lang === 'ar' ? "إنشاء حساب جديد" : lang === 'fr' ? "S'inscrire" : "Sign Up"}
              </button>
            </div>
            
            <button 
              onClick={() => setShowSearchAlert(false)}
              className="mt-6 text-sm font-bold text-slate-400 hover:text-slate-650 dark:hover:text-slate-200 transition-colors uppercase tracking-wider cursor-pointer font-arabic"
            >
              {lang === 'ar' ? "إغلاق" : lang === 'fr' ? "Fermer" : "Close"}
            </button>
          </div>
        </div>
      )}

      {/* Premium Luxury Social Coming Soon Toast */}
      <AnimatePresence>
        {showSocialAlert && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 350, damping: 25 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[120] w-[92%] max-w-md bg-slate-900/95 dark:bg-slate-950/95 backdrop-blur-2xl border-2 border-amber-500/45 dark:border-amber-400/40 shadow-[0_25px_60px_-15px_rgba(245,158,11,0.25)] rounded-3xl p-6 overflow-hidden md:min-w-[420px]"
            dir={isRTL ? 'rtl' : 'ltr'}
          >
            {/* Elegant Golden Glow Accents */}
            <div className="absolute -top-12 -left-12 w-24 h-24 bg-amber-500/10 rounded-full blur-2xl" />
            <div className="absolute -bottom-12 -right-12 w-24 h-24 bg-amber-400/10 rounded-full blur-2xl" />

            <div className="flex gap-4 items-start relative z-10">
              {/* Luxury Icon Frame */}
              <div className="shrink-0 w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-slate-950 shadow-md shadow-amber-500/30">
                <motion.div
                  animate={{ scale: [1, 1.15, 1] }}
                  transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                >
                  <Globe className="w-6 h-6 stroke-[2]" />
                </motion.div>
              </div>

              {/* Text Fields */}
              <div className="flex-1 space-y-1">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] uppercase tracking-wider font-extrabold text-amber-500 dark:text-amber-400 font-mono bg-amber-500/10 px-2.5 py-1 rounded-full border border-amber-500/25">
                    {lang === 'ar' ? 'قريباً' : lang === 'fr' ? 'Bientôt' : 'Soon'}
                  </span>
                  
                  {/* Close button */}
                  <button 
                    onClick={() => setShowSocialAlert(false)}
                    className="text-slate-400 hover:text-white transition-colors cursor-pointer p-1"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                
                <h4 className="text-base font-black text-white font-arabic pt-1">
                  {lang === 'ar' 
                    ? "انتظرونا قريباً على مواقع التواصل الاجتماعي" 
                    : lang === 'fr' 
                    ? "Suivez-nous bientôt sur les réseaux sociaux" 
                    : "Stay tuned soon on social media platforms"}
                </h4>
                
                <p className="text-xs text-slate-350 font-medium font-arabic leading-relaxed pt-0.5">
                  {lang === 'ar' 
                    ? "يجري حالياً تجهيز حساباتنا الرسمية وتحضير المحتوى الطبي الرقمي الأرقى لكم. ترقبوا الإطلاق الرسمي الفاخر." 
                    : lang === 'fr' 
                    ? "Nos comptes officiels sont en cours de préparation. Restez à l'écoute pour le lancement officiel." 
                    : "Our official handles are being meticulously crafted. Stay tuned for the premium launch."}
                </p>
              </div>
            </div>

            {/* Smooth Loading/Dismiss Progress Bar */}
            <div className="absolute bottom-0 inset-x-0 h-1 bg-slate-800">
              <motion.div 
                key={showSocialAlert ? 'active' : 'inactive'}
                initial={{ width: "100%" }}
                animate={{ width: "0%" }}
                transition={{ duration: 4, ease: "linear" }}
                className="h-full bg-gradient-to-r from-amber-400 to-amber-600 shadow-[0_0_8px_#f59e0b]"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Database Explorer Floating Action Button */}
      <button 
        onClick={() => setIsDbExplorerOpen(true)}
        className="fixed bottom-6 right-6 z-[100] bg-emerald-600 hover:bg-emerald-700 text-white p-4 md:px-5 md:py-3.5 rounded-full shadow-2xl transition-all cursor-pointer hover:scale-110 active:scale-95 flex items-center gap-2 border-2 border-white/20"
        title="مستكشف قاعدة البيانات | Firestore Explorer"
      >
        <Database className="w-5 h-5 animate-pulse" />
        <span className="hidden md:inline text-xs font-black font-sans tracking-wide">
          {lang === 'ar' ? 'قاعدة البيانات 💾' : 'Firestore DB 💾'}
        </span>
      </button>

      <DatabaseExplorer isOpen={isDbExplorerOpen} onClose={() => setIsDbExplorerOpen(false)} lang={lang} />
    </div>
  );
}
