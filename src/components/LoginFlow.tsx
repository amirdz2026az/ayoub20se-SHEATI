import React, { useState } from 'react';
import { motion } from 'motion/react';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { getDoc, doc, collection, query, where, getDocs } from 'firebase/firestore';
import { auth, db, handleFirestoreError, OperationType } from '../lib/firebase';
import { 
  X, 
  Mail, 
  Lock, 
  Heart, 
  ArrowRight, 
  ArrowLeft,
  ShieldCheck,
  AlertCircle,
  Check,
  User,
  Stethoscope,
  RefreshCw
} from 'lucide-react';
import GoogleAuthModal from './GoogleAuthModal';
import ForgotPasswordModal from './ForgotPasswordModal';

interface LoginFlowProps {
  onClose: () => void;
  isRTL: boolean;
  onLoginSuccess: (role: 'patient' | 'doctor') => void;
}

export default function LoginFlow({ onClose, isRTL, onLoginSuccess }: LoginFlowProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [showGoogleModal, setShowGoogleModal] = useState(false);
  const [googleRole, setGoogleRole] = useState<'patient' | 'doctor' | 'ask'>('ask');
  const [isForgotModalOpen, setIsForgotModalOpen] = useState(false);

  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Quick sandbox fallback
    if (email === '1' && password === '1') {
      onLoginSuccess('patient');
      return;
    }
    if (email === '2' && password === '2') {
      onLoginSuccess('doctor');
      return;
    }

    setLoading(true);
    try {
      // 1. Direct database authentication lookup (database synchronization)
      // This allows anyone who recovered or reset their password through the database 
      // directly to log in using their newly updated Firestore credentials.
      const usersRef = collection(db, 'users');
      const q = query(usersRef, where('email', '==', email.trim().toLowerCase()));
      let snap;
      try {
        snap = await getDocs(q);
      } catch (err: any) {
        handleFirestoreError(err, OperationType.GET, 'users');
      }

      if (!snap.empty) {
        const userDoc = snap.docs[0];
        const profile = userDoc.data();
        
        // If the password stored in Firestore matches (either set during custom database signup or updated during password recovery)
        if (profile.password === password) {
          onLoginSuccess(profile.role === 'doctor' ? 'doctor' : 'patient');
          setLoading(false);
          return;
        }
      }

      // 2. Native Auth fallback
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;
      
      const userDocRef = doc(db, 'users', user.uid);
      let userDocSnap;
      try {
        userDocSnap = await getDoc(userDocRef);
      } catch (err: any) {
        handleFirestoreError(err, OperationType.GET, `users/${user.uid}`);
      }
      
      if (userDocSnap.exists()) {
        const profile = userDocSnap.data();
        onLoginSuccess(profile.role === 'doctor' ? 'doctor' : 'patient');
      } else {
        onLoginSuccess('patient');
      }
    } catch (err: any) {
      console.error("Firebase Login Error: ", err);
      setError(
        isRTL 
          ? 'عذراً، البريد الإلكتروني أو كلمة المرور غير صحيحة أو الحساب غير موجود دائم.' 
          : 'Sorry, the email or password is incorrect, or the account does not exist.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSuccess = (googleEmail: string, googleName: string, role: 'patient' | 'doctor') => {
    setShowGoogleModal(false);
    onLoginSuccess(role);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col justify-start pb-12 transition-colors duration-300" dir={isRTL ? 'rtl' : 'ltr'}>
      
      {/* Top Header Bar for navigation */}
      <header className="bg-white dark:bg-slate-900 border-b border-slate-150 dark:border-slate-800/90 py-5 px-6 sm:px-12 sticky top-0 z-40 backdrop-blur-md bg-white/90 dark:bg-slate-900/90 shadow-sm transition-colors duration-300 mb-8 sm:mb-16">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-md shadow-blue-500/10">
              <Heart className="w-5 h-5 fill-current" />
            </div>
            <div>
              <span className="text-xl font-black text-blue-800 dark:text-blue-400 font-arabic tracking-tight whitespace-nowrap">أتهلا في صحتك</span>
              <span className="block text-[10px] text-slate-400 font-bold tracking-widest font-mono uppercase mt-0.5">ATHLA F'SHATAK</span>
            </div>
          </div>

          <button 
            type="button"
            onClick={onClose}
            className="flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-slate-500 dark:text-slate-350 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-all border border-slate-200/50 dark:border-slate-800 cursor-pointer"
          >
            {isRTL ? <ArrowRight className="w-4 h-4" /> : <ArrowLeft className="w-4 h-4" />}
            <span className="font-arabic font-extrabold">العودة للرئيسية</span>
          </button>
        </div>
      </header>

      {/* Main Double Column Page Card */}
      <div className="max-w-5xl w-full mx-auto px-4 sm:px-6 flex-1 flex items-center justify-center">
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="bg-white dark:bg-slate-900 w-full rounded-[2.5rem] shadow-2xl dark:shadow-slate-950/20 overflow-hidden flex flex-col md:flex-row min-h-[580px] border border-slate-100 dark:border-slate-800"
        >
          {/* Left / Side Branding Column */}
          <div className="hidden md:flex md:w-[42%] bg-gradient-to-br from-blue-600 to-indigo-700 relative overflow-hidden flex-col justify-between p-10 text-white select-none">
            {/* Soft decorative background image */}
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=1000')] bg-cover bg-center mix-blend-overlay opacity-15"></div>
            
            <div className="relative z-10 flex items-center gap-3">
               <div className="w-10 h-10 bg-white/10 backdrop-blur-md rounded-xl flex items-center justify-center">
                  <Heart className="w-5 h-5 text-white fill-current" />
               </div>
               <div>
                  <span className="text-lg font-black tracking-tight font-arabic block leading-tight">بوابة الأمان الصحي</span>
               </div>
            </div>

            <div className="relative z-10 space-y-3" dir="rtl">
              <span className="text-[10px] uppercase font-black tracking-widest text-indigo-200">الربط الالكتروني الآمن</span>
              <h2 className="text-3xl font-black leading-tight font-arabic">مرحباً بعودتك!</h2>
              <p className="text-slate-100/90 text-sm font-bold leading-relaxed font-arabic">
                سجل دخولك بالمنصة لمتابعة الاستشارات، استصدار الوصفات الطبية الرقمية، وحجز مواعيد الفحص الفوري بكل يسر وأمان.
              </p>
            </div>

            <div className="relative z-10 text-xs font-black text-indigo-200 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-300" />
              <span>نظام تشفير معتمد وطني وحكومي</span>
            </div>
          </div>

          {/* Right Form Column */}
          <div className="w-full md:w-[58%] p-8 sm:p-12 relative flex flex-col justify-center bg-slate-50/20 dark:bg-slate-900">
            
            <div className="max-w-md w-full mx-auto space-y-8" dir="rtl">
              <div className="text-right space-y-2">
                <span className="px-3 py-1 text-[10px] font-black tracking-wide text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/40 rounded-full border border-indigo-100 dark:border-indigo-900/30 uppercase font-arabic">أهلاً بك المريض والطبيب</span>
                <h3 className="text-3xl font-black text-slate-950 dark:text-white font-arabic leading-tight">تسجيل الدخول</h3>
                <p className="text-slate-500 dark:text-slate-400 font-bold font-arabic text-xs leading-none">الرجاء تقديم بيانات الاعتماد الموثقة لدخول لوحة التحكم</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* Error Output */}
                {error && (
                  <motion.div 
                    initial={{ scale: 0.95, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="bg-red-50 dark:bg-red-950/30 text-red-600 dark:text-red-400 p-4 rounded-2xl text-xs font-bold border border-red-200/50 flex items-center gap-2.5"
                  >
                    <AlertCircle className="w-5 h-5 shrink-0 text-red-500" />
                    <span className="font-arabic leading-normal">{error}</span>
                  </motion.div>
                )}

                {/* Input Fields */}
                <div className="space-y-4">
                  
                  {/* Email Field with leading icons and elegant labels */}
                  <div className="relative group/field">
                    <label className="block text-xs font-black text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1.5 font-arabic">البريد الإلكتروني المعتمد</label>
                    <div className="relative flex items-center bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-500/10 dark:focus-within:border-blue-400 transition-all duration-300">
                      <Mail className="absolute right-4 w-4 h-4 text-slate-405 group-focus-within/field:text-blue-500" />
                      <input 
                        type="text" 
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-transparent p-3.5 pr-11 text-sm font-semibold outline-none text-slate-800 dark:text-white placeholder:text-slate-300 dark:placeholder:text-slate-700 font-mono text-left"
                        placeholder="example@yourdomain.dz"
                        required
                        dir="ltr"
                      />
                    </div>
                  </div>

                  {/* Password Field */}
                  <div className="relative group/field">
                    <label className="block text-xs font-black text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1.5 font-arabic">كلمة المرور المشفرة</label>
                    <div className="relative flex items-center bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-500/10 dark:focus-within:border-blue-400 transition-all duration-300">
                      <Lock className="absolute right-4 w-4 h-4 text-slate-405 group-focus-within/field:text-blue-500" />
                      <input 
                        type="password" 
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full bg-transparent p-3.5 pr-11 text-sm font-semibold outline-none text-slate-800 dark:text-white font-mono placeholder:text-slate-300 dark:placeholder:text-slate-700 text-left"
                        placeholder="••••••••"
                        required
                        dir="ltr"
                      />
                    </div>
                  </div>
                </div>

                {/* Optional Preferences & Forget code details */}
                <div className="flex items-center justify-between">
                  <label className="flex items-center gap-2 cursor-pointer group select-none">
                    <div className="relative flex items-center justify-center w-5 h-5 border border-slate-350 dark:border-slate-700 rounded bg-white dark:bg-slate-950 group-hover:bg-slate-50 dark:group-hover:bg-slate-900 transition-all">
                      <input type="checkbox" className="absolute opacity-0 cursor-pointer w-full h-full" />
                      <Check className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400 stroke-[3] hidden checked:block" />
                    </div>
                    <span className="text-xs font-black text-slate-500 dark:text-slate-400 font-arabic">تذكرني في هذا المتصفح</span>
                  </label>
                  <button 
                    type="button" 
                    onClick={() => setIsForgotModalOpen(true)}
                    className="text-xs font-black text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors font-arabic cursor-pointer"
                  >
                    نسيت كلمة المرور؟
                  </button>
                </div>

                {/* Login Submission Trigger */}
                <button 
                  type="submit" 
                  disabled={loading}
                  className={`w-full ${loading ? 'opacity-80' : 'hover:brightness-110 active:scale-95'} bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-2xl py-4 font-black transition-all shadow-md shadow-blue-500/10 flex items-center justify-center gap-2 cursor-pointer text-sm`}
                >
                  {loading && <RefreshCw className="animate-spin w-4 h-4 text-white" />}
                  <span className="font-arabic font-extrabold">
                    {loading ? 'جاري التحقق من الهوية...' : 'تسجيل الدخول الآمن'}
                  </span>
                  {!loading && <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />}
                </button>

                {/* Google Sign-In Option */}
                <div className="relative flex py-1 items-center justify-center">
                  <div className="flex-grow border-t border-slate-200/60 dark:border-slate-800"></div>
                  <span className="flex-shrink mx-4 text-xs font-bold text-slate-400 dark:text-slate-500 font-arabic">أو سجل دخولك عبر</span>
                  <div className="flex-grow border-t border-slate-200/60 dark:border-slate-800"></div>
                </div>

                {/* Google user type selector */}
                <div className="space-y-2 p-3 bg-slate-100/50 dark:bg-slate-950/20 rounded-2xl border border-slate-200/30 dark:border-slate-800">
                  <span className="block text-right text-[11px] font-black text-slate-400 dark:text-slate-500 font-arabic">
                    اختر نوع الحساب المفضل للدخول عبر قوقل:
                  </span>
                  <div className="grid grid-cols-3 gap-1.5 p-1 bg-slate-100/80 dark:bg-slate-950/40 rounded-xl border border-slate-200/55 dark:border-slate-850">
                    <button
                      type="button"
                      onClick={() => setGoogleRole('patient')}
                      className={`py-2 px-1 text-[11px] font-bold rounded-lg transition-all flex items-center justify-center gap-1 cursor-pointer select-none ${
                        googleRole === 'patient'
                          ? 'bg-blue-600 text-white shadow-sm'
                          : 'text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200'
                      }`}
                    >
                      <User className="w-3.5 h-3.5" />
                      <span className="font-arabic">مريض</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setGoogleRole('doctor')}
                      className={`py-2 px-1 text-[11px] font-bold rounded-lg transition-all flex items-center justify-center gap-1 cursor-pointer select-none ${
                        googleRole === 'doctor'
                          ? 'bg-teal-600 text-white shadow-sm'
                          : 'text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200'
                      }`}
                    >
                      <Stethoscope className="w-3.5 h-3.5" />
                      <span className="font-arabic">طبيب</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setGoogleRole('ask')}
                      className={`py-2 px-1 text-[11px] font-bold rounded-lg transition-all flex items-center justify-center gap-1 cursor-pointer select-none ${
                        googleRole === 'ask'
                          ? 'bg-indigo-600 text-white shadow-sm'
                          : 'text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200'
                      }`}
                    >
                      <ShieldCheck className="w-3.5 h-3.5" />
                      <span className="font-arabic">كلاهما / اسألني</span>
                    </button>
                  </div>
                </div>

                <button 
                  type="button"
                  onClick={() => setShowGoogleModal(true)}
                  className="w-full bg-white dark:bg-slate-950 hover:bg-slate-50 dark:hover:bg-slate-900 text-slate-800 dark:text-white border border-slate-200 dark:border-slate-800 rounded-2xl py-3.5 font-bold transition-all shadow-sm flex items-center justify-center gap-3 cursor-pointer text-sm"
                >
                  <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v3.91h6.63c-.29 1.5-1.12 2.76-2.38 3.61v3h3.84c2.25-2.07 3.65-5.12 3.65-8.45z"/>
                    <path fill="#34A853" d="M12 24c3.24 0 5.97-1.07 7.96-2.91l-3.84-3c-1.07.72-2.44 1.16-4.12 1.16-3.17 0-5.85-2.14-6.81-5.02H1.24v3.1c1.97 3.92 6.01 6.57 10.76 6.57z"/>
                    <path fill="#FBBC05" d="M5.19 14.23c-.25-.72-.39-1.5-.39-2.3c0-.8.14-1.57.39-2.3V6.53H1.24C.45 8.11 0 9.89 0 11.93s.45 3.82 1.24 5.4l3.95-3.1z"/>
                    <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.22 0 12 0 7.25 0 3.2 2.65 1.24 6.57l3.95 3.1c.96-2.88 3.64-5.02 6.81-5.02z"/>
                  </svg>
                  <span className="font-arabic font-black">
                    {googleRole === 'patient' 
                      ? 'دخول المريض فورياً عبر Google' 
                      : googleRole === 'doctor' 
                        ? 'دخول الطبيب فورياً عبر Google' 
                        : 'الدخول الفوري المزدوج عبر Google'}
                  </span>
                </button>
              </form>

              {/* Secure instructions helper */}
              <div className="bg-slate-100/50 dark:bg-slate-950/40 p-4 rounded-2xl border border-slate-200/40 dark:border-slate-800 text-center text-[10px] font-bold text-slate-400 dark:text-slate-500 leading-normal font-arabic">
                 🔒 ملاحظة للمستخدم: بيانات حسابات المرضى التجريبية للتصفح يرجى استخدام (1) في البريد و(1) في الباسورد. للمهنيين الأطباء (2) في البريد و (2) في الباسورد.
              </div>

            </div>
          </div>
        </motion.div>
      </div>

      <GoogleAuthModal 
        isOpen={showGoogleModal}
        onClose={() => setShowGoogleModal(false)}
        isRTL={isRTL}
        onSuccess={handleGoogleSuccess}
        initialRole={googleRole}
      />

      <ForgotPasswordModal 
        isOpen={isForgotModalOpen}
        onClose={() => setIsForgotModalOpen(false)}
        isRTL={isRTL}
      />
    </div>
  );
}
