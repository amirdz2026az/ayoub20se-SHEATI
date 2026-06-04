import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { setDoc, doc } from 'firebase/firestore';
import { auth, db, handleFirestoreError, OperationType } from '../lib/firebase';
import { 
  X, 
  User, 
  Stethoscope, 
  ShieldCheck, 
  Check, 
  Eye, 
  EyeOff, 
  RefreshCw, 
  AlertCircle, 
  FileText, 
  Upload, 
  Calendar, 
  Mail, 
  Lock, 
  Phone, 
  MapPin, 
  Search, 
  ArrowLeft, 
  ArrowRight,
  Heart,
  Smile,
  ShieldAlert,
  Info
} from 'lucide-react';
import { NEW_MUNICIPALITIES } from '../data/municipalities';
import GoogleAuthModal from './GoogleAuthModal';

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

const BLOOD_TYPES = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

interface SignupFlowProps {
  onClose: () => void;
  isRTL: boolean;
  onSuccess?: () => void;
}

export default function SignupFlow({ onClose, isRTL, onSuccess }: SignupFlowProps) {
  const [step, setStep] = useState<'type_selection' | 'patient_form' | 'doctor_form' | 'success' | 'doctor_success'>('type_selection');
  const [showGoogleModal, setShowGoogleModal] = useState(false);
  const [googleRole, setGoogleRole] = useState<'patient' | 'doctor' | 'ask'>('ask');

  const handleGoogleSuccess = (googleEmail: string, googleName: string, role: 'patient' | 'doctor') => {
    setShowGoogleModal(false);
    if (role === 'doctor') {
      setStep('doctor_success');
    } else {
      setStep('success');
    }
  };
  
  // Form State
  const [formData, setFormData] = useState({
    firstNameAr: '', lastNameAr: '',
    firstNameFr: '', lastNameFr: '',
    dob: '',
    gender: '',
    bloodType: '',
    wilaya: '',
    baladiya: '',
    addressAr: '', addressFr: '',
    phone: '', confirmPhone: '',
    email: '', confirmEmail: '',
    password: '', confirmPassword: '',
    captchaInput: '',
    acceptedPrivacy: false,
    specialty: '',
    licenseFile: null as File | null,
    doctorateFile: null as File | null,
    idCardFile: null as File | null
  });

  const [captchaCode, setCaptchaCode] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showPrivacyModal, setShowPrivacyModal] = useState(false);
  const [wilayaSearch, setWilayaSearch] = useState('');
  const [showWilayaDropdown, setShowWilayaDropdown] = useState(false);
  const [baladiyaSearch, setBaladiyaSearch] = useState('');
  const [showBaladiyaDropdown, setShowBaladiyaDropdown] = useState(false);

  useEffect(() => {
    generateCaptcha();
  }, []);

  const generateCaptcha = () => {
    const chars = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const length = Math.floor(Math.random() * 3) + 4; // 4 to 6 chars
    let result = '';
    for (let i = 0; i < length; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setCaptchaCode(result);
  };

  const calculateAge = (dobString: string) => {
    if (!dobString) return '';
    const today = new Date();
    const birthDate = new Date(dobString);
    let age = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
        age--;
    }
    return age;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, fieldName: string) => {
    if (e.target.files && e.target.files[0]) {
      setFormData(prev => ({ ...prev, [fieldName]: e.target.files![0] }));
    }
  };

  const getPasswordStrength = (pass: string) => {
    let score = 0;
    if (pass.length >= 8) score++;
    if (/[A-Z]/.test(pass)) score++;
    if (/[0-9]/.test(pass)) score++;
    if (/[^A-Za-z0-9]/.test(pass)) score++;
    return score; // 0 to 4
  };

  const strengthScore = getPasswordStrength(formData.password);
  const strengthLabels = ['ضعيفة جداً', 'ضعيفة', 'متوسطة', 'قوية', 'قوية جداً'];
  const strengthColors = ['bg-red-500', 'bg-orange-500', 'bg-amber-500', 'bg-blue-500/80', 'bg-blue-600'];

  // Validations
  const age = calculateAge(formData.dob);
  const isLegalAge = age !== '' && (age as number) >= 19;
  const isPhoneMatch = formData.phone && formData.phone === formData.confirmPhone;
  const isEmailMatch = formData.email && formData.email === formData.confirmEmail;
  const isPasswordMatch = formData.password && formData.password === formData.confirmPassword;
  const isPhoneValid = /^\d{10}$/.test(formData.phone);
  const isCaptchaMatch = formData.captchaInput.toUpperCase() === captchaCode.toUpperCase();
  
  const canSubmit = 
    formData.firstNameAr && formData.lastNameAr &&
    formData.firstNameFr && formData.lastNameFr &&
    formData.dob && isLegalAge && formData.gender && formData.bloodType &&
    formData.wilaya && formData.baladiya &&
    formData.addressAr && formData.addressFr &&
    isPhoneValid && isPhoneMatch &&
    formData.email && isEmailMatch &&
    strengthScore >= 2 && isPasswordMatch &&
    formData.acceptedPrivacy && isCaptchaMatch &&
    (step === 'doctor_form' ? (
      formData.specialty && formData.licenseFile && formData.doctorateFile && formData.idCardFile
    ) : true);

  const [loading, setLoading] = useState(false);
  const [firebaseError, setFirebaseError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (canSubmit && !loading) {
      setLoading(true);
      setFirebaseError('');
      try {
        const userCredential = await createUserWithEmailAndPassword(auth, formData.email, formData.password);
        const user = userCredential.user;
        const targetRole = step === 'doctor_form' ? 'doctor' : 'patient';
        
        const profile = {
          uid: user.uid,
          email: formData.email,
          password: formData.password,
          name: `${formData.firstNameAr} ${formData.lastNameAr}`,
          role: targetRole,
          phone: formData.phone,
          wilaya: formData.wilaya,
          baladiya: formData.baladiya,
          specialty: step === 'doctor_form' ? (formData.specialty || '') : ''
        };
        
        await setDoc(doc(db, 'users', user.uid), profile);
        
        if (step === 'doctor_form') {
          setStep('doctor_success');
        } else {
          setStep('success');
        }
      } catch (err: any) {
        let errorMsg = err instanceof Error ? err.message : String(err);
        if (err?.code === 'auth/operation-not-allowed' || errorMsg.includes('auth/operation-not-allowed')) {
          errorMsg = "⚠️ خطأ في إعدادات المنصة: خيار التسجيل بالبريد الإلكتروني وكلمة المرور غير مفعّل في وحدة تحكم Firebase لمشروعك (athla-fi-sahtk). يرجى تفعيله باتباع خطوتين: \n1. اذهب وتصفح الرابط: console.firebase.google.com/project/athla-fi-sahtk/authentication/providers \n2. قم بتفعيل (Email/Password) واضغط على زر الحفظ (Save).";
        }
        setFirebaseError(errorMsg);
        console.error("Firebase Sign Up Error: ", err);
      } finally {
        setLoading(false);
      }
    }
  };

  const filteredWilayas = useMemo(() => {
    return WILAYAS.filter(w => w.includes(wilayaSearch));
  }, [wilayaSearch]);

  const filteredBaladiyas = useMemo(() => {
    const list = formData.wilaya ? (NEW_MUNICIPALITIES[formData.wilaya] || []) : [];
    if (!baladiyaSearch) return list;
    return list.filter(b => b.includes(baladiyaSearch));
  }, [formData.wilaya, baladiyaSearch]);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white transition-colors duration-300 flex flex-col justify-start pb-16" dir={isRTL ? 'rtl' : 'ltr'}>
      
      {/* Dynamic Top Elegant Header */}
      <header className="bg-white dark:bg-slate-900 border-b border-slate-150 dark:border-slate-800/90 py-5 px-6 sm:px-12 sticky top-0 z-40 backdrop-blur-md bg-white/90 dark:bg-slate-900/90 shadow-sm transition-colors duration-300">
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

          <h1 className="hidden sm:block text-base font-black text-slate-800 dark:text-slate-100 font-arabic">
            {step === 'type_selection' && 'إنشاء حساب جديد بالمنصة'}
            {step === 'patient_form' && 'تسجيل حساب جديد لمريض'}
            {step === 'doctor_form' && 'تقديم طلب الانضمام كطبيب ممارس'}
            {(step === 'success' || step === 'doctor_success') && 'اكتمال عملية التسجيل'}
          </h1>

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

      {/* Main Responsive Body Container */}
      <div className="max-w-4xl w-full mx-auto px-4 sm:px-6 mt-8 flex-1">
        
        {/* Step 1: Account Type Selection Custom Component */}
        {step === 'type_selection' && (
          <div className="space-y-10 animate-fade-in py-6">
            <div className="text-center space-y-3 max-w-xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-black text-slate-950 dark:text-white leading-tight font-arabic">مرحباً بك في بوابتك الصحية</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
              {/* Patient Selector Card */}
              <button
                onClick={() => setStep('patient_form')}
                className="group relative flex flex-col items-center p-7 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 rounded-[2.5rem] hover:border-blue-500 dark:hover:border-blue-400 shadow-sm hover:shadow-[0_24px_50px_rgba(59,130,246,0.12)] transition-all duration-300 text-right w-full cursor-pointer overflow-hidden"
              >
                {/* Decorative glowing gradient blur */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full blur-2xl group-hover:bg-blue-500/10 transition-colors" />
                
                <div className="relative w-20 h-20 rounded-2xl bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-6 border border-blue-100/50 dark:border-blue-900/35 group-hover:scale-110 transition-transform duration-300">
                  <User className="w-9 h-9" strokeWidth={1.5} />
                </div>

                <div className="text-center space-y-2">
                  <h3 className="text-xl font-black text-slate-900 dark:text-white font-arabic group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">حساب مريض (شخصي)</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-bold font-arabic max-w-[260px] mx-auto">
                    احجز مواعيدك الطبية فورياً، واحصل على استشارات مرئية، واحتفظ بملفك الصحي بأمان تام.
                  </p>
                </div>

                <div className="mt-6 flex items-center gap-1.5 text-xs font-black text-blue-600 dark:text-blue-400 font-arabic pt-2 border-t border-slate-50 dark:border-slate-800/50 w-full justify-center">
                  <span>ابدأ التسجيل الآن</span>
                  {isRTL ? <ArrowLeft className="w-3.5 h-3.5" /> : <ArrowRight className="w-3.5 h-3.5" />}
                </div>
              </button>

              {/* Doctor Selector Card */}
              <button
                onClick={() => setStep('doctor_form')}
                className="group relative flex flex-col items-center p-7 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 rounded-[2.5rem] hover:border-teal-500 dark:hover:border-teal-400 shadow-sm hover:shadow-[0_24px_50px_rgba(13,148,136,0.12)] transition-all duration-300 text-right w-full cursor-pointer overflow-hidden"
              >
                {/* Decorative glowing gradient blur */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-teal-500/5 rounded-full blur-2xl group-hover:bg-teal-500/10 transition-colors" />
                
                <div className="relative w-20 h-20 rounded-2xl bg-teal-50 dark:bg-teal-950/40 text-teal-600 dark:text-teal-400 flex items-center justify-center mb-6 border border-teal-100/50 dark:border-teal-900/35 group-hover:scale-110 transition-transform duration-300">
                  <Stethoscope className="w-9 h-9" strokeWidth={1.5} />
                </div>

                <div className="text-center space-y-2">
                  <h3 className="text-xl font-black text-slate-900 dark:text-white font-arabic group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors">حساب طبيب (ممارس معتمد)</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-bold font-arabic max-w-[260px] mx-auto">
                    احصل على عيادتك الرقمية المتكاملة، أدر مواعيد المرضى، وقدم خدمات الاستشارة المرئية المرخصة.
                  </p>
                </div>

                <div className="mt-6 flex items-center gap-1.5 text-xs font-black text-teal-600 dark:text-teal-400 font-arabic pt-2 border-t border-slate-50 dark:border-slate-800/50 w-full justify-center">
                  <span>تقديم طلب الانضمام</span>
                  {isRTL ? <ArrowLeft className="w-3.5 h-3.5" /> : <ArrowRight className="w-3.5 h-3.5" />}
                </div>
              </button>
            </div>

            {/* Separator & Google Registration */}
            <div className="relative flex py-2 items-center justify-center max-w-3xl mx-auto">
              <div className="flex-grow border-t border-slate-200 dark:border-slate-800/80"></div>
              <span className="flex-shrink mx-4 text-xs font-bold text-slate-400 dark:text-slate-500 font-arabic">أو للتسجيل السريع والآمن</span>
              <div className="flex-grow border-t border-slate-200 dark:border-slate-800/80"></div>
            </div>

            <div className="max-w-md mx-auto space-y-4">
              {/* Google user type selector */}
              <div className="space-y-2 p-3.5 bg-slate-100/50 dark:bg-slate-900/60 rounded-[2rem] border border-slate-200/50 dark:border-slate-800/80">
                <span className="block text-center text-[11px] font-black text-slate-400 dark:text-slate-500 font-arabic">
                  اختر نوع الحساب المفضل للتسجيل عبر قوقل:
                </span>
                <div className="grid grid-cols-3 gap-1.5 p-1 bg-slate-100 dark:bg-slate-950 rounded-xl border border-slate-200/50 dark:border-slate-900">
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
                className="w-full bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-850 active:scale-95 text-slate-705 dark:text-slate-200 border border-slate-200 dark:border-slate-800 rounded-[2rem] py-4 font-black transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-3 cursor-pointer"
              >
                <svg className="w-5.5 h-5.5 shrink-0" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v3.91h6.63c-.29 1.5-1.12 2.76-2.38 3.61v3h3.84c2.25-2.07 3.65-5.12 3.65-8.45z"/>
                  <path fill="#34A853" d="M12 24c3.24 0 5.97-1.07 7.96-2.91l-3.84-3c-1.07.72-2.44 1.16-4.12 1.16-3.17 0-5.85-2.14-6.81-5.02H1.24v3.1c1.97 3.92 6.01 6.57 10.76 6.57z"/>
                  <path fill="#FBBC05" d="M5.19 14.23c-.25-.72-.39-1.5-.39-2.3c0-.8.14-1.57.39-2.3V6.53H1.24C.45 8.11 0 9.89 0 11.93s.45 3.82 1.24 5.4l3.95-3.1z"/>
                  <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.22 0 12 0 7.25 0 3.2 2.65 1.24 6.57l3.95 3.1c.96-2.88 3.64-5.02 6.81-5.02z"/>
                </svg>
                <span className="font-arabic font-black text-sm">
                  {googleRole === 'patient' 
                    ? 'إنشاء حساب مريض فورياً بـ Google' 
                    : googleRole === 'doctor' 
                      ? 'تقديم طلب انضمام طبيب بـ Google' 
                      : 'إنشاء حساب فوري بـ Google'}
                </span>
              </button>
            </div>
          </div>
        )}

        {/* Step 2: Redesigned Input Form Area */}
        {(step === 'patient_form' || step === 'doctor_form') && (
          <form onSubmit={handleSubmit} className="space-y-8 animate-fade-in" dir="rtl">
            
            {/* Form Section 1: Redesigned Human Personal Details */}
            <div className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-[2rem] shadow-sm border border-slate-150 dark:border-slate-800/90 space-y-6">
              
              {/* Title Header with descriptive label */}
              <div className="flex items-center gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
                <div className="w-9 h-9 rounded-xl bg-blue-50 dark:bg-blue-900/30 text-blue-600 flex items-center justify-center">
                  <User className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-black text-slate-900 dark:text-white font-arabic leading-tight">1. البيانات الشخصية الثنائية</h3>
                  <p className="text-xs text-slate-400 font-bold font-arabic mt-0.5">يرجى إدخال اسمك ولقبك بدقة باللغتين العربية والفرنسية</p>
                </div>
              </div>

              {/* Grid Inputs Design - Dual Language */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* Name Arabic */}
                <div className="relative group/field">
                  <label className="block text-xs font-black text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1.5 font-arabic">
                    الاسم (بالعربية) <span className="text-red-500">*</span>
                  </label>
                  <div className="relative flex items-center bg-slate-50/70 dark:bg-slate-950/45 border border-slate-200/80 dark:border-slate-800/90 rounded-2xl focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-500/10 dark:focus-within:border-blue-400 dark:focus-within:ring-blue-400/5 transition-all duration-300">
                    <User className="absolute right-4 w-4 h-4 text-slate-400 transition-colors" />
                    <input
                      type="text"
                      name="firstNameAr"
                      value={formData.firstNameAr}
                      onChange={handleInputChange}
                      required
                      placeholder="مثال: محمد"
                      className="w-full bg-transparent p-3.5 pr-11 text-sm font-semibold outline-none text-slate-800 dark:text-white placeholder:text-slate-300 dark:placeholder:text-slate-600 font-arabic text-right"
                    />
                  </div>
                </div>

                {/* Last Name Arabic */}
                <div className="relative group/field">
                  <label className="block text-xs font-black text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1.5 font-arabic">
                    اللقب (بالعربية) <span className="text-red-500">*</span>
                  </label>
                  <div className="relative flex items-center bg-slate-50/70 dark:bg-slate-950/45 border border-slate-200/80 dark:border-slate-800/90 rounded-2xl focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-500/10 dark:focus-within:border-blue-400 dark:focus-within:ring-blue-400/5 transition-all duration-300">
                    <User className="absolute right-4 w-4 h-4 text-slate-400 transition-colors" />
                    <input
                      type="text"
                      name="lastNameAr"
                      value={formData.lastNameAr}
                      onChange={handleInputChange}
                      required
                      placeholder="مثال: بن علي"
                      className="w-full bg-transparent p-3.5 pr-11 text-sm font-semibold outline-none text-slate-800 dark:text-white placeholder:text-slate-300 dark:placeholder:text-slate-600 font-arabic text-right"
                    />
                  </div>
                </div>

                {/* Name French */}
                <div className="relative group/field">
                  <label className="block text-xs font-black text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1.5 font-arabic text-right">
                    First Name (French) <span className="text-red-500">*</span>
                  </label>
                  <div className="relative flex items-center bg-slate-50/70 dark:bg-slate-950/45 border border-slate-200/80 dark:border-slate-800/90 rounded-2xl focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-500/10 dark:focus-within:border-blue-400 dark:focus-within:ring-blue-400/5 transition-all duration-300">
                    <User className="absolute left-4 w-4 h-4 text-slate-400 transition-colors" />
                    <input
                      type="text"
                      name="firstNameFr"
                      value={formData.firstNameFr}
                      onChange={handleInputChange}
                      required
                      placeholder="e.g. Mohamed"
                      className="w-full bg-transparent p-3.5 pl-11 text-sm font-semibold outline-none text-slate-800 dark:text-white placeholder:text-slate-300 dark:placeholder:text-slate-600 text-left"
                      dir="ltr"
                    />
                  </div>
                </div>

                {/* Last Name French */}
                <div className="relative group/field">
                  <label className="block text-xs font-black text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1.5 font-arabic text-right">
                    Last Name (French) <span className="text-red-500">*</span>
                  </label>
                  <div className="relative flex items-center bg-slate-50/70 dark:bg-slate-950/45 border border-slate-200/80 dark:border-slate-800/90 rounded-2xl focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-500/10 dark:focus-within:border-blue-400 dark:focus-within:ring-blue-400/5 transition-all duration-300">
                    <User className="absolute left-4 w-4 h-4 text-slate-400 transition-colors" />
                    <input
                      type="text"
                      name="lastNameFr"
                      value={formData.lastNameFr}
                      onChange={handleInputChange}
                      required
                      placeholder="e.g. Benali"
                      className="w-full bg-transparent p-3.5 pl-11 text-sm font-semibold outline-none text-slate-800 dark:text-white placeholder:text-slate-300 dark:placeholder:text-slate-600 text-left"
                      dir="ltr"
                    />
                  </div>
                </div>
              </div>

              {/* Birth & Gender Container */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-3">
                {/* Date of Birth Selection */}
                <div className="md:col-span-2 relative">
                  <label className="block text-xs font-black text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1.5 font-arabic">
                    تاريخ الميلاد (السن القانوني 19 سنة فما فوق) <span className="text-red-500">*</span>
                  </label>
                  <div className="flex gap-3">
                    <div className="flex-1 relative flex items-center bg-slate-50/70 dark:bg-slate-950/45 border border-slate-200/80 dark:border-slate-800/90 rounded-2xl focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-500/10 dark:focus-within:border-blue-400 dark:focus-within:ring-blue-400/5 transition-all duration-300">
                      <Calendar className="absolute right-4 w-4 h-4 text-slate-400" />
                      <input 
                        type="date" 
                        name="dob" 
                        value={formData.dob} 
                        onChange={handleInputChange} 
                        required 
                        className={`w-full bg-transparent p-3.5 pr-11 text-sm font-bold outline-none text-slate-800 dark:text-white`} 
                      />
                    </div>
                    {/* Real-time Age Tracker Badge */}
                    <div className={`px-5 p-3.5 border rounded-2xl font-black text-sm shrink-0 flex items-center justify-center min-w-[100px] transition-all duration-300 ${
                      formData.dob && !isLegalAge 
                        ? 'bg-red-50 dark:bg-red-950/30 border-red-200 text-red-600 dark:text-red-400' 
                        : 'bg-emerald-50 dark:bg-emerald-950/20 border-emerald-100/70 text-emerald-600 dark:text-teal-400'
                    }`}>
                      {formData.dob ? `${age} سنة` : 'العمر الحسابي'}
                    </div>
                  </div>
                  {formData.dob && !isLegalAge && (
                    <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} className="text-xs font-black text-red-500 flex items-center gap-1.5 mt-2 font-arabic bg-red-500/5 dark:bg-red-500/10 p-2.5 rounded-xl border border-red-500/20">
                      <ShieldAlert className="w-4 h-4" />
                      عذراً، تفرِض منصة أتهلا في صحتك أن يكون السن 19 سنة فما فوق للتسجيل المستقل.
                    </motion.p>
                  )}
                </div>

                {/* Pure Redesigned Premium Gender Selector Cards */}
                <div>
                  <label className="block text-xs font-black text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1.5 font-arabic">
                    الجنس <span className="text-red-500">*</span>
                  </label>
                  <div className="flex gap-3 h-[50px]">
                    <label className="flex-1 flex items-center justify-center gap-2 border border-slate-200/80 dark:border-slate-800/90 rounded-2xl cursor-pointer hover:bg-blue-50/50 dark:hover:bg-blue-950/30 has-[:checked]:bg-blue-50 dark:has-[:checked]:bg-blue-950/50 has-[:checked]:border-blue-500 dark:has-[:checked]:border-blue-450 has-[:checked]:text-blue-600 dark:has-[:checked]:text-blue-400 transition-all font-black text-sm text-slate-600 dark:text-slate-200 select-none">
                      <input 
                        type="radio" 
                        name="gender" 
                        value="male" 
                        checked={formData.gender === 'male'}
                        onChange={handleInputChange}
                        className="hidden" 
                      />
                      <span className={`w-3.5 h-3.5 rounded-full border-2 border-slate-200 shrink-0 flex items-center justify-center ${formData.gender === 'male' ? 'border-blue-600 dark:border-blue-400 bg-blue-600 dark:bg-blue-400' : ''}`}>
                        {formData.gender === 'male' && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                      </span>
                      <span className="font-arabic font-extrabold text-xs">ذكر</span>
                    </label>
                    
                    <label className="flex-1 flex items-center justify-center gap-2 border border-slate-200/80 dark:border-slate-800/90 rounded-2xl cursor-pointer hover:bg-rose-50/50 dark:hover:bg-rose-950/20 has-[:checked]:bg-rose-50 dark:has-[:checked]:bg-rose-950/40 has-[:checked]:border-rose-400 dark:has-[:checked]:border-rose-450 has-[:checked]:text-rose-600 dark:has-[:checked]:text-rose-450 transition-all font-black text-sm text-slate-600 dark:text-slate-200 select-none">
                      <input 
                        type="radio" 
                        name="gender" 
                        value="female" 
                        checked={formData.gender === 'female'}
                        onChange={handleInputChange}
                        className="hidden" 
                      />
                      <span className={`w-3.5 h-3.5 rounded-full border-2 border-slate-200 shrink-0 flex items-center justify-center ${formData.gender === 'female' ? 'border-rose-500 dark:border-rose-400 bg-rose-500 dark:bg-rose-405' : ''}`}>
                        {formData.gender === 'female' && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                      </span>
                      <span className="font-arabic font-extrabold text-xs">أنثى</span>
                    </label>
                  </div>
                </div>
              </div>

              {/* Redesigned Premium Blood Type Grid Selector */}
              <div className="bg-slate-50/40 dark:bg-slate-950/20 p-4 rounded-2xl border border-slate-100 dark:border-slate-800/80 space-y-3">
                <span className="block text-xs font-black text-slate-500 dark:text-slate-400 tracking-wider font-arabic">زمرة الدم (فصيلة الدم) <span className="text-red-500">*</span></span>
                <div className="flex flex-wrap gap-2.5">
                  {BLOOD_TYPES.map(bt => {
                    const isChecked = formData.bloodType === bt;
                    return (
                      <label 
                        key={bt} 
                        className={`min-w-[54px] h-12 flex items-center justify-center border rounded-2xl cursor-pointer transition-all duration-200 font-bold select-none text-sm ${
                          isChecked 
                            ? 'bg-red-500 hover:bg-red-600 text-white border-red-500 shadow-[0_4px_12px_rgba(239,68,68,0.25)]' 
                            : 'bg-white dark:bg-slate-900 border-slate-250 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-red-50/40 dark:hover:bg-red-950/15 hover:border-red-200/50'
                        }`}
                      >
                        <input 
                          type="radio" 
                          name="bloodType" 
                          value={bt} 
                          checked={formData.bloodType === bt}
                          className="hidden" 
                          onChange={handleInputChange} 
                        />
                        <span dir="ltr">{bt}</span>
                      </label>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Form Section 2: Redesigned Address Details */}
            <div className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-[2rem] shadow-sm border border-slate-150 dark:border-slate-800/90 space-y-6">
              <div className="flex items-center gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
                <div className="w-9 h-9 rounded-xl bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 flex items-center justify-center">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-black text-slate-900 dark:text-white font-arabic leading-tight">
                    2. {step === 'doctor_form' ? 'معلومات وعناوين العيادة والنشاط' : 'معلومات وعناوين الإقامة'}
                  </h3>
                  <p className="text-xs text-slate-400 font-bold font-arabic mt-0.5">يرجى تحديد ولاية وبلدية العمل والنشاط لربطك بالمرضى القريبين</p>
                </div>
              </div>

              {/* Searching Wilaya and Baladiya with Dropdowns */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* Wilaya Field with Custom Search Dropdown */}
                <div className="relative">
                  <label className="block text-xs font-black text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1.5 font-arabic">
                    {step === 'doctor_form' ? 'ولاية العيادة' : 'ولاية الإقامة'} <span className="text-red-500">*</span>
                  </label>
                  <div className="relative flex items-center bg-slate-50/70 dark:bg-slate-950/45 border border-slate-200/80 dark:border-slate-800/90 rounded-2xl focus-within:border-indigo-500 focus-within:ring-4 focus-within:ring-indigo-500/10 dark:focus-within:border-indigo-400 transition-all duration-300">
                    <Search className="absolute right-4 w-4 h-4 text-slate-400" />
                    <input 
                      type="text" 
                      placeholder="ابحث برقم أو اسم الولاية..."
                      value={showWilayaDropdown ? wilayaSearch : formData.wilaya}
                      onChange={(e) => {
                        setWilayaSearch(e.target.value);
                        setShowWilayaDropdown(true);
                      }}
                      onFocus={() => {
                        setWilayaSearch('');
                        setShowWilayaDropdown(true);
                      }}
                      onBlur={() => setTimeout(() => setShowWilayaDropdown(false), 250)}
                      className="w-full bg-transparent p-3.5 pr-11 text-sm font-bold outline-none text-slate-800 dark:text-white placeholder:text-slate-350 dark:placeholder:text-slate-600 font-arabic"
                    />
                  </div>
                  {showWilayaDropdown && (
                    <motion.div initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} className="absolute z-20 left-0 right-0 mt-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl max-h-48 overflow-y-auto">
                      {filteredWilayas.length > 0 ? (
                        filteredWilayas.map(w => (
                          <div 
                            key={w} 
                            className="px-4 py-3 hover:bg-indigo-50/50 dark:hover:bg-indigo-950/30 cursor-pointer font-bold text-xs text-slate-700 dark:text-slate-200"
                            onMouseDown={() => {
                              setFormData(prev => ({...prev, wilaya: w, baladiya: ''}));
                              setWilayaSearch('');
                              setShowWilayaDropdown(false);
                            }}
                          >
                            {w}
                          </div>
                        ))
                      ) : (
                        <div className="px-4 py-3 text-slate-400 text-xs text-center font-bold font-arabic">لا توجد نتائج مطابقة</div>
                      )}
                    </motion.div>
                  )}
                </div>

                {/* Baladiya Field with Custom Search Dropdown */}
                <div className="relative">
                  <label className="block text-xs font-black text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1.5 font-arabic">
                    {step === 'doctor_form' ? 'بلدية العيادة' : 'بلدية الإقامة'} <span className="text-red-500">*</span>
                  </label>
                  <div className={`relative flex items-center bg-slate-50/70 dark:bg-slate-950/45 border border-slate-200/80 dark:border-slate-800/90 rounded-2xl transition-all duration-300 ${formData.wilaya ? 'focus-within:border-indigo-500 focus-within:ring-4 focus-within:ring-indigo-500/10' : 'opacity-60 cursor-not-allowed'}`}>
                    <Search className="absolute right-4 w-4 h-4 text-slate-400" />
                    <input 
                      type="text" 
                      placeholder={formData.wilaya ? "ابحث عن البلدية..." : "الرجاء اختيار الولاية أولاً"}
                      value={showBaladiyaDropdown ? baladiyaSearch : formData.baladiya}
                      onChange={(e) => {
                        setBaladiyaSearch(e.target.value);
                        setShowBaladiyaDropdown(true);
                      }}
                      onFocus={() => {
                        setBaladiyaSearch('');
                        setShowBaladiyaDropdown(true);
                      }}
                      onBlur={() => setTimeout(() => setShowBaladiyaDropdown(false), 250)}
                      disabled={!formData.wilaya}
                      required
                      className="w-full bg-transparent p-3.5 pr-11 text-sm font-bold outline-none text-slate-800 dark:text-white placeholder:text-slate-350 dark:placeholder:text-slate-600 font-arabic disabled:cursor-not-allowed"
                    />
                  </div>
                  {showBaladiyaDropdown && formData.wilaya && (
                    <motion.div initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} className="absolute z-20 left-0 right-0 mt-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl max-h-48 overflow-y-auto">
                      {filteredBaladiyas.length > 0 ? (
                        filteredBaladiyas.map(b => (
                          <div 
                            key={b} 
                            className="px-4 py-3 hover:bg-indigo-50/30 dark:hover:bg-indigo-950/30 cursor-pointer font-bold text-xs text-slate-700 dark:text-slate-200"
                            onMouseDown={() => {
                              setFormData(prev => ({...prev, baladiya: b}));
                              setBaladiyaSearch('');
                              setShowBaladiyaDropdown(false);
                            }}
                          >
                            {b}
                          </div>
                        ))
                      ) : (
                        <div className="px-4 py-3 text-slate-400 text-xs text-center font-bold font-arabic">لا توجد بلديات مطابقة</div>
                      )}
                    </motion.div>
                  )}
                </div>
              </div>

              {/* Exact Human Addresses */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* Address Arabic */}
                <div className="relative group/field">
                  <label className="block text-xs font-black text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1.5 font-arabic">
                    العنوان الكامل بالتفصيل (بالعربية) <span className="text-red-500">*</span>
                  </label>
                  <div className="relative flex items-center bg-slate-50/70 dark:bg-slate-950/45 border border-slate-200/80 dark:border-slate-800/90 rounded-2xl focus-within:border-indigo-500 focus-within:ring-4 focus-within:ring-indigo-500/10 dark:focus-within:border-indigo-400 transition-all duration-300">
                    <MapPin className="absolute right-4 w-4 h-4 text-slate-400" />
                    <input 
                      type="text" 
                      name="addressAr" 
                      value={formData.addressAr} 
                      onChange={handleInputChange} 
                      required 
                      placeholder="مثال: حي 500 مسكن، عمارة ب، شقة 5"
                      className="w-full bg-transparent p-3.5 pr-11 text-sm font-semibold outline-none text-slate-800 dark:text-white placeholder:text-slate-300 dark:placeholder:text-slate-600 font-arabic text-right"
                    />
                  </div>
                </div>

                {/* Address French */}
                <div className="relative group/field">
                  <label className="block text-xs font-black text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1.5 font-arabic text-right">
                    Full Address (French) <span className="text-red-500">*</span>
                  </label>
                  <div className="relative flex items-center bg-slate-50/70 dark:bg-slate-950/45 border border-slate-200/80 dark:border-slate-800/90 rounded-2xl focus-within:border-indigo-500 focus-within:ring-4 focus-within:ring-indigo-500/10 dark:focus-within:border-indigo-400 transition-all duration-300">
                    <MapPin className="absolute left-4 w-4 h-4 text-slate-400" />
                    <input 
                      type="text" 
                      name="addressFr" 
                      value={formData.addressFr} 
                      onChange={handleInputChange} 
                      required 
                      placeholder="e.g. Cité 500 Logements, Bat B, N° 5"
                      className="w-full bg-transparent p-3.5 pl-11 text-sm font-semibold outline-none text-slate-800 dark:text-white placeholder:text-slate-300 dark:placeholder:text-slate-600 text-left"
                      dir="ltr"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Exclusive Profession Section for Registered Doctors */}
            {step === 'doctor_form' && (
              <div className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-[2rem] shadow-sm border border-slate-150 dark:border-slate-800/90 space-y-6">
                <div className="flex items-center gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
                  <div className="w-9 h-9 rounded-xl bg-teal-50 dark:bg-teal-900/30 text-teal-600 flex items-center justify-center">
                    <Stethoscope className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-black text-slate-900 dark:text-white font-arabic leading-tight">3. التخصص والمستندات الطبية الرسمية</h3>
                    <p className="text-xs text-slate-400 font-bold font-arabic mt-0.5">يرجى رفع المستندات المهنية الثبوتية لتأكيد وترخيص حساب عيادتك الرقمية</p>
                  </div>
                </div>
                
                {/* Specialty */}
                <div className="relative group/field">
                  <label className="block text-xs font-black text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1.5 font-arabic">
                    التخصص الطبي الدقيق <span className="text-red-500">*</span>
                  </label>
                  <div className="relative flex items-center bg-slate-50/70 dark:bg-slate-950/45 border border-slate-200/80 dark:border-slate-800/90 rounded-2xl focus-within:border-teal-500 focus-within:ring-4 focus-within:ring-teal-500/10 dark:focus-within:border-teal-400 transition-all duration-300">
                    <Stethoscope className="absolute right-4 w-4 h-4 text-slate-400" />
                    <input 
                      type="text" 
                      name="specialty" 
                      value={formData.specialty} 
                      onChange={handleInputChange} 
                      required 
                      placeholder="مثال: طب الأطفال، أمراض القلب والشرايين، طب الغدد والسكري"
                      className="w-full bg-transparent p-3.5 pr-11 text-sm font-semibold outline-none text-slate-800 dark:text-white placeholder:text-slate-300 dark:placeholder:text-slate-600 font-arabic text-right"
                    />
                  </div>
                </div>

                {/* Redesigned Premium File Upload Block */}
                <span className="block text-xs font-black text-slate-500 dark:text-slate-400 tracking-wider font-arabic pt-2">المستندات المهنية الرسمية (اضغط أو اسحب لرفع الملفات بنسق PDF, JPG, PNG) <span className="text-red-500">*</span></span>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* License Upload */}
                  <div className="flex flex-col gap-1.5">
                    <span className="text-xs font-bold text-slate-700 dark:text-slate-300 font-arabic">رخصة مزاولة المهنة</span>
                    <label className="group relative flex flex-col items-center justify-center p-5 border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-2xl hover:border-teal-500 dark:hover:border-teal-400 bg-slate-50/40 dark:bg-slate-950/20 cursor-pointer hover:bg-teal-50/10 transition-all duration-300 text-center h-40">
                      {formData.licenseFile ? (
                        <div className="flex flex-col items-center gap-2">
                          <Check className="w-8 h-8 text-emerald-500" />
                          <span className="text-xs font-bold text-emerald-600 dark:text-emerald-450 truncate max-w-[140px]">{formData.licenseFile.name}</span>
                          <span className="text-[10px] text-slate-400">ملف تم رفعه بنجاح</span>
                        </div>
                      ) : (
                        <div className="flex flex-col items-center gap-1.5 text-center">
                          <Upload className="w-6 h-6 text-teal-500 group-hover:scale-110 transition-transform duration-200" />
                          <span className="text-[11px] font-black text-slate-600 dark:text-slate-300 font-arabic">تحميل الرخصة المهنية</span>
                          <span className="text-[9px] text-slate-400 font-semibold font-arabic">أقصى حجم: 10 ميجا</span>
                        </div>
                      )}
                      <input type="file" className="hidden" accept=".pdf,.jpg,.jpeg,.png" onChange={(e) => handleFileChange(e, 'licenseFile')} />
                    </label>
                  </div>

                  {/* Doctorate Degree Degree */}
                  <div className="flex flex-col gap-1.5">
                    <span className="text-xs font-bold text-slate-700 dark:text-slate-300 font-arabic">شهادة الدكتوراه في الطب</span>
                    <label className="group relative flex flex-col items-center justify-center p-5 border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-2xl hover:border-teal-500 dark:hover:border-teal-400 bg-slate-50/40 dark:bg-slate-950/20 cursor-pointer hover:bg-teal-50/10 transition-all duration-300 text-center h-40">
                      {formData.doctorateFile ? (
                        <div className="flex flex-col items-center gap-2">
                          <Check className="w-8 h-8 text-emerald-500" />
                          <span className="text-xs font-bold text-emerald-600 dark:text-emerald-450 truncate max-w-[140px]">{formData.doctorateFile.name}</span>
                          <span className="text-[10px] text-slate-400">ملف تم رفعه بنجاح</span>
                        </div>
                      ) : (
                        <div className="flex flex-col items-center gap-1.5 text-center">
                          <Upload className="w-6 h-6 text-teal-500 group-hover:scale-110 transition-transform duration-200" />
                          <span className="text-[11px] font-black text-slate-600 dark:text-slate-300 font-arabic">تحميل الشهادة العلمية</span>
                          <span className="text-[9px] text-slate-400 font-semibold font-arabic">أقصى حجم: 10 ميجا</span>
                        </div>
                      )}
                      <input type="file" className="hidden" accept=".pdf,.jpg,.jpeg,.png" onChange={(e) => handleFileChange(e, 'doctorateFile')} />
                    </label>
                  </div>

                  {/* ID Card File */}
                  <div className="flex flex-col gap-1.5">
                    <span className="text-xs font-bold text-slate-700 dark:text-slate-300 font-arabic">بطاقة التعريف الوطنية</span>
                    <label className="group relative flex flex-col items-center justify-center p-5 border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-2xl hover:border-teal-500 dark:hover:border-teal-400 bg-slate-50/40 dark:bg-slate-950/20 cursor-pointer hover:bg-teal-50/10 transition-all duration-300 text-center h-40">
                      {formData.idCardFile ? (
                        <div className="flex flex-col items-center gap-2">
                          <Check className="w-8 h-8 text-emerald-500" />
                          <span className="text-xs font-bold text-emerald-600 dark:text-emerald-450 truncate max-w-[140px]">{formData.idCardFile.name}</span>
                          <span className="text-[10px] text-slate-400">ملف تم رفعه بنجاح</span>
                        </div>
                      ) : (
                        <div className="flex flex-col items-center gap-1.5 text-center">
                          <Upload className="w-6 h-6 text-teal-500 group-hover:scale-110 transition-transform duration-200" />
                          <span className="text-[11px] font-black text-slate-600 dark:text-slate-300 font-arabic">تحميل بطاقة الهوية</span>
                          <span className="text-[9px] text-slate-400 font-semibold font-arabic">أقصى حجم: 10 ميجا</span>
                        </div>
                      )}
                      <input type="file" className="hidden" accept=".pdf,.jpg,.jpeg,.png" onChange={(e) => handleFileChange(e, 'idCardFile')} />
                    </label>
                  </div>
                </div>
              </div>
            )}

            {/* Form Section 3: Redesigned Contact & Secure Parameters */}
            <div className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-[2rem] shadow-sm border border-slate-150 dark:border-slate-800/90 space-y-6">
              <div className="flex items-center gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
                <div className="w-9 h-9 rounded-xl bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 flex items-center justify-center">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-black text-slate-900 dark:text-white font-arabic leading-tight">
                    {step === 'doctor_form' ? '4. قنوات التواصل ومعايير الأمان' : '3. قنوات التواصل ومعايير الأمان'}
                  </h3>
                  <p className="text-xs text-slate-400 font-bold font-arabic mt-0.5">يرجى إدخال حسابك وتأكيده مع تفعيل كلمة مرور قوية للأمان المتقدم</p>
                </div>
              </div>

              {/* Grid Inputs - Phone */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* Phone Field */}
                <div className="relative group/field">
                  <label className="block text-xs font-black text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1.5 font-arabic">
                    رقم الهاتف (10 أرقام بدءاً بـ 0) <span className="text-red-500">*</span>
                  </label>
                  <div className={`relative flex items-center bg-slate-50/70 dark:bg-slate-950/45 border rounded-2xl transition-all duration-300 ${formData.phone && !isPhoneValid ? 'border-red-400' : 'border-slate-200 focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-500/10'}`}>
                    <Phone className="absolute right-4 w-4 h-4 text-slate-400" />
                    <input 
                      type="tel" 
                      name="phone" 
                      value={formData.phone} 
                      onChange={handleInputChange} 
                      maxLength={10}
                      required 
                      placeholder="05XXXXXXXX"
                      className="w-full bg-transparent p-3.5 pr-11 text-sm font-semibold outline-none text-slate-800 dark:text-white font-mono placeholder:text-slate-300 dark:placeholder:text-slate-600 text-left"
                      dir="ltr"
                    />
                  </div>
                  {formData.phone && !isPhoneValid && (
                    <span className="text-[10px] font-bold text-red-500 mt-1 block font-arabic leading-none">يجب إدخال 10 أرقام صحيحة</span>
                  )}
                </div>

                {/* Confirm Phone Field */}
                <div className="relative group/field">
                  <label className="block text-xs font-black text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1.5 font-arabic">
                    تأكيد رقم الهاتف <span className="text-red-500">*</span>
                  </label>
                  <div className={`relative flex items-center bg-slate-50/70 dark:bg-slate-950/45 border rounded-2xl transition-all duration-300 ${formData.confirmPhone && !isPhoneMatch ? 'border-red-400' : 'border-slate-200 focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-500/10'}`}>
                    <Phone className="absolute right-4 w-4 h-4 text-slate-400" />
                    <input 
                      type="tel" 
                      name="confirmPhone" 
                      value={formData.confirmPhone} 
                      onChange={handleInputChange} 
                      maxLength={10}
                      required 
                      placeholder="أعد إدخال رقم هاتف الجوال..."
                      className="w-full bg-transparent p-3.5 pr-11 text-sm font-semibold outline-none text-slate-800 dark:text-white font-mono placeholder:text-slate-300 dark:placeholder:text-slate-600 text-left"
                      dir="ltr"
                    />
                  </div>
                  {formData.confirmPhone && !isPhoneMatch && (
                    <span className="text-[10px] font-bold text-red-500 mt-1 block font-arabic leading-none">أرقام الهواتف غير متطابقة</span>
                  )}
                </div>
              </div>

              {/* Grid Inputs - Email */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* Email Field */}
                <div className="relative group/field">
                  <label className="block text-xs font-black text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1.5 font-arabic text-right">
                    البريد الإلكتروني <span className="text-red-500">*</span>
                  </label>
                  <div className="relative flex items-center bg-slate-50/70 dark:bg-slate-950/45 border border-slate-200/80 dark:border-slate-800/90 rounded-2xl focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-500/10 dark:focus-within:border-blue-400 transition-all duration-300">
                    <Mail className="absolute left-4 w-4 h-4 text-slate-400" />
                    <input 
                      type="email" 
                      name="email" 
                      value={formData.email} 
                      onChange={handleInputChange} 
                      required 
                      placeholder="example@yourdomain.dz"
                      className="w-full bg-transparent p-3.5 pl-11 text-sm font-semibold outline-none text-slate-800 dark:text-white placeholder:text-slate-300 dark:placeholder:text-slate-600 text-left"
                      dir="ltr"
                    />
                  </div>
                </div>

                {/* Confirm Email Field */}
                <div className="relative group/field">
                  <label className="block text-xs font-black text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1.5 font-arabic text-right">
                    تأكيد البريد الإلكتروني <span className="text-red-500">*</span>
                  </label>
                  <div className={`relative flex items-center bg-slate-50/70 dark:bg-slate-950/45 border rounded-2xl transition-all duration-300 ${formData.confirmEmail && !isEmailMatch ? 'border-red-400' : 'border-slate-200 focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-500/10'}`}>
                    <Mail className="absolute left-4 w-4 h-4 text-slate-400" />
                    <input 
                      type="email" 
                      name="confirmEmail" 
                      value={formData.confirmEmail} 
                      onChange={handleInputChange} 
                      required 
                      placeholder="أعد إدخال البريد الإلكتروني..."
                      className="w-full bg-transparent p-3.5 pl-11 text-sm font-semibold outline-none text-slate-800 dark:text-white placeholder:text-slate-300 dark:placeholder:text-slate-600 text-left"
                      dir="ltr"
                    />
                  </div>
                  {formData.confirmEmail && !isEmailMatch && (
                    <span className="text-[10px] font-bold text-red-500 mt-1 block font-arabic leading-none">البريد الإلكتروني المدخل غير متطابق</span>
                  )}
                </div>
              </div>

              {/* Grid Inputs - Double Password Strength Indicator */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* Password Input */}
                <div className="relative group/field">
                  <label className="block text-xs font-black text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1.5 font-arabic">
                    إنشاء كلمة مرور قوية <span className="text-red-500">*</span>
                  </label>
                  <div className="relative flex items-center bg-slate-50/70 dark:bg-slate-950/45 border border-slate-200/80 dark:border-slate-800/90 rounded-2xl focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-500/10 dark:focus-within:border-blue-400 transition-all duration-300">
                    <Lock className="absolute right-4 w-4 h-4 text-slate-400" />
                    <input 
                      type={showPassword ? "text" : "password"} 
                      name="password" 
                      value={formData.password} 
                      onChange={handleInputChange} 
                      required 
                      placeholder="رقم، رمز، حرف كبير (8 خانات على الأقل)..."
                      className="w-full bg-transparent p-3.5 pr-11 pl-12 text-sm font-semibold outline-none text-slate-800 dark:text-white font-mono placeholder:text-slate-300 dark:placeholder:text-slate-600 text-left"
                      dir="ltr"
                    />
                    <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:text-slate-300 cursor-pointer">
                      {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                  {formData.password && (
                    <div className="flex items-center gap-2 mt-2">
                      <div className="flex-1 h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden flex">
                        {[...Array(4)].map((_, i) => (
                          <div key={i} className={`flex-1 border-r border-white dark:border-slate-900 last:border-0 ${i < Math.max(1, strengthScore) ? strengthColors[strengthScore] : 'bg-transparent'}`} />
                        ))}
                      </div>
                      <span className={`text-[10px] font-black ${strengthColors[strengthScore].replace('bg-', 'text-')}`}>
                        قوة الأمان: {strengthLabels[strengthScore]}
                      </span>
                    </div>
                  )}
                </div>

                {/* Confirm Password Input */}
                <div className="relative group/field">
                  <label className="block text-xs font-black text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1.5 font-arabic">
                    تأكيد كلمة المرور <span className="text-red-500">*</span>
                  </label>
                  <div className={`relative flex items-center bg-slate-50/70 dark:bg-slate-950/45 border rounded-2xl transition-all duration-300 ${formData.confirmPassword && !isPasswordMatch ? 'border-red-400' : 'border-slate-200 focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-500/10'}`}>
                    <Lock className="absolute right-4 w-4 h-4 text-slate-400" />
                    <input 
                      type={showPassword ? "text" : "password"} 
                      name="confirmPassword" 
                      value={formData.confirmPassword} 
                      onChange={handleInputChange} 
                      required 
                      placeholder="أعد كتابة كلمة المرور المذكورة..."
                      className="w-full bg-transparent p-3.5 pr-11 text-sm font-semibold outline-none text-slate-800 dark:text-white font-mono placeholder:text-slate-300 dark:placeholder:text-slate-600 text-left"
                      dir="ltr"
                    />
                  </div>
                  {formData.confirmPassword && !isPasswordMatch && (
                    <span className="text-[10px] font-bold text-red-500 mt-1 block font-arabic leading-none">كلمات المرور لا تتطابق</span>
                  )}
                </div>
              </div>
            </div>

            {/* Form Section 4: Privacy Agreement, Dynamic Captcha Shield, & Checkout */}
            <div className="bg-gradient-to-br from-blue-500/5 to-indigo-500/5 dark:from-blue-900/10 dark:to-indigo-950/10 p-6 sm:p-8 rounded-[2rem] border border-blue-500/10 dark:border-blue-900/20 flex flex-col items-center text-center space-y-6">
              
              {/* Privacy Checkbox */}
              <label className="flex items-start gap-3 cursor-pointer group select-none max-w-xl text-right">
                <div className="relative flex items-center justify-center w-6 h-6 border-2 border-blue-600 dark:border-blue-400 rounded-lg bg-white dark:bg-slate-900 mt-0.5 group-hover:bg-blue-50 dark:group-hover:bg-blue-950/40 transition-all shrink-0">
                  <input 
                    type="checkbox" 
                    name="acceptedPrivacy"
                    checked={formData.acceptedPrivacy}
                    onChange={(e) => setFormData(prev => ({...prev, acceptedPrivacy: e.target.checked}))}
                    className="absolute opacity-0 w-full h-full cursor-pointer"
                  />
                  {formData.acceptedPrivacy && <Check className="w-4 h-4 text-blue-600 dark:text-blue-400 stroke-[3]" />}
                </div>
                <div className="text-sm">
                  <span className="font-bold text-slate-700 dark:text-slate-200 text-sm font-arabic">قرأت وأوافق تماماً على </span>
                  <button type="button" onClick={() => setShowPrivacyModal(true)} className="text-blue-600 dark:text-blue-400 font-extrabold underline underline-offset-4 hover:text-blue-700 dark:hover:text-blue-300 transition-all font-arabic inline-block">
                    سياسة الخصوصية والشروط العامة لمنصة أتهلا في صحتك
                  </button>
                </div>
              </label>

              {/* Dynamic Captcha Shield Container */}
              <div className="bg-white dark:bg-slate-900/80 backdrop-blur-sm p-4 rounded-2xl shadow-sm border border-slate-150 dark:border-slate-800/80 w-full max-w-md flex flex-col sm:flex-row items-center gap-4">
                <div className="flex-1 w-full text-right">
                  <label className="block text-[11px] font-black text-slate-500 dark:text-slate-400 mb-1.5 font-arabic">التحقق الأمني من الهوية البشرية <span className="text-red-500">*</span></label>
                  <input 
                    type="text" 
                    name="captchaInput" 
                    value={formData.captchaInput} 
                    onChange={handleInputChange} 
                    placeholder="أدخل الرمز الجانبي..."
                    className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 dark:focus:border-blue-400 outline-none text-center font-mono font-black tracking-[0.2em] uppercase text-sm text-slate-800 dark:text-white"
                    dir="ltr"
                  />
                </div>
                
                {/* Visual Captcha representation with cross lines */}
                <div className="flex flex-row sm:flex-col items-center justify-center gap-1.5 shrink-0 bg-slate-100/50 dark:bg-slate-950 p-2 rounded-xl">
                  <div 
                    className="px-4 py-2 bg-slate-850 text-sky-450 font-mono font-black text-lg rounded-xl tracking-[0.25em] select-none text-center shadow-inner relative overflow-hidden"
                    style={{ textDecoration: 'line-through decoration-slate-600 decoration-[3px]' }}
                    title="الرمز الأمني للتأكيد"
                  >
                    {/* Background visual slashes */}
                    <div className="absolute inset-0 opacity-20 bg-gradient-to-br from-indigo-500/40 via-transparent to-teal-500/40 pointer-events-none" />
                    <span className="relative z-10 font-bold tracking-widest text-blue-600 dark:text-cyan-400">{captchaCode}</span>
                  </div>
                  <button type="button" onClick={generateCaptcha} className="text-[10px] text-slate-400 dark:text-slate-350 hover:text-slate-700 dark:hover:text-slate-200 flex items-center gap-1 font-bold cursor-pointer bg-white dark:bg-slate-900 px-2 py-1 rounded-lg border border-slate-200/50 dark:border-slate-800">
                    <RefreshCw className="w-3 h-3 text-indigo-500" /> تحديث الرمز
                  </button>
                </div>
              </div>

              {/* Submit Registration Button */}
              <div className="w-full max-w-md pt-2 space-y-4">
                {firebaseError && (
                  <div className="p-4 bg-red-50 dark:bg-red-950/20 text-red-650 dark:text-red-400 border border-red-200/50 dark:border-red-900/30 rounded-2xl flex items-center gap-3 text-sm font-bold font-arabic">
                    <AlertCircle className="w-5 h-5 shrink-0" />
                    <span>{firebaseError}</span>
                  </div>
                )}

                <button 
                  type="submit" 
                  disabled={!canSubmit || loading}
                  className={`w-full py-4 rounded-2xl font-black text-base transition-all duration-300 transform shadow-md relative overflow-hidden flex items-center justify-center gap-2.5 ${
                    canSubmit && !loading
                      ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white cursor-pointer hover:brightness-110 active:scale-95 shadow-blue-500/10' 
                      : 'bg-slate-200 dark:bg-slate-800 text-slate-400 dark:text-slate-500 cursor-not-allowed border border-slate-300/30'
                  }`}
                >
                  {loading && <RefreshCw className="animate-spin w-5 h-5 text-white" />}
                  <span className="font-arabic font-extrabold">
                    {loading ? 'جاري إنشاء الحساب...' : 'إرسال وإنشاء حساب بالمنصة'}
                  </span>
                </button>
                
                {/* Detailed Validation Helper Error Output */}
                {!canSubmit && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center gap-1.5 text-center">
                    {formData.dob && !isLegalAge && (
                      <p className="text-xs font-black text-red-500 flex items-center gap-1 bg-red-50 dark:bg-red-950/20 px-3.5 py-1.5 rounded-xl border border-red-150">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        عجل التسجيل متوقف! عمرك {age} سنة وهو دون الـ 19 سنة التشريعية.
                      </p>
                    )}
                    <p className="text-[11px] text-slate-400/80 dark:text-slate-400/90 font-bold flex items-center gap-1 justify-center max-w-xs mx-auto">
                      <Info className="w-3.5 h-3.5 shrink-0 text-slate-400" /> يرجى ملء الحقول الثبوتية كاملة بالنموذج وتأكيد تطابق كلمة المرور، الرمز الأمني، والموافقة على سياسة الخصوصية.
                    </p>
                  </motion.div>
                )}
              </div>
            </div>
          </form>
        )}

        {/* Step 3: Patient Success Screen Design */}
        {step === 'success' && (
          <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-850 p-8 sm:p-12 rounded-[2.5rem] shadow-xl text-center space-y-7 animate-fade-in max-w-xl mx-auto">
            <div className="w-20 h-20 bg-emerald-50 dark:bg-emerald-950/30 rounded-3xl flex items-center justify-center mx-auto relative border border-emerald-100">
              <div className="absolute inset-0 bg-emerald-400 rounded-3xl animate-ping opacity-25"></div>
              <Check className="w-10 h-10 text-emerald-600 stroke-[3.5]" />
            </div>

            <div className="space-y-3">
              <h2 className="text-2xl md:text-3xl font-black text-slate-900 dark:text-white font-arabic">أهلاً ومرحباً بك في أتهلا في صحتك 👋</h2>
              <p className="text-sm text-slate-500 dark:text-slate-350 font-bold font-arabic leading-relaxed">
                تم إنشاء حسابك الشخصي كمريض بنجاح تام وتم تفعيل ملفك الصحي الرقمي في أطقم الاستجابة الفورية.
              </p>
            </div>

            <div className="bg-blue-50/50 dark:bg-blue-950/20 p-5 rounded-2xl border border-blue-100/50 text-center text-xs max-w-md mx-auto leading-relaxed font-bold text-blue-900 dark:text-blue-350 font-arabic">
              🛡️ معلوماتك الطبية وبياناتك الشخصية تخضع بالكامل لتشفير عالي الأمان بنظام (HIPAA Standards SSL)، ولا يتم كشفها إلا للأطباء الذين تمنحهم أنت الصلاحية الكاملة للاطلاع.
            </div>

            <div className="pt-2">
              <button 
                type="button"
                onClick={onSuccess || onClose}
                className="px-10 py-4 bg-slate-900 hover:bg-slate-800 text-white dark:bg-blue-600 dark:hover:bg-blue-700 rounded-2xl text-sm font-black transition-all cursor-pointer shadow-md hover:scale-[1.02]"
              >
                <span className="font-arabic font-extrabold">الذهاب للوحة التحكم الشخصية مريض</span>
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Doctor Approval Pending Success Screen Design */}
        {step === 'doctor_success' && (
          <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-850 p-8 sm:p-12 rounded-[2.5rem] shadow-xl text-center space-y-7 animate-fade-in max-w-xl mx-auto">
            <div className="w-20 h-20 bg-teal-50 dark:bg-teal-950/30 rounded-3xl flex items-center justify-center mx-auto relative border border-teal-100">
              <div className="absolute inset-0 bg-teal-400 rounded-3xl animate-ping opacity-25"></div>
              <Smile className="w-10 h-10 text-teal-600" />
            </div>

            <div className="space-y-3">
              <h2 className="text-2xl md:text-3xl font-black text-slate-900 dark:text-white font-arabic">مرحباً بك دكتور في "أتهلا في صحتك" 👨‍⚕️</h2>
              <p className="text-sm text-slate-500 dark:text-slate-350 font-bold font-arabic leading-relaxed">
                نشكركم جزيل الشكر لطلب الانضمام إلى الكوادر المعتمدة الممارسة في تسيير خدمات الطب والعيادات الجزائرية للخدمة الرقمية.
              </p>
            </div>

            <div className="bg-teal-50/40 dark:bg-teal-950/20 p-5 rounded-2xl border border-teal-100/50 text-center text-xs max-w-md mx-auto leading-relaxed font-bold text-teal-905 dark:text-teal-350 font-arabic">
              📂 لقد تم استلام رخصة ممارسة المهنة ومستند الدكتوراه بنجاح. سيقوم فريق التدقيق والرقابة الطبية بمراجعة الوثائق المرفقة في غضون 24 ساعة كحد أقصى وسيتم مراسلتكم بالبريد للتفعيل النهائي للعيادة المعتمدة.
            </div>

            <div className="pt-2">
              <button 
                type="button"
                onClick={onSuccess || onClose}
                className="px-10 py-4 bg-slate-900 hover:bg-slate-800 text-white dark:bg-teal-600 dark:hover:bg-teal-700 rounded-2xl text-sm font-black transition-all cursor-pointer shadow-md hover:scale-[1.02]"
              >
                <span className="font-arabic font-extrabold">الذهاب للملف الطبي التجريبي دكتور</span>
              </button>
            </div>
          </div>
        )}

      </div>

      {/* Embedded Redesigned Privacy Policy Modal Helper */}
      {showPrivacyModal && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center bg-slate-950/50 backdrop-blur-sm p-4">
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="bg-white dark:bg-slate-900 rounded-3xl shadow-2xl w-full max-w-3xl max-h-[85vh] flex flex-col border border-slate-100 dark:border-slate-800">
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 dark:border-slate-800">
              <h2 className="text-lg font-black text-blue-900 dark:text-blue-400 font-arabic">📄 سياسة خيارات الخصوصية للمستخدم والمهنيين</h2>
              <button type="button" onClick={() => setShowPrivacyModal(false)} className="p-2 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-6 bg-slate-50 dark:bg-slate-950 text-right leading-relaxed text-sm font-arabic font-semibold space-y-6" dir="rtl">
              <div className="bg-blue-500/5 p-4 rounded-xl border border-blue-500/10 mb-4">
                أخر تحديث لعام 2026: تلتزم إدارة "أتهلا في صحتك" بحفظ سرية السيرة الطبية بموجب القوانين والتشريعات الجزائرية لحفظ كرامة المريض وحماية السجلات من أي إرسال أو وصول تجاري.
              </div>
              <p>تتمحور سرية معلوماتك في النقاط التالية:</p>
              <ul className="list-disc list-inside space-y-2">
                <li>لا يتم تسريب سجلات الفصائل، التشخيص، أو التاريخ المرضي مطلقاً.</li>
                <li>الطبيب المعتمد يلتزم بقسم المهنة الطبي في تصفح وفحص معلوماتكم.</li>
                <li>تتم الاتصالات المشهودة لخدمات التيليكوم ومحادثة الفيديو عبر سيرفرات تضمن خوارزمية تشفير نظير لنظير (P2P).</li>
              </ul>
            </div>

            <div className="p-4 border-t border-slate-100 dark:border-slate-800 flex justify-end">
              <button 
                type="button"
                onClick={() => {
                  setFormData(prev => ({...prev, acceptedPrivacy: true}));
                  setShowPrivacyModal(false);
                }}
                className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-black cursor-pointer shadow-sm"
              >
                الموافقة وتفعيل خانة الاختيار
              </button>
            </div>
          </motion.div>
        </div>
      )}

      <GoogleAuthModal 
        isOpen={showGoogleModal}
        onClose={() => setShowGoogleModal(false)}
        isRTL={isRTL}
        onSuccess={handleGoogleSuccess}
        initialRole={googleRole}
      />

    </div>
  );
}
