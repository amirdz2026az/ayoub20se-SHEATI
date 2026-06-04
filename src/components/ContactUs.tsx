import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Mail, 
  PhoneCall, 
  MapPin, 
  Send, 
  Sparkles, 
  Clock, 
  Check, 
  AlertCircle, 
  Loader2, 
  CheckCircle2, 
  MessageSquare,
  Facebook,
  Instagram,
  Linkedin,
  Youtube
} from 'lucide-react';
import { Lang } from '../lib/i18n';

interface ContactUsProps {
  lang: Lang;
  isRTL: boolean;
}

export default function ContactUs({ lang, isRTL }: ContactUsProps) {
  // Form state
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  
  const [activeSubjectType, setActiveSubjectType] = useState('general');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const content = {
    ar: {
      tag: 'تواصل معنا',
      title: 'اتصل بنا',
      subtitle: 'نحن هنا لمساعدتك والإجابة على كل تساؤلاتك الطبية والتقنية. تواصل مع نخبة من الخبراء.',
      name: 'الاسم الكامل',
      namePlaceholder: 'أدخل اسمك الكامل هنا',
      email: 'البريد الإلكتروني',
      emailPlaceholder: 'yourname@example.com',
      phone: 'رقم الهاتف (اختياري)',
      phonePlaceholder: '0700 00 00 00',
      subject: 'الموضوع',
      subjectPlaceholder: 'ما هو موضوع رسالتك؟',
      message: 'نص رسالتك',
      messagePlaceholder: 'اكتب تفاصيل استفسارك أو مشكلتك بعناية...',
      send: 'إرسال الرسالة الإلكترونية',
      sending: 'جاري إرسال رسالتك الفاخرة...',
      successTitle: 'تم إرسال رسالتك بنجاح!',
      successDesc: 'شكراً لتواصلك معنا. لقد تلقينا رسالتك الطبية باهتمام فائق وسيقوم فريق المختصين لدينا بالرد عليك في غضون 24 ساعة كحد أقصى.',
      sendAnother: 'إرسال رسالة جديدة',
      infoTitle: 'معلومات الاتصال',
      infoDesc: 'يسعدنا دائماً استقبال استفساراتكم والرد عليها بفخر واهتمام خلال ساعات العمل الطبية الفاخرة.',
      address: 'العرب والمقر الرئيسي',
      addressText: 'البليدة ـ الجزائر العاصمة',
      phoneLabel: 'خطوط الاتصال الفورية',
      emailLabel: 'مراسلات الدعم الفوري',
      workingHours: 'ساعات العمل الرسمية',
      workingHoursText: 'الأحد - الخميس (08:00 صباحاً - 05:00 مساءً)',
      inquiryType: 'حدد نوع الاستفسار الخاص بك',
      types: {
        general: 'استفسار عام',
        medical: 'استشارة طبية',
        tech: 'دعم تقني',
        partner: 'شراكة وتعاون'
      },
      validation: {
        all: 'الرجاء ملء جميع الحقول المطلوبة (الاسم، البريد والرسالة)',
        email: 'الرجاء إدخال بريد إلكتروني صحيح'
      }
    },
    en: {
      tag: 'GET IN TOUCH',
      title: 'Contact Us',
      subtitle: 'We are here to help. Reach out to us for premium digital medical inquiries or technical support.',
      name: 'Full Name',
      namePlaceholder: 'Enter your full name here',
      email: 'Email Address',
      emailPlaceholder: 'yourname@example.com',
      phone: 'Phone Number (Optional)',
      phonePlaceholder: '0700 00 00 00',
      subject: 'Subject',
      subjectPlaceholder: 'What is your inquiry about?',
      message: 'Your Message',
      messagePlaceholder: 'Describe your medical inquiry or technical feedback in detail...',
      send: 'Send Secure Message',
      sending: 'Sending your premium message...',
      successTitle: 'Message Transmitted Successfully!',
      successDesc: 'Thank you for reaching out. We have received your query with utmost care, and our specialists will respond within 24 business hours.',
      sendAnother: 'Send Another Message',
      infoTitle: 'Contact Information',
      infoDesc: 'We look forward to answering all your digital healthcare inquiries. Feel free to connect on official channels.',
      address: 'Headquarters & Medical Hub',
      addressText: 'Blida, Algiers, Algeria',
      phoneLabel: 'Instant Support Lines',
      emailLabel: 'Direct Digital Mailbox',
      workingHours: 'Official Operating Hours',
      workingHoursText: 'Sunday - Thursday (08:00 AM - 05:00 PM)',
      inquiryType: 'Select Inquiry Type',
      types: {
        general: 'General Query',
        medical: 'Medical Consult',
        tech: 'Tech Support',
        partner: 'Partnership'
      },
      validation: {
        all: 'Please fill in all required fields (Name, Email, and Message)',
        email: 'Please provide a valid email address'
      }
    },
    fr: {
      tag: 'CONTACTEZ-NOUS',
      title: 'Contactez-nous',
      subtitle: 'Nous sommes à votre écoute pour toute demande d’assistance médicale numérique ou de support technique.',
      name: 'Nom Complet',
      namePlaceholder: 'Saisissez votre nom complet',
      email: 'Adresse E-mail',
      emailPlaceholder: 'votre_nom@example.com',
      phone: 'Numéro de Téléphone (Optionnel)',
      phonePlaceholder: '0700 00 00 00',
      subject: 'Sujet',
      subjectPlaceholder: 'Quel est l’objet de votre message ?',
      message: 'Votre Message',
      messagePlaceholder: 'Décrivez précisément votre demande ou votre retour technique...',
      send: 'Envoyer le Message Sécurisé',
      sending: 'Envoi en cours...',
      successTitle: 'Message Envoyé avec Succès !',
      successDesc: 'Merci pour votre confiance. Nous avons reçu votre demande et notre équipe de spécialistes vous répondra sous 24 heures ouvrées.',
      sendAnother: 'Envoyer un autre message',
      infoTitle: 'Informations de Contact',
      infoDesc: 'Nous serons ravis de répondre à toutes vos interrogations avec le plus grand professionnalisme.',
      address: 'Siège Social & Hub Médical',
      addressText: 'Blida, Alger, Algérie',
      phoneLabel: 'Lignes Mobiles Rapides',
      emailLabel: 'Boîte de Courrier Électronique',
      workingHours: 'Heures d’Ouverture Officielles',
      workingHoursText: 'Dimanche - Jeudi (08h00 - 17h00)',
      inquiryType: 'Sélectionnez le type de demande',
      types: {
        general: 'Demande Générale',
        medical: 'Consultation',
        tech: 'Support Technique',
        partner: 'Partenariat'
      },
      validation: {
        all: 'Veuillez remplir tous les champs obligatoires (Nom, Email et Message)',
        email: 'Veuillez introduire une adresse e-mail correcte'
      }
    }
  };

  const t = content[lang];

  // Subjects based on active type
  const handleSubjectPillClick = (typeKey: string, typeLabel: string) => {
    setActiveSubjectType(typeKey);
    setFormData(prev => ({ ...prev, subject: typeLabel }));
  };

  // Basic validate
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setErrorMessage(t.validation.all);
      return;
    }

    // Email pattern check
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(formData.email)) {
      setErrorMessage(t.validation.email);
      return;
    }

    setIsSubmitting(true);

    // Simulate premium high speed API post
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
      });
    }, 1800);
  };

  // Helper to open social alert if clicked
  const triggerSocialToastEx = (e: React.MouseEvent) => {
    e.preventDefault();
    // Dispatch custom event to trigger parent visual state
    window.dispatchEvent(new CustomEvent('triggerSocialToast'));
  };

  return (
    <div className="py-24 bg-slate-50 dark:bg-slate-950 min-h-screen relative overflow-hidden transition-colors duration-300">
      {/* Dynamic ambient vector lights reminiscent of Pinterest layout styling */}
      <div className="absolute top-[10%] right-[10%] w-[500px] h-[500px] rounded-full bg-blue-500/5 dark:bg-blue-500/10 blur-[140px] pointer-events-none -z-10" />
      <div className="absolute bottom-[15%] left-[5%] w-[450px] h-[450px] rounded-full bg-teal-500/5 dark:bg-teal-500/10 blur-[130px] pointer-events-none -z-10" />
      <div className="absolute top-[40%] left-[25%] w-[300px] h-[300px] rounded-full bg-cyan-500/5 dark:bg-indigo-500/5 blur-[120px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Luxury Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-6">
          <div className="flex justify-center">
            <span className="text-[11px] sm:text-xs font-black text-blue-600 dark:text-blue-400 bg-blue-100/60 dark:bg-blue-950/40 border border-blue-200/40 dark:border-blue-900/30 rounded-full px-4 py-1.5 inline-flex items-center gap-1.5 font-numeric font-arabic shadow-sm uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-blue-500 animate-pulse" />
              <span>{t.tag}</span>
            </span>
          </div>
          
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-slate-900 dark:text-white leading-tight font-arabic tracking-tight">
            {t.title}
          </h1>
          
          <p className="text-base sm:text-lg text-slate-500 dark:text-slate-400 font-bold leading-relaxed font-arabic max-w-xl mx-auto">
            {t.subtitle}
          </p>
          
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-teal-400 rounded-full mx-auto shadow-[0_0_12px_#3b82f6]"></div>
        </div>

        {/* Pinterest Dual Card Workspace */}
        <div className="bg-white/80 dark:bg-slate-900/30 backdrop-blur-3xl border border-slate-200/60 dark:border-slate-800/80 rounded-[2.5rem] shadow-[0_30px_70px_-20px_rgba(15,23,42,0.06),0_0_30px_rgba(59,130,246,0.01)] p-4 sm:p-6 lg:p-10">
          <div className={`grid lg:grid-cols-12 gap-10 items-stretch ${isRTL ? 'lg:flex-row-reverse' : ''}`}>
            
            {/* Column 1: Luxury Minimal Contact Information Frame (Indigo Gradient card) */}
            <div className="lg:col-span-5 h-full relative z-10">
              <div className="bg-gradient-to-br from-indigo-950 via-slate-900 to-indigo-900 dark:from-slate-950 dark:via-blue-950 dark:to-slate-950 text-white rounded-[2rem] p-8 sm:p-10 shadow-xl border border-blue-900/30 dark:border-blue-950/50 flex flex-col justify-between h-full relative overflow-hidden min-h-[600px] group/infocard">
                {/* Decorative floating golden orbs of high fidelity layout */}
                <div className="absolute -top-16 -right-16 w-52 h-52 bg-gradient-to-br from-teal-400/10 to-teal-600/10 rounded-full blur-[80px] pointer-events-none group-hover/infocard:scale-110 transition-transform duration-700" />
                <div className="absolute -bottom-16 -left-16 w-52 h-52 bg-gradient-to-br from-blue-500/10 to-indigo-600/10 rounded-full blur-[80px] pointer-events-none group-hover/infocard:scale-110 transition-transform duration-700" />
                
                {/* Visual mesh element */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:24px_24px] rounded-[2rem] opacity-40 pointer-events-none" />

                <div>
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-1 bg-teal-400 rounded-full"></div>
                    <span className="text-[11px] font-mono tracking-wider uppercase font-black text-teal-400">{t.tag}</span>
                  </div>
                  
                  <h3 className="text-3xl font-black mb-4 font-arabic text-white group-hover/infocard:translate-x-1 transition-transform">{t.infoTitle}</h3>
                  <p className="text-sm font-semibold text-slate-300 leading-relaxed font-arabic mb-10 max-w-sm">{t.infoDesc}</p>
                  
                  {/* Detailed Interactive Contacts list */}
                  <div className="space-y-6 pt-2 font-arabic font-bold">
                    
                    {/* Item 1: Phone */}
                    <div className="flex items-center gap-4 group/item">
                      <div className="w-12 h-12 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center shrink-0 group-hover/item:bg-teal-500 group-hover/item:text-slate-950 transition-all duration-300 shadow-[0_4px_12px_rgba(0,0,0,0.15)] select-none">
                        <PhoneCall className="w-5 h-5 text-teal-400 group-hover/item:text-slate-900 group-hover/item:scale-110 transition-all" />
                      </div>
                      <div className="space-y-0.5">
                        <h4 className="text-[11px] uppercase tracking-wider text-teal-400 font-mono font-black">{t.phoneLabel}</h4>
                        <div className="text-slate-100 flex flex-col font-medium text-sm md:text-base leading-snug" dir="ltr">
                          <span className="hover:text-teal-400 transition-colors">0799762819</span>
                          <span className="hover:text-teal-400 transition-colors">0792762144</span>
                        </div>
                      </div>
                    </div>

                    {/* Item 2: Mail */}
                    <div className="flex items-center gap-4 group/item">
                      <div className="w-12 h-12 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center shrink-0 group-hover/item:bg-blue-500 group-hover/item:text-white transition-all duration-300 shadow-[0_4px_12px_rgba(0,0,0,0.15)] select-none">
                        <Mail className="w-5 h-5 text-blue-400 group-hover/item:text-white group-hover/item:scale-110 transition-all" />
                      </div>
                      <div className="space-y-0.5">
                        <h4 className="text-[11px] uppercase tracking-wider text-blue-400 font-mono font-black">{t.emailLabel}</h4>
                        <p className="text-slate-100 font-medium text-sm md:text-base hover:text-blue-400 transition-colors" dir="ltr">
                          cont.sehatidz@gmail.com
                        </p>
                      </div>
                    </div>

                    {/* Item 3: Hours */}
                    <div className="flex items-center gap-4 group/item">
                      <div className="w-12 h-12 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center shrink-0 group-hover/item:bg-amber-500 group-hover/item:text-slate-950 transition-all duration-300 shadow-[0_4px_12px_rgba(0,0,0,0.15)] select-none">
                        <Clock className="w-5 h-5 text-amber-400 group-hover/item:text-slate-950 group-hover/item:scale-110 transition-all" />
                      </div>
                      <div className="space-y-0.5">
                        <h4 className="text-[11px] uppercase tracking-wider text-amber-400 font-mono font-black">{t.workingHours}</h4>
                        <p className="text-slate-100 font-medium text-sm md:text-base">
                          {t.workingHoursText}
                        </p>
                      </div>
                    </div>

                    {/* Item 4: Address */}
                    <div className="flex items-center gap-4 group/item">
                      <div className="w-12 h-12 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center shrink-0 group-hover/item:bg-emerald-500 group-hover/item:text-slate-950 transition-all duration-300 shadow-[0_4px_12px_rgba(0,0,0,0.15)] select-none">
                        <MapPin className="w-5 h-5 text-emerald-400 group-hover/item:text-slate-950 group-hover/item:scale-110 transition-all" />
                      </div>
                      <div className="space-y-0.5">
                        <h4 className="text-[11px] uppercase tracking-wider text-emerald-400 font-mono font-black">{t.address}</h4>
                        <p className="text-slate-100 font-medium text-sm md:text-base">
                          {t.addressText}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Nice Premium Social Handles wrapper inside the Gradient block */}
                <div className="mt-12 border-t border-slate-800/80 pt-8 relative z-10">
                  <div className="flex items-center flex-wrap gap-4 justify-center sm:justify-start">
                    <motion.a 
                      whileHover={{ scale: 1.15, rotate: 6 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={triggerSocialToastEx}
                      href="#" 
                      className="w-11 h-11 rounded-xl bg-white/5 hover:bg-blue-600/20 border border-white/10 hover:border-blue-500/50 flex items-center justify-center text-slate-300 hover:text-blue-400 transition-all cursor-pointer shadow-[0_4px_12px_rgba(0,0,0,0.1)]"
                      title="Facebook"
                    >
                      <Facebook className="w-5 h-5" />
                    </motion.a>
                    <motion.a 
                      whileHover={{ scale: 1.15, rotate: -6 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={triggerSocialToastEx}
                      href="#" 
                      className="w-11 h-11 rounded-xl bg-white/5 hover:bg-pink-600/20 border border-white/10 hover:border-pink-500/50 flex items-center justify-center text-slate-300 hover:text-pink-400 transition-all cursor-pointer shadow-[0_4px_12px_rgba(0,0,0,0.1)]"
                      title="Instagram"
                    >
                      <Instagram className="w-5 h-5" />
                    </motion.a>
                    <motion.a 
                      whileHover={{ scale: 1.15, rotate: 6 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={triggerSocialToastEx}
                      href="#" 
                      className="w-11 h-11 rounded-xl bg-white/5 hover:bg-blue-800/20 border border-white/10 hover:border-blue-400/50 flex items-center justify-center text-slate-300 hover:text-blue-300 transition-all cursor-pointer shadow-[0_4px_12px_rgba(0,0,0,0.1)]"
                      title="LinkedIn"
                    >
                      <Linkedin className="w-5 h-5" />
                    </motion.a>
                    <motion.a 
                      whileHover={{ scale: 1.15, rotate: -6 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={triggerSocialToastEx}
                      href="#" 
                      className="w-11 h-11 rounded-xl bg-white/5 hover:bg-red-600/20 border border-white/10 hover:border-red-500/50 flex items-center justify-center text-slate-300 hover:text-red-500 transition-all cursor-pointer shadow-[0_4px_12px_rgba(0,0,0,0.1)]"
                      title="YouTube"
                    >
                      <Youtube className="w-5 h-5" />
                    </motion.a>
                  </div>
                </div>
              </div>
            </div>

            {/* Column 2: Minimalist Interactive Form Interface (Right Column) */}
            <div className="lg:col-span-7 h-full flex flex-col justify-between">
              <AnimatePresence mode="wait">
                {!isSubmitted ? (
                  <motion.div 
                    key="contact-form"
                    initial={{ opacity: 0, x: isRTL ? -20 : 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: isRTL ? 20 : -20 }}
                    transition={{ duration: 0.4 }}
                    className="space-y-8 flex flex-col h-full justify-between"
                  >
                    <form onSubmit={handleSubmit} className="space-y-8">
                      {/* Dynamic Error alerts */}
                      {errorMessage && (
                        <motion.div 
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="p-4 bg-red-100/75 dark:bg-red-950/30 border border-red-200/50 dark:border-red-900/60 rounded-2xl flex items-center gap-3 text-red-750 dark:text-red-400 text-sm font-semibold font-arabic"
                        >
                          <AlertCircle className="w-5 h-5 text-red-500 shrink-0" />
                          <span>{errorMessage}</span>
                        </motion.div>
                      )}

                      {/* Pill Selectors representing inquiry category selection */}
                      <div className="space-y-3">
                        <label className="block text-sm font-black text-slate-800 dark:text-slate-300 font-arabic tracking-wide">
                          {t.inquiryType}
                        </label>
                        <div className="flex flex-wrap gap-2.5">
                          {(Object.keys(t.types) as Array<keyof typeof t.types>).map((typeKey) => {
                            const active = activeSubjectType === typeKey;
                            return (
                              <button
                                key={typeKey}
                                type="button"
                                onClick={() => handleSubjectPillClick(typeKey, t.types[typeKey])}
                                className={`px-4.5 py-2.5 rounded-2xl text-xs sm:text-sm font-bold font-arabic transition-all duration-300 cursor-pointer select-none border relative overflow-hidden flex items-center gap-1.5 ${
                                  active 
                                    ? 'bg-blue-600 dark:bg-blue-500 text-white border-transparent shadow-md shadow-blue-500/20' 
                                    : 'bg-slate-100/50 dark:bg-slate-900/40 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-650 dark:text-slate-400 border-slate-200/50 dark:border-slate-800/80 hover:border-slate-300 dark:hover:border-slate-700'
                                }`}
                              >
                                {active && (
                                  <motion.span 
                                    layoutId="selectedPillCheck"
                                    className="scale-110 text-white"
                                  >
                                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                                  </motion.span>
                                )}
                                <span>{t.types[typeKey]}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Clean inputs workspace */}
                      <div className="grid sm:grid-cols-2 gap-6 pt-2">
                        {/* Full Name */}
                        <div className="space-y-2">
                          <label className="block text-xs font-black text-slate-700 dark:text-slate-450 uppercase tracking-wider font-arabic">
                            {t.name} <span className="text-red-550 dark:text-red-400 font-black">*</span>
                          </label>
                          <input 
                            type="text" 
                            placeholder={t.namePlaceholder}
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            className="w-full bg-slate-50/50 dark:bg-slate-950/40 border border-slate-200/80 dark:border-slate-800 text-slate-900 dark:text-white rounded-2xl px-5 py-4 font-bold text-sm focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 placeholder:text-slate-400 dark:placeholder:text-slate-500 transition-all font-arabic"
                          />
                        </div>

                        {/* Email Address */}
                        <div className="space-y-2">
                          <label className="block text-xs font-black text-slate-700 dark:text-slate-450 uppercase tracking-wider font-arabic">
                            {t.email} <span className="text-red-550 dark:text-red-400 font-black">*</span>
                          </label>
                          <input 
                            type="email" 
                            dir="ltr"
                            placeholder={t.emailPlaceholder}
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            className="w-full bg-slate-50/50 dark:bg-slate-950/40 border border-slate-200/80 dark:border-slate-800 text-slate-900 dark:text-white rounded-2xl px-5 py-4 font-bold text-sm focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 placeholder:text-slate-400 dark:placeholder:text-slate-500 transition-all font-arabic"
                          />
                        </div>

                        {/* Phone Number (Optional) */}
                        <div className="space-y-2">
                          <label className="block text-xs font-black text-slate-700 dark:text-slate-450 uppercase tracking-wider font-arabic">
                            {t.phone}
                          </label>
                          <input 
                            type="tel" 
                            dir="ltr"
                            placeholder={t.phonePlaceholder}
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            className="w-full bg-slate-50/50 dark:bg-slate-950/40 border border-slate-200/80 dark:border-slate-800 text-slate-900 dark:text-white rounded-2xl px-5 py-4 font-bold text-sm focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 placeholder:text-slate-400 dark:placeholder:text-slate-500 transition-all font-arabic"
                          />
                        </div>

                        {/* Subject Input */}
                        <div className="space-y-2">
                          <label className="block text-xs font-black text-slate-700 dark:text-slate-450 uppercase tracking-wider font-arabic">
                            {t.subject}
                          </label>
                          <input 
                            type="text" 
                            placeholder={t.subjectPlaceholder}
                            value={formData.subject}
                            onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                            className="w-full bg-slate-50/50 dark:bg-slate-950/40 border border-slate-200/80 dark:border-slate-800 text-slate-900 dark:text-white rounded-2xl px-5 py-4 font-bold text-sm focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 placeholder:text-slate-400 dark:placeholder:text-slate-500 transition-all font-arabic"
                          />
                        </div>
                      </div>

                      {/* Text Message with live visual layout indicators */}
                      <div className="space-y-2">
                        <div className="flex justify-between items-center font-bold text-xs uppercase tracking-wider">
                          <label className="text-slate-700 dark:text-slate-450 font-arabic">
                            {t.message} <span className="text-red-550 dark:text-red-400 font-black">*</span>
                          </label>
                          <span className="text-slate-400 font-mono">
                            {formData.message.length} / 1200
                          </span>
                        </div>
                        <textarea 
                          rows={6}
                          maxLength={1200}
                          placeholder={t.messagePlaceholder}
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          className="w-full bg-slate-50/50 dark:bg-slate-950/40 border border-slate-200/80 dark:border-slate-800 text-slate-900 dark:text-white rounded-2xl px-5 py-4 font-bold text-sm focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 placeholder:text-slate-400 dark:placeholder:text-slate-500 transition-all resize-none font-arabic leading-relaxed"
                        />
                      </div>
                    </form>

                    {/* Premium action submit layout */}
                    <div className="pt-8">
                      <motion.button 
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        disabled={isSubmitting}
                        onClick={handleSubmit}
                        type="button" 
                        className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white rounded-2xl px-8 py-4.5 font-bold transition-all shadow-[0_12px_24px_-8px_rgba(59,130,246,0.5)] hover:shadow-[0_12px_32px_-6px_rgba(59,130,246,0.6)] flex items-center justify-center gap-3.5 cursor-pointer disabled:opacity-75 disabled:cursor-not-allowed text-base tracking-wide relative overflow-hidden font-arabic"
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 className="w-5.5 h-5.5 animate-spin" />
                            <span>{t.sending}</span>
                          </>
                        ) : (
                          <>
                            <span>{t.send}</span>
                            <Send className={`w-5 h-5 ${isRTL ? 'rotate-180' : ''}`} />
                          </>
                        )}
                      </motion.button>
                    </div>
                  </motion.div>
                ) : (
                  /* Ultra-luxurious Success view when form is completed */
                  <motion.div 
                    key="success-card"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="flex flex-col items-center justify-center text-center p-6 md:p-12 space-y-8 h-full bg-gradient-to-br from-indigo-50/50 to-blue-50/30 dark:from-indigo-950/20 dark:to-slate-950/10 rounded-3xl border border-blue-100/30 dark:border-blue-900/10"
                  >
                    <div className="relative">
                      {/* Radiating success circles */}
                      <div className="absolute inset-0 bg-emerald-500/10 rounded-full blur-xl scale-125 animate-pulse" />
                      <div className="w-20 h-20 bg-gradient-to-br from-emerald-400 to-emerald-600 text-white rounded-full flex items-center justify-center shadow-lg shadow-emerald-500/20 relative z-10">
                        <motion.div
                          initial={{ scale: 0, rotate: -45 }}
                          animate={{ scale: 1, rotate: 0 }}
                          transition={{ type: "spring", stiffness: 300, delay: 0.2 }}
                        >
                          <CheckCircle2 className="w-10 h-10 stroke-[2]" />
                        </motion.div>
                      </div>
                    </div>

                    <div className="space-y-4 max-w-lg">
                      <h3 className="text-2xl md:text-3.5xl font-black text-slate-900 dark:text-white font-arabic">
                        {t.successTitle}
                      </h3>
                      <p className="text-sm md:text-base text-slate-600 dark:text-slate-300 font-semibold leading-relaxed font-arabic">
                        {t.successDesc}
                      </p>
                    </div>

                    <div className="pt-4 w-full max-w-xs">
                      <motion.button 
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={() => setIsSubmitted(false)}
                        className="w-full bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-950 rounded-2xl py-4 font-black transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer text-sm font-arabic"
                      >
                        <span>{t.sendAnother}</span>
                      </motion.button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
