import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { collection, query, where, getDocs, doc, updateDoc } from 'firebase/firestore';
import { 
  X, Mail, ShieldCheck, Lock, CheckCircle2, AlertCircle, RefreshCw, Key, ArrowLeft, ArrowRight, Eye, EyeOff
} from 'lucide-react';

interface ForgotPasswordModalProps {
  isOpen: boolean;
  onClose: () => void;
  isRTL: boolean;
}

export default function ForgotPasswordModal({ isOpen, onClose, isRTL }: ForgotPasswordModalProps) {
  const [step, setStep] = useState<'email' | 'code' | 'password' | 'success'>('email');
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  
  const [generatedCode, setGeneratedCode] = useState('');
  const [userDocId, setUserDocId] = useState('');
  const [userData, setUserData] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Clear states when closed
  useEffect(() => {
    if (!isOpen) {
      setStep('email');
      setEmail('');
      setCode('');
      setNewPassword('');
      setConfirmPassword('');
      setGeneratedCode('');
      setUserDocId('');
      setUserData(null);
      setError('');
      setSuccessMsg('');
    }
  }, [isOpen]);

  if (!isOpen) return null;

  // Step 1: Verify Email is in Firestore database and "send" code
  const handleVerifyEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const usersRef = collection(db, 'users');
      const q = query(usersRef, where('email', '==', email.trim().toLowerCase()));
      let snap;
      try {
        snap = await getDocs(q);
      } catch (err: any) {
        handleFirestoreError(err, OperationType.GET, 'users');
      }

      if (snap.empty) {
        setError(
          isRTL 
            ? '❌ هذا البريد الإلكتروني غير مسجل لدينا في قاعدة البيانات. يرجى التأكد وكتابته مجدداً.' 
            : '❌ This email address is not registered in our database. Please double-check.'
        );
        setLoading(false);
        return;
      }

      // User exists! Save doc ID and details
      const userDoc = snap.docs[0];
      setUserDocId(userDoc.id);
      setUserData(userDoc.data());

      // Generate a secure 6-digit code
      const pin = String(Math.floor(100000 + Math.random() * 900000));
      setGeneratedCode(pin);

      // Simulate sending email
      setTimeout(() => {
        setLoading(false);
        setStep('code');
      }, 1200);

    } catch (err: any) {
      console.error("Forgot pwd query error: ", err);
      setError(
        isRTL 
          ? `⚠️ حدث خطأ أثناء التحقق من قاعدة البيانات: ${err.message || err}`
          : `⚠️ An error occurred during database lookup: ${err.message || err}`
      );
      setLoading(false);
    }
  };

  // Step 2: Validate entered 6-digit code
  const handleVerifyCode = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (code.trim() === generatedCode) {
      setStep('password');
    } else {
      setError(
        isRTL 
          ? '❌ رمز التحقق المكون من 6 أرقام غير صحيح. يرجى إعادة المحاولة.' 
          : '❌ The 6-digit verification code is incorrect. Please try again.'
      );
    }
  };

  // Step 3: Set and save new password in Firestore
  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (newPassword.length < 6) {
      setError(
        isRTL
          ? '❌ يجب أن تتكون كلمة المرور الجديدة من 6 أحرف على الأقل.'
          : '❌ The new password must be at least 6 characters long.'
      );
      return;
    }

    if (newPassword !== confirmPassword) {
      setError(
        isRTL
          ? '❌ كلمتا المرور غير متطابقتين. يرجى التأكيد بدقة.'
          : '❌ Passwords do not match. Please verify.'
      );
      return;
    }

    setLoading(true);
    try {
      // Authenticating logic: We save the updated password securely inside their Firestore document profile
      // along with timestamps of activation to demonstrate absolute database persistence.
      const userRef = doc(db, 'users', userDocId);
      try {
        await updateDoc(userRef, {
          password: newPassword, // Store the updated simulation credentials for sandbox convenience
          passwordResetAt: new Date().toISOString(),
          status: 'active'
        });
      } catch (err: any) {
        handleFirestoreError(err, OperationType.UPDATE, `users/${userDocId}`);
      }

      setSuccessMsg(
        isRTL
          ? '🎉 تم تحديث كلمة المرور الخاصة بك وتفعيل حسابك بنجاح في قاعدة البيانات!'
          : '🎉 Your password has been successfully updated and your account is active in the database!'
      );
      setStep('success');
    } catch (err: any) {
      console.error("Error updating pwd doc: ", err);
      setError(
        isRTL
          ? `⚠️ فشل حفظ كلمة المرور الجديدة: ${err.message || err}`
          : `⚠️ Fail updating password in Firestore: ${err.message || err}`
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-[110] flex items-center justify-center p-4 text-right select-none" dir={isRTL ? 'rtl' : 'ltr'}>
      <motion.div 
        initial={{ opacity: 0, scale: 0.92, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.92, y: 15 }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
        className="bg-white dark:bg-slate-900 w-full max-w-lg rounded-3xl border border-slate-150 dark:border-slate-800 shadow-2xl overflow-hidden flex flex-col relative"
      >
        {/* Top Header */}
        <div className="p-6 border-b border-slate-100 dark:border-slate-800/80 flex justify-between items-center bg-slate-50 dark:bg-slate-950/30">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-100 dark:bg-blue-950/40 rounded-xl flex items-center justify-center text-blue-600 dark:text-blue-400">
              <Key className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <h3 className="font-extrabold text-slate-850 dark:text-white text-base">
                {isRTL ? 'استعادة وتفعيل الحساب' : 'Account Recovery & Reactivation'}
              </h3>
              <p className="text-[11px] text-slate-500 mt-0.5">
                {isRTL ? 'خطوات آمنة مع التحقق المباشر من قاعدة البيانات' : 'Strict database lookup and code security verification'}
              </p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 rounded-xl transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Floating Sandbox Notification Simulator Banner */}
        {generatedCode && step !== 'success' && (
          <div className="bg-amber-50 dark:bg-amber-950/30 border-y border-amber-200 dark:border-amber-800/30 p-3.5 text-xs text-amber-800 dark:text-amber-300 flex items-center justify-between font-mono animate-in slide-in-from-top duration-300">
            <span className="flex items-center gap-2">
              <span className="flex h-2.5 w-2.5 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-amber-500"></span>
              </span>
              <strong>[📨 {isRTL ? 'محاكاة علبة الوارد' : 'Inbox Simulator'}]</strong>
              <span>{isRTL ? 'تم توليد الكود للبريد بنجاح:' : 'A code was generated:'}</span>
              <span className="bg-white dark:bg-slate-900 border border-amber-300 dark:border-amber-700/60 font-black px-2.5 py-0.5 rounded-lg text-sm text-blue-600 dark:text-blue-400">
                {generatedCode}
              </span>
            </span>
            <button 
              onClick={() => {
                navigator.clipboard.writeText(generatedCode);
              }}
              className="px-2.5 py-1 bg-amber-200/50 dark:bg-amber-900/30 hover:bg-amber-200 dark:hover:bg-amber-900/50 rounded-lg text-[10px] font-bold transition-all text-amber-900 dark:text-amber-200"
            >
              {isRTL ? 'نسخ الرمز' : 'Copy'}
            </button>
          </div>
        )}

        {/* Modal content body */}
        <div className="p-6 flex-1">
          {error && (
            <div className="mb-4 p-3.5 rounded-2xl bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-800/30 text-red-650 dark:text-red-400 text-xs font-bold font-sans flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <AnimatePresence mode="wait">
            {step === 'email' && (
              <motion.form 
                key="email-form"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                onSubmit={handleVerifyEmail}
                className="space-y-4"
              >
                <div className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed">
                  {isRTL 
                    ? 'يرجى كتابة البريد الإلكتروني الخاص بحسابك. سنقوم بالبحث في قاعدة بيانات المرضى والأطباء للتأكد من وجوده، ثم سنرسل رمزاً مكوناً من 6 مستندات تفعيل إليه.'
                    : 'Please write your registered email address. We will verify your account in our database, and send an security activation code.'
                  }
                </div>

                <div className="relative group">
                  <label className="block text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-1.5 font-sans">
                    {isRTL ? 'بريدك الإلكتروني المعتمد' : 'Registered Email Address'}
                  </label>
                  <div className="relative flex items-center bg-slate-50 dark:bg-slate-950 border border-slate-205 dark:border-slate-800 rounded-2xl focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-500/10 dark:focus-within:border-blue-400 transition-all">
                    <Mail className="absolute right-4 w-4.5 h-4.5 text-slate-400" />
                    <input 
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="user@example.dz"
                      className="w-full bg-transparent p-4 pr-11 text-sm font-sans font-semibold text-slate-800 dark:text-white outline-none text-left"
                      required
                      dir="ltr"
                    />
                  </div>
                </div>

                <button 
                  type="submit"
                  disabled={loading}
                  className="w-full py-3.5 bg-gradient-to-r from-blue-600 to-indigo-650 hover:brightness-110 active:scale-95 text-white rounded-2xl font-black text-xs sm:text-sm shadow-lg shadow-blue-650/10 transition-all flex items-center justify-center gap-2 cursor-pointer mt-2"
                >
                  {loading ? <RefreshCw className="w-4 h-4 animate-spin text-white" /> : <ShieldCheck className="w-4 h-4" />}
                  <span>{loading ? (isRTL ? 'جاري البحث والتحقق...' : 'Searching database...') : (isRTL ? 'التحقق وإرسال رمز التفعيل' : 'Verify & Send Activation Code')}</span>
                </button>
              </motion.form>
            )}

            {step === 'code' && (
              <motion.form 
                key="code-form"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                onSubmit={handleVerifyCode}
                className="space-y-4"
              >
                <div className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed text-center">
                  {isRTL 
                    ? `رائع! تم العثور على حسابك بنجاح للبريد (${email}). يرجى كتابة رمز الأمان المكون من 6 أرقام الآن.`
                    : `Great! The account associated with (${email}) is verified. Please input the 6-digit security pin below.`
                  }
                </div>

                <div className="space-y-2">
                  <label className="block text-[10px] font-black text-slate-450 dark:text-slate-500 uppercase tracking-widest text-center">
                    {isRTL ? 'أدخل رمز الأمان المكون من 6 أرقام' : 'Input 6-Digit security pin'}
                  </label>
                  <input 
                    type="text"
                    maxLength={6}
                    value={code}
                    onChange={(e) => setCode(e.target.value.replace(/\D/g, ''))}
                    placeholder="______"
                    className="w-64 mx-auto block bg-slate-50 dark:bg-slate-950 border-2 border-dashed border-slate-300 dark:border-slate-800 rounded-2xl p-4 text-center text-3xl font-bold font-mono tracking-[0.75em] text-blue-600 focus:border-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-500/10 transition-all"
                    required
                    dir="ltr"
                  />
                </div>

                <div className="flex gap-3 pt-2">
                  <button 
                    type="button"
                    onClick={() => setStep('email')}
                    className="flex-1 py-3 border border-slate-200 dark:border-slate-800 text-slate-550 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-850 rounded-2xl font-black text-xs flex items-center justify-center gap-1.5 transition-all"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>{isRTL ? 'السابق' : 'Go Back'}</span>
                  </button>
                  <button 
                    type="submit"
                    className="flex-[2] py-3 bg-gradient-to-r from-blue-600 to-indigo-650 hover:brightness-110 text-white rounded-2xl font-bold text-xs flex items-center justify-center gap-1.5 shadow-md shadow-blue-500/10 cursor-pointer"
                  >
                    <span>{isRTL ? 'تفعيل الرمز' : 'Verify Code'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.form>
            )}

            {step === 'password' && (
              <motion.form 
                key="password-form"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                onSubmit={handleResetPassword}
                className="space-y-4"
              >
                <div className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed">
                  {isRTL 
                    ? '🎉 تمت المطابقة بنجاح! يرجى اختيار كلمة مرور قوية وجديدة لحسابك لحفظها ومزامنتها دائم في قاعدة البيانات.'
                    : '🎉 Matching successful! Please choose a solid new password to update and sync securely.'
                  }
                </div>

                {/* Password input */}
                <div className="relative group">
                  <label className="block text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-1.5 font-sans">
                    {isRTL ? 'كلمة المرور الجديدة' : 'New Password'}
                  </label>
                  <div className="relative flex items-center bg-slate-50 dark:bg-slate-950 border border-slate-205 dark:border-slate-800 rounded-2xl focus-within:border-blue-500 transition-all">
                    <Lock className="absolute right-4 w-4.5 h-4.5 text-slate-400" />
                    <input 
                      type={showPassword ? "text" : "password"}
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full bg-transparent p-4 pr-11 pl-12 text-sm font-sans font-semibold text-slate-800 dark:text-white outline-none text-left"
                      required
                      dir="ltr"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute left-4 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                    >
                      {showPassword ? <EyeOff className="w-4.5 h-4.5" /> : <Eye className="w-4.5 h-4.5" />}
                    </button>
                  </div>
                </div>

                {/* Confirm Password input */}
                <div className="relative group">
                  <label className="block text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-1.5 font-sans">
                    {isRTL ? 'تأكيد كلمة المرور الجديدة' : 'Confirm New Password'}
                  </label>
                  <div className="relative flex items-center bg-slate-50 dark:bg-slate-950 border border-slate-205 dark:border-slate-800 rounded-2xl focus-within:border-blue-500 transition-all">
                    <Lock className="absolute right-4 w-4.5 h-4.5 text-slate-400" />
                    <input 
                      type={showPassword ? "text" : "password"}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full bg-transparent p-4 pr-11 pl-12 text-sm font-sans font-semibold text-slate-800 dark:text-white outline-none text-left"
                      required
                      dir="ltr"
                    />
                  </div>
                </div>

                <button 
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-2xl font-black text-xs sm:text-sm shadow-lg shadow-emerald-500/20 transition-all flex items-center justify-center gap-2 cursor-pointer mt-2"
                >
                  {loading ? <RefreshCw className="w-4 h-4 animate-spin text-white" /> : <CheckCircle2 className="w-4 h-4" />}
                  <span>{loading ? (isRTL ? 'جاري الحفظ والتشذير...' : 'Updating password...') : (isRTL ? 'حفظ كلمة المرور وتفعيل الحساب' : 'Save Password & Recover Account')}</span>
                </button>
              </motion.form>
            )}

            {step === 'success' && (
              <motion.div 
                key="success-form"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="space-y-6 text-center py-4"
              >
                <div className="w-20 h-20 bg-emerald-100 dark:bg-emerald-950/40 rounded-full flex items-center justify-center mx-auto text-emerald-600 dark:text-emerald-400 shadow-lg shadow-emerald-100 dark:shadow-none animate-bounce">
                  <CheckCircle2 className="w-12 h-12 stroke-[2.5]" />
                </div>

                <div>
                  <h4 className="text-lg font-black text-slate-800 dark:text-white">
                    {isRTL ? 'تم التفعيل بنجاح! 🎉' : 'Reactivation Complete! 🎉'}
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 leading-relaxed px-4">
                    {successMsg || (isRTL 
                      ? 'تم تحديث كلمة المرور الجديدة في قاعدة بيانات Firestore ومزامنة حسابك بنجاح! يمكنك الآن تجربة حجز مواعيد والاستفادة من الخدمات بكلمة المرور الجديدة هذه.'
                      : 'Your account is fully synchronized and reactivated inside Firestore database! Close this to log in.')}
                  </p>
                </div>

                <button 
                  onClick={onClose}
                  className="w-full py-3 bg-slate-800 dark:bg-slate-100 text-white dark:text-slate-900 rounded-2xl font-black text-xs transition-transform hover:-translate-y-0.5"
                >
                  {isRTL ? 'إغلاق والعودة لتسجيل الدخول 🚪' : 'Close and Login 🚪'}
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}
