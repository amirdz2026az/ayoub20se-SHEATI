import React, { useState } from 'react';
import { Calendar, MapPin, Building, Stethoscope, User, Edit3, Clock, ShieldCheck, Info, RefreshCw, CheckCircle } from 'lucide-react';
import { DICT, Lang } from '../lib/i18n';
import { NEW_MUNICIPALITIES } from '../data/municipalities';
import { collection, addDoc } from 'firebase/firestore';
import { auth, db } from '../lib/firebase';

const WILAYAS = Object.keys(NEW_MUNICIPALITIES);

interface BookAppointmentProps {
  lang: Lang;
  theme: 'light' | 'dark';
  onBack?: () => void;
}

export default function BookAppointment({ lang, theme, onBack }: BookAppointmentProps) {
  const isDark = theme === 'dark';
  const t = DICT[lang].dashboard;
  const isAR = lang === 'ar';

  const [selectedWilaya, setSelectedWilaya] = useState('');
  const [selectedBaladiya, setSelectedBaladiya] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState('');
  const [customSpecialty, setCustomSpecialty] = useState('');

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleConfirmBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedWilaya || !selectedBaladiya || !selectedSpecialty) {
      setError(isAR ? 'يرجى ملء جميع الحقول!' : 'Please fill out all fields!');
      return;
    }

    setLoading(true);
    setError('');
    
    try {
      const spec = selectedSpecialty === 'other' ? customSpecialty : selectedSpecialty;
      const patientName = auth.currentUser?.displayName || auth.currentUser?.email?.split('@')[0] || (isAR ? 'مريض مسجل' : 'Registered Patient');
      
      const appData = {
        patientId: auth.currentUser?.uid || 'anonymous_patient',
        patientName: patientName,
        doctorId: 'doctor_mohamed_bouzid',
        doctorName: isAR ? 'د. محمد بوزيد' : 'Dr. Mohamed Bouzid',
        specialty: spec || (isAR ? 'عام' : 'General'),
        date: new Date().toISOString().split('T')[0],
        time: '14:30 - 15:30',
        phone: '0550000000',
        status: 'pending',
        type: 'clinic',
        notes: isAR ? 'حجز موعد عيادة بالجزائر' : 'Clinic appointment booked in Algeria'
      };

      await addDoc(collection(db, 'appointments'), appData);
      setSuccess(true);
    } catch (err: any) {
      console.error("Firestore error booking appointment: ", err);
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setLoading(false);
    }
  };

  const cardBg = isDark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-800 text-slate-800 dark:text-slate-100';
  const inputBg = isDark ? 'bg-slate-700 border-slate-600 text-white' : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200';

  if (success) {
    return (
      <div className={`w-full max-w-lg mx-auto ${cardBg} p-8 sm:p-12 rounded-[2.5rem] border shadow-2xl text-center space-y-6 lg:mt-12 animate-in fade-in zoom-in duration-300`}>
        <div className="w-20 h-20 bg-emerald-50 dark:bg-emerald-950/30 rounded-3xl flex items-center justify-center mx-auto border border-emerald-100">
          <CheckCircle className="w-12 h-12 text-emerald-600 dark:text-emerald-400" />
        </div>
        <h3 className="text-2xl font-black">{isAR ? 'تم حجز موعدك بنجاح! 🎉' : 'Appointment Booked Successfully! 🎉'}</h3>
        <p className="text-sm text-slate-500 leading-relaxed">
          {isAR 
            ? 'لقد تم تسجيل طلب الحجز الخاص بك في قاعدة بيانات المنصة الآمنة. عيادة د. محمد بوزيد ستتصل بك قريباً لتأكيد التوقيت.'
            : 'Your appointment request has been recorded securely. Dr. Mohamed\'s clinic will contact you soon to confirm the booking time.'}
        </p>
        <button 
          onClick={onBack}
          className="w-full py-4 bg-[#117676] hover:bg-[#0c5c5c] text-white rounded-2xl font-bold transition-all shadow-lg shadow-emerald-900/20"
        >
          {isAR ? 'العودة للوحة التحكم' : 'Back to Dashboard'}
        </button>
      </div>
    );
  }

  return (
    <div className="w-full space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Header */}
      <div className={`flex flex-col md:flex-row md:items-center justify-between gap-4 ${cardBg} p-6 lg:p-8 rounded-[2rem] border shadow-sm`}>
        <div>
          <h2 className="text-3xl font-black mb-2">{t.appointments.title}</h2>
          <div className="flex items-center gap-2 text-sm font-medium text-slate-500 dark:text-slate-400">
            <span onClick={onBack} className="text-emerald-600 hover:text-emerald-700 cursor-pointer">{t.nav.home}</span>
            <span>/</span>
            <span className="text-emerald-600 hover:text-emerald-700 cursor-pointer">{t.nav.appointments}</span>
            <span>/</span>
            <span className="text-slate-400">{t.appointments.title}</span>
          </div>
        </div>
        <div className="w-16 h-16 bg-[#e8f6f3] dark:bg-emerald-900/20 rounded-2xl flex items-center justify-center shrink-0">
          <Calendar className="w-8 h-8 text-[#117676] dark:text-emerald-400" />
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        <div className="lg:w-1/3 space-y-6">
          <div className={`${isDark ? 'bg-emerald-900/20 border-emerald-800/30' : 'bg-[#e8f6f3] border-emerald-100/50'} p-8 rounded-[2rem] border flex flex-col items-center justify-center text-center`}>
            <div className={`w-16 h-16 ${isDark ? 'bg-slate-800' : 'bg-white dark:bg-slate-900'} rounded-full flex items-center justify-center mb-4 shadow-sm`}>
              <ShieldCheck className="w-8 h-8 text-[#117676] dark:text-emerald-400" />
            </div>
            <h4 className={`text-lg font-black mb-2 ${isDark ? 'text-white' : 'text-slate-800 dark:text-slate-100'}`}>{t.trust.secureConsultations}</h4>
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400 leading-relaxed">
              {t.trust.secureConsultationsDesc}
            </p>
          </div>
        </div>

        <div className={`lg:w-2/3 ${cardBg} p-6 sm:p-8 lg:p-10 rounded-[2.5rem] border shadow-[0_8px_30px_rgb(0,0,0,0.04)]`}>
          <form className="space-y-8" onSubmit={handleConfirmBooking}>
            {error && (
              <div className="p-4 bg-red-50 dark:bg-red-900/10 border border-red-200 dark:border-red-800/30 text-red-600 rounded-2xl text-sm font-semibold">
                {error}
              </div>
            )}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="flex items-center gap-2 text-sm font-bold text-slate-500 dark:text-slate-400">
                  <span className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center text-xs">1</span>
                  {isAR ? 'اختيار الولاية' : 'Wilaya / State'}
                </label>
                <div className="relative">
                  <MapPin className="absolute top-1/2 -translate-y-1/2 right-4 w-5 h-5 text-slate-400" />
                  <select 
                    value={selectedWilaya} 
                    onChange={(e) => {
                      setSelectedWilaya(e.target.value);
                      setSelectedBaladiya('');
                    }}
                    className={`w-full appearance-none ${inputBg} rounded-2xl py-4 pr-12 pl-4 outline-none focus:ring-2 focus:ring-emerald-500 font-medium transition-all cursor-pointer`}
                  >
                    <option value="" disabled>{isAR ? 'اختر الولاية' : 'Select Wilaya'}</option>
                    {WILAYAS.map(w => (
                      <option key={w} value={w}>{w}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="flex items-center gap-2 text-sm font-bold text-slate-500 dark:text-slate-400">
                  <span className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center text-xs">2</span>
                  {isAR ? 'اختيار البلدية' : 'Municipality'}
                </label>
                <div className="relative">
                  <Building className="absolute top-1/2 -translate-y-1/2 right-4 w-5 h-5 text-slate-400" />
                  <select 
                    value={selectedBaladiya} 
                    onChange={(e) => setSelectedBaladiya(e.target.value)}
                    disabled={!selectedWilaya}
                    className={`w-full appearance-none ${inputBg} rounded-2xl py-4 pr-12 pl-4 outline-none focus:ring-2 focus:ring-emerald-500 font-medium transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed`}
                  >
                    <option value="" disabled>{isAR ? 'اختر البلدية' : 'Select Municipality'}</option>
                    {selectedWilaya && (NEW_MUNICIPALITIES[selectedWilaya] || []).map(b => (
                      <option key={b} value={b}>{b}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="flex items-center gap-2 text-sm font-bold text-slate-500 dark:text-slate-400">
                  <span className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center text-xs">3</span>
                  {isAR ? 'اختيار التخصص' : 'Specialty'}
                </label>
                <div className="relative">
                  <Stethoscope className={`absolute top-1/2 -translate-y-1/2 ${isAR ? 'right-4' : 'left-4'} w-5 h-5 text-slate-400`} />
                  <select 
                    value={selectedSpecialty} 
                    onChange={(e) => {
                      setSelectedSpecialty(e.target.value);
                      if (e.target.value !== 'other') {
                        setCustomSpecialty('');
                      }
                    }}
                    className={`w-full appearance-none ${inputBg} rounded-2xl py-4 ${isAR ? 'pr-12 pl-4' : 'pl-12 pr-4'} outline-none focus:ring-2 focus:ring-emerald-500 font-medium transition-all cursor-pointer`}
                  >
                    <option value="" disabled>{isAR ? 'اختر التخصص الطبي' : 'Select medical specialty'}</option>
                    <option value="cardio">{isAR ? '❤️ أمراض القلب والشرايين' : '❤️ Cardiovascular Diseases'}</option>
                    <option value="neuro">{isAR ? '🧠 طب الأعصاب' : '🧠 Neurology'}</option>
                    <option value="pediatrics">{isAR ? '👶 طب الأطفال' : '👶 Pediatrics'}</option>
                    <option value="ortho">{isAR ? '🦴 جراحة العظام' : '🦴 Orthopedic Surgery'}</option>
                    <option value="obgyn">{isAR ? '👩‍⚕️ أمراض النساء والتوليد' : '👩‍⚕️ Obstetrics and Gynecology'}</option>
                    <option value="derm">{isAR ? '🧴 الأمراض الجلدية (Dermatologie)' : '🧴 Dermatology'}</option>
                    <option value="ophthalmology">{isAR ? '👁️ طب العيون' : '👁️ Ophthalmology'}</option>
                    <option value="ent">{isAR ? '👂 الأنف والأذن والحنجرة (ORL)' : '👂 ENT / ORL'}</option>
                    <option value="endo">{isAR ? '🧬 أمراض السكري والغدد الصماء' : '🧬 Diabetes and Endocrinology'}</option>
                    <option value="other">{isAR ? '➕ أخر' : '➕ Other'}</option>
                  </select>
                </div>

                {/* Smooth custom specialty text-box input */}
                {selectedSpecialty === 'other' && (
                  <div className="pt-2 animate-in fade-in slide-in-from-top-1 duration-200">
                    <input 
                      type="text"
                      value={customSpecialty}
                      onChange={(e) => setCustomSpecialty(e.target.value)}
                      placeholder={isAR ? 'يرجى كتابة التخصص الآخر هنا...' : 'Please specify the other specialty...'}
                      className={`w-full ${inputBg} rounded-2xl py-3 px-4 outline-none focus:ring-2 focus:ring-emerald-500 font-medium transition-all font-arabic`}
                      required
                    />
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <label className="flex items-center gap-2 text-sm font-bold text-slate-500 dark:text-slate-400">
                  <span className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center text-xs">4</span>
                  {isAR ? 'اختيار الطبيب' : 'Doctor'}
                </label>
                <div className="relative">
                  <User className={`absolute top-1/2 -translate-y-1/2 ${'right-4'} w-5 h-5 text-slate-400`} />
                  <select defaultValue="" className={`w-full appearance-none ${inputBg} rounded-2xl py-4 ${'pr-12 pl-4'} outline-none focus:ring-2 focus:ring-emerald-500 font-medium transition-all cursor-pointer`}>
                    <option value="" disabled>{isAR ? 'د. محمد بوزيد' : 'Dr. Mohamed'}</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="pt-4">
              <button 
                type="submit"
                disabled={loading}
                className="w-full bg-[#117676]/90 hover:bg-[#117676] disabled:opacity-50 disabled:hover:translate-y-0 text-white rounded-2xl py-4 font-bold text-lg transition-all shadow-xl shadow-emerald-900/10 flex items-center justify-center gap-3 hover:-translate-y-1"
              >
                {loading ? (
                  <>
                    <RefreshCw className="w-5 h-5 animate-spin" />
                    <span>{isAR ? 'جاري حجز موعدك...' : 'Booking your appointment...'}</span>
                  </>
                ) : (
                  <>
                    <span>{isAR ? 'تأكيد الحجز' : 'Confirm'}</span>
                    <Calendar className="w-5 h-5" />
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
