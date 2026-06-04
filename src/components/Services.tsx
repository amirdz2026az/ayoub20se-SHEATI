import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Calendar, 
  Video, 
  FileText, 
  Pill, 
  Bell, 
  ArrowRight, 
  ArrowLeft,
  Sparkles,
  Activity,
  HeartPlus,
  ShieldCheck,
  Smartphone,
  CheckCircle2,
  Lock,
  Search,
  ChevronRight
} from 'lucide-react';
import { Lang } from '../lib/i18n';

export default function Services({ lang, isRTL }: { lang: Lang; isRTL: boolean }) {
  const [activeTab, setActiveTab] = useState<number>(0);

  const content = {
    ar: {
      tag: 'منصة الخدمات المبتكرة',
      title: 'بوابة خدماتنا الصحية المتكاملة',
      subtitle: 'نظام رعاية متقدم يعتمد كلياً على أرقى معايير التقنية الطبية بتصميم باللونين الأزرق والأبيض النقي لتوفير بيئة بصرية هادئة وموثوقة.',
      action: 'اكتشف المزيد',
      featured: 'الخدمة المميزة المتاحة فوراً',
      featuresLabel: 'الميزات المضمنة:',
      contactBtn: 'ابدأ الآن مجاناً',
      onlineStat: 'متصل ومؤمن بالكامل',
      services: [
        {
          id: '01',
          title: 'حجز المواعيد الفوري',
          desc: 'احجز موعدك فوراً مع أفضل الأطباء والاختصاصيين مع تحديد التوقيت الدقيق لتفادي فترات الانتظار الطويلة بالكامل.',
          badge: 'الأكثر طلباً',
          features: ['لوحة تحكم مرنة', 'تعديل مرن للموعد', 'إلغاء فوري بضغطة زر']
        },
        {
          id: '02',
          title: 'استشارات الفيديو فائقة الدقة',
          desc: 'تواصل مباشرة مع طبيبك المختص بجودة فائقة عبر اتصال مشفر وآمن يمنحك رعاية سريرية كاملة دون مغادرة منزلك.',
          badge: 'رعاية عن بعد',
          features: ['صوت وصورة عاليي الوضوح', 'تشفير كامل للبيانات', 'مشاركة فورية للمستندات']
        },
        {
          id: '03',
          title: 'الملف الطبي السحابي',
          desc: 'احتفظ بجميع فحوصاتك، تقاريرك الطبية وتحاليلك في أرشيف رقمي مشفر وسهل الوصول إليه في أي وقت ومكان.',
          badge: 'أمان فائق',
          features: ['تخزين سحابي آمن', 'تبويب ذكي للتقارير', 'توافق طبي معايير عالية']
        },
        {
          id: '04',
          title: 'الوصفات الطبية الرقمية',
          desc: 'استلم أدويتك ووصفاتك الطبية مباشرة ومفرزة من طبيبك على التطبيق لتتمكن من صرفها من أي صيدلية فوراً.',
          badge: 'تكامل صيدلاني',
          features: ['رمز باركود مشفر للمسح', 'تجديد تلقائي للوصفات', 'تنبيه للتداخلات الدوائية']
        },
        {
          id: '05',
          title: 'الإشعارات والتذكيرات الذكية',
          desc: 'تلقَ تنبيهات دقيقة ومنظمة لجرعات الأدوية ومواعيد الاستشارات الطبية القادمة لتبقى على وتيرة صحية سليمة.',
          badge: 'تذكير ذكي',
          features: ['تنبيه بالرسائل القصيرة والبريد', 'جدول تفاعلي للأدوية', 'مزامنة مع تقويم هاتفك']
        }
      ]
    },
    en: {
      tag: 'Innovative Digital Platform',
      title: 'Our Integrated Health Services Gateway',
      subtitle: 'An advanced healthcare system relying entirely on premium medical technology and a clean blue-and-white visual canvas to cultivate a highly reliable, responsive interface.',
      action: 'Explore Details',
      featured: 'Featured Platinum Service',
      featuresLabel: 'Included Features:',
      contactBtn: 'Start Journey Free',
      onlineStat: 'Secure & Live Connection',
      services: [
        {
          id: '01',
          title: 'Instant Appointment Booking',
          desc: 'Book secure slots with premium doctors and dynamic specialists instantly to entirely eliminate physical queues.',
          badge: 'Most Popular',
          features: ['Interactive visual scheduler', 'Instant calendar sync', 'One-click free reschedule']
        },
        {
          id: '02',
          title: 'Ultra-HD Video Consultations',
          desc: 'Join secure virtual rooms directly for consultations with your physician, yielding clinically comprehensive support from home.',
          badge: 'Remote Care',
          features: ['High-definition video/audio', 'End-to-end medical encryption', 'Seamless direct documents share']
        },
        {
          id: '03',
          title: 'Cloud Medical File System',
          desc: 'Preserve all your clinical records, laboratory reports, and digital histories in an encrypted environment accessible worldwide.',
          badge: 'HIPAA Compliant',
          features: ['Encrypted file vaulting', 'Categorized indexing', 'Direct care provider sharing']
        },
        {
          id: '04',
          title: 'Smart Digital Prescriptions',
          desc: 'Receive certified medicinal prescriptions curated by your certified provider, directly verifiable at any partner pharmacy.',
          badge: 'Integrated Rx',
          features: ['Encrypted barcode scans', 'Chronic refill automation', 'Drug-interaction warning system']
        },
        {
          id: '05',
          title: 'Smart Patient Reminders',
          desc: 'Get timely alerts, notification dispatches, and chronic medication schedules to help keep your recovery program stable.',
          badge: 'Intelligent AI',
          features: ['SMS & email notifications', 'Active dosage tracker', 'Native Calendar integration']
        }
      ]
    },
    fr: {
      tag: 'Plateforme Digitale Innovante',
      title: 'Notre Portail de Services de Santé Intégrés',
      subtitle: 'Un système médical avancé s’appuyant uniquement sur le bleu et le blanc pur, créant une atmosphère de sérénité et de rigueur clinique.',
      action: 'Découvrir plus',
      featured: 'Service Vedette Premium',
      featuresLabel: 'Fonctionnalités incluses :',
      contactBtn: 'Commencer Gratuitement',
      onlineStat: 'Connexion Sécurisée en Direct',
      services: [
        {
          id: '01',
          title: 'Prise de Rendez-vous Instantanée',
          desc: 'Réservez des créneaux horaires directement avec les meilleurs médecins pour éviter complètement l’attente en clinique.',
          badge: 'Le plus populaire',
          features: ['Calendrier de réservation intuitif', 'Synchronisation d’agenda', 'Modification gratuite en un clic']
        },
        {
          id: '02',
          title: 'Téléconsultations Vidéo HD',
          desc: 'Consultez votre médecin traitant à distance grâce à une connexion vidéo hautement sécurisée de qualité supérieure.',
          badge: 'Télémédecine',
          features: ['Audio et vidéo haute définition', 'Cryptage médical de bout en bout', 'Partage instantané de fichiers']
        },
        {
          id: '03',
          title: 'Dossier Médical Sécurisé',
          desc: 'Conservez tous vos comptes-rendus, examens et radiographies dans une base de données cloud entièrement sécurisée.',
          badge: 'Haute Sécurité',
          features: ['Stockage cloud crypté', 'Indexation intelligente', 'Accès immédiat pour urgence']
        },
        {
          id: '04',
          title: 'Ordonnances Numériques',
          desc: 'Recevez instantanément vos prescriptions certifiées sur l’application et présentez-les en pharmacie en toute simplicité.',
          badge: 'Pharmacie intégrée',
          features: ['Code QR unique crypté', 'Renouvellements automatisés', 'Système de détection d’interactions']
        },
        {
          id: '05',
          title: 'Rappels et Alertes Intelligents',
          desc: 'Recevez des notifications précises pour vos rendez-vous et vos prises de médicaments afin de suivre rigoureusement votre traitement.',
          badge: 'IA Intelligente',
          features: ['Alertes push et SMS directes', 'Pilulier numérique intégré', 'Planification synchronisée']
        }
      ]
    }
  };

  const t = content[lang];
  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  // Let's pair each service with a specific stylized icon and colors matching the premium blue/white philosophy
  const getIcon = (id: string, className: string = "w-6 h-6") => {
    switch (id) {
      case '01': return <Calendar className={className} />;
      case '02': return <Video className={className} />;
      case '03': return <FileText className={className} />;
      case '04': return <Pill className={className} />;
      case '05': return <Bell className={className} />;
      default: return <Activity className={className} />;
    }
  };

  const activeService = t.services[activeTab] || t.services[0];

  return (
    <div className="py-24 bg-gradient-to-b from-blue-50/40 via-white to-blue-50/30 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 min-h-screen relative overflow-hidden transition-colors duration-300">
      
      {/* Decorative Blueprint & Pinterest Grid Elements - Elegant Blue lines */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#3b82f60d_1px,transparent_1px),linear-gradient(to_bottom,#3b82f60d_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none opacity-90" />
      
      {/* Glowing atmospheric blue centers */}
      <div className="absolute top-1/4 -left-1/4 w-[600px] h-[600px] rounded-full bg-blue-500/5 dark:bg-blue-600/5 blur-[150px] pointer-events-none -z-10" />
      <div className="absolute bottom-1/4 -right-1/4 w-[600px] h-[600px] rounded-full bg-blue-400/5 dark:bg-sky-500/5 blur-[150px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Elite Styled Header - Arabic font matching */}
        <div className="text-center max-w-4xl mx-auto mb-20 space-y-6">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-slate-900 dark:text-white leading-tight tracking-tight font-arabic">
            <span className="text-blue-600 dark:text-blue-400">خدماتنا المتميزة</span>
          </h1>

          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed font-bold font-arabic max-w-2xl mx-auto">
            {t.subtitle}
          </p>

          <div className="flex justify-center items-center gap-1.5 pt-1">
            <div className="w-8 h-1 bg-blue-600 rounded-full" />
            <div className="w-3 h-1 bg-blue-400 rounded-full animate-pulse" />
            <div className="w-1.5 h-1.5 bg-blue-300 rounded-full" />
          </div>
        </div>

        {/* High-fidelity Bento-Style Presentation Layer */}
        <div className="grid lg:grid-cols-12 gap-8 items-stretch pt-2">
          
          {/* Card left: Left showcase bento-block holding interactive detail preview of the active service */}
          <div className="lg:col-span-5 h-full flex flex-col">
            <div className="bg-white dark:bg-slate-900/90 backdrop-blur-2xl border-2 border-blue-500/20 dark:border-blue-900/30 rounded-[2.5rem] p-8 sm:p-10 shadow-[0_30px_70px_-15px_rgba(59,130,246,0.08)] flex flex-col justify-between h-full relative overflow-hidden group/showcase min-h-[580px]">
              
              {/* Golden layout grid and circles */}
              <div className="absolute top-0 right-0 w-48 h-48 bg-blue-500/5 rounded-full blur-[60px] pointer-events-none group-hover/showcase:scale-125 transition-transform duration-700" />
              <div className="absolute -bottom-12 -left-12 w-48 h-48 bg-sky-500/5 rounded-full blur-[60px] pointer-events-none group-hover/showcase:scale-125 transition-transform duration-700" />
              
              <div className="space-y-6 relative z-10">
                <div className="flex justify-between items-center pb-6 border-b border-blue-100 dark:border-blue-950/80">
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-mono font-extrabold text-blue-600 dark:text-blue-400 px-3 py-1 bg-blue-50 dark:bg-blue-950/40 rounded-full border border-blue-100 dark:border-blue-900/50">
                      ID: {activeService.id}
                    </span>
                    <span className="text-[11px] font-black uppercase text-amber-500 dark:text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded-full border border-amber-500/20 flex items-center gap-1">
                      <Sparkles className="w-3 h-3 text-amber-500 animate-pulse" />
                      {activeService.badge}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 text-xs font-semibold text-emerald-500 bg-emerald-500/10 px-3 py-1.5 rounded-full border border-emerald-500/20">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                    <span>{t.onlineStat}</span>
                  </div>
                </div>

                {/* Main animated interactive showcase detail */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-6 pt-4"
                  >
                    {/* Big Icon Frame with glowing concentric rings */}
                    <div className="flex justify-start">
                      <div className="relative">
                        <div className="absolute inset-0 bg-blue-600/15 rounded-3xl blur-md scale-110" />
                        <div className="w-16 h-16 rounded-3xl bg-blue-600 text-white flex items-center justify-center shadow-lg shadow-blue-500/30 relative border-2 border-blue-400">
                          {getIcon(activeService.id, "w-8 h-8")}
                        </div>
                      </div>
                    </div>

                    <div className="space-y-3 pt-2">
                      <h3 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white font-arabic tracking-tight leading-snug">
                        {activeService.title}
                      </h3>
                      <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400 font-bold leading-relaxed font-arabic">
                        {activeService.desc}
                      </p>
                    </div>

                    {/* Features checklist block */}
                    <div className="space-y-3.5 pt-6 border-t border-slate-100 dark:border-blue-950/50">
                      <h4 className="text-xs uppercase tracking-wider font-extrabold text-blue-800 dark:text-blue-400 font-arabic">
                        {t.featuresLabel}
                      </h4>
                      <div className="space-y-2.5">
                        {activeService.features.map((feature: string, fIdx: number) => (
                          <div key={fIdx} className="flex items-center gap-3 font-semibold font-arabic text-sm text-slate-700 dark:text-slate-350">
                            <CheckCircle2 className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
                            <span>{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Action area of left centerpiece */}
              <div className="pt-10 border-t border-slate-100 dark:border-blue-950/50 mt-10 relative z-10 flex flex-col sm:flex-row gap-4 items-stretch sm:items-center justify-between">
                <button 
                  onClick={() => window.dispatchEvent(new CustomEvent('navigateToTab', { detail: 'book' }))}
                  className="bg-blue-600 hover:bg-blue-500 text-white rounded-2xl px-6 py-4.5 font-black text-center text-sm transition-all shadow-[0_12px_24px_-8px_rgba(59,130,246,0.4)] hover:shadow-[0_12px_32px_-6px_rgba(59,130,246,0.5)] cursor-pointer flex items-center justify-center gap-2 font-arabic"
                >
                  <span>{t.contactBtn}</span>
                  <ArrowIcon className="w-4 h-4" />
                </button>

                <div className="flex items-center gap-2 justify-center py-2 shrink-0">
                  <Lock className="w-3.5 h-3.5 text-blue-600/70" />
                  <span className="text-[11px] font-mono tracking-wider font-extrabold text-slate-450 dark:text-slate-500 uppercase">
                    AES-256 ENCRYPTED
                  </span>
                </div>
              </div>

            </div>
          </div>

          {/* Right Cards list: High-fidelity layout holding other interactive service blocks */}
          <div className="lg:col-span-7 space-y-4">
            <div className="grid sm:grid-cols-1 gap-4.5">
              {t.services.map((service, index) => {
                const isActive = activeTab === index;
                return (
                  <motion.div
                    key={service.id}
                    onClick={() => setActiveTab(index)}
                    whileHover={{ scale: 1.012, y: -2 }}
                    whileTap={{ scale: 0.995 }}
                    className={`p-6 sm:p-7 rounded-[2rem] border-2 cursor-pointer transition-all duration-300 relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-6 ${
                      isActive 
                        ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white border-transparent shadow-[0_20px_45px_-12px_rgba(37,99,235,0.35)]' 
                        : 'bg-white hover:bg-blue-50/20 dark:bg-slate-900/80 dark:hover:bg-slate-900 border-blue-500/10 hover:border-blue-500/35 dark:border-slate-800/80 dark:hover:border-blue-900/30 shadow-[0_10px_30px_rgba(0,0,0,0.02)]'
                    }`}
                  >
                    
                    {/* Visual active ribbon on side */}
                    {isActive && (
                      <div className="absolute top-0 bottom-0 left-0 w-1.5 bg-blue-300" />
                    )}

                    <div className="flex items-start gap-5 flex-1">
                      {/* Interactive responsive Icon badge */}
                      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 border transition-all ${
                        isActive 
                          ? 'bg-white/10 border-white/20 text-white shadow-inner' 
                          : 'bg-blue-50/50 dark:bg-blue-950/20 border-blue-500/15 dark:border-blue-950 text-blue-600 dark:text-blue-400'
                      }`}>
                        {getIcon(service.id, "w-6 h-6 stroke-[2]")}
                      </div>

                      {/* Content block */}
                      <div className="space-y-1 my-auto">
                        <div className="flex items-center gap-2">
                          <span className={`text-[10px] font-mono tracking-wide font-black ${isActive ? 'text-blue-200' : 'text-blue-600 dark:text-blue-400'}`}>
                            {service.id}.
                          </span>
                          <h3 className={`text-lg sm:text-xl font-black font-arabic ${isActive ? 'text-white' : 'text-slate-900 dark:text-white'}`}>
                            {service.title}
                          </h3>
                        </div>
                        <p className={`text-xs sm:text-sm font-semibold font-arabic leading-relaxed max-w-xl ${isActive ? 'text-blue-105' : 'text-slate-500 dark:text-slate-400'}`}>
                          {service.desc}
                        </p>
                      </div>
                    </div>

                    {/* Action pill / indicator badge inside block */}
                    <div className="flex items-center justify-between md:justify-end gap-3 border-t md:border-t-0 border-white/10 md:pt-0 pt-4 relative z-10 shrink-0">
                      <span className={`text-[10px] font-bold font-arabic px-3 py-1.5 rounded-full border ${
                        isActive 
                          ? 'bg-white/15 border-white/25 text-white' 
                          : 'bg-slate-100 dark:bg-slate-800/85 border-slate-200/50 dark:border-slate-800 text-slate-500 dark:text-slate-400 group-hover:block'
                      }`}>
                        {service.badge}
                      </span>

                      <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                        isActive 
                          ? 'bg-white text-blue-700 shadow-md scale-105' 
                          : 'bg-blue-500/10 dark:bg-slate-800 text-blue-600 dark:text-blue-400 hover:bg-blue-600 hover:text-white'
                      }`}>
                        {isActive ? (
                          <CheckCircle2 className="w-5 h-5 stroke-[2]" />
                        ) : (
                          <ChevronRight className={`w-5 h-5 stroke-[2] ${isRTL ? 'rotate-180' : ''}`} />
                        )}
                      </div>
                    </div>

                  </motion.div>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
