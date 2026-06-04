import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Eye, 
  Target, 
  ShieldCheck, 
  Clock, 
  UserCheck, 
  Heart, 
  Smile, 
  Users, 
  BriefcaseMedical, 
  Sparkles, 
  TrendingUp, 
  Compass, 
  Award, 
  Activity, 
  CheckCircle2, 
  ArrowUpRight, 
  Lock,
  ArrowLeft,
  ArrowRight
} from 'lucide-react';
import { Lang } from '../lib/i18n';

export default function AboutUs({ lang, isRTL }: { lang: Lang; isRTL: boolean }) {
  const [activeTab, setActiveTab] = useState<'mission' | 'vision' | 'values' | 'goals'>('mission');

  const content = {
    ar: {
      tag: 'من نحن وما نقدمه من قيمة',
      title: 'قصتنا وهويتنا الرقمية',
      subtitle: 'نحن لا نقدم مجرد منصة طبية، بل نبني مستقبلاً آمناً ومشرقاً للرعاية الصحية في الجزائر والوطن العربي، من خلال حلول ذكية تجمع بين دقة الأداء وجمال التصميم باللونين الأزرق الفاخر والأبيض النقي.',
      
      storyTitle: 'مسيرتنا نحو الريادة الرقمية',
      storyDesc1: 'تأسست مبادرتنا لتجاوز الحواجز التقليدية في الرعاية الصحية. نؤمن بعالم تتوفر فيه الرعاية الطبية الفائقة بضغطة زر واحدة بكل أريحية وأمان كامل وبأرقى الأساليب.',
      storyDesc2: 'نهدف لتمكين أكثر من مليون مريض وتوفير وصول كامل وشامل مع الحفاظ على خصوصية بياناتهم الطبية كأولوية قصوى.',
      
      tabLabels: {
        mission: 'رسالتنا الطبية',
        vision: 'رؤيتنا المستقبلية',
        values: 'قيمنا المهنية',
        goals: 'أهدافنا الاستراتيجية'
      },
      
      mission: {
        title: 'رسالتنا الطبية',
        desc: 'توفير حلول صحية رقمية مبتكرة تربط المرضى بالنخبة الأطباء بسهولة مطلقة وأمان مشفر بالكامل لضمان رعاية متكاملة.',
        points: ['تسهيل التواصل الفوري للأطباء', 'تأمين كامل للسجلات والملفات الطبية', 'توفير استشارات فيديو عالية الدقة وثابتة']
      },
      vision: {
        title: 'رؤيتنا المستقبلية',
        desc: 'أن نكون المنصة الصحية الرقمية الأولى والأكثر ثقة وسهولة في الاستخدام في الجزائر والعالم العربي.',
        points: ['تغطية طبية ذكية لـ 58 ولاية', 'دمج تقنيات الذكاء الاصطناعي لتشخيص مبشّر', 'بيئة رقمية مدمجة وسهلة لمختلف الفئات']
      },
      values: {
        title: 'قيمنا المهنية',
        desc: 'الأمان، الجودة، الشفافية، وسرعة الاستجابة لصحة أفضل وأكثر إيجابية.',
        points: ['تشفير عسكري للبيانات الحساسة', 'كادر طبي معتمد وفحوصات صارمة', 'شفافية كاملة في التسعير والآراء']
      },
      goals: {
        title: 'أهدافنا الاستراتيجية',
        desc: 'بناء جسر تواصل رقمي يحقق نقلة نوعية في تجربة المريض الطبيب بالكامل.',
        points: ['الراحة والحد من فترات الانتظار كلياً', 'مساهمة فعالة في التحول الرقمي الصحي', 'تمكين المرضى في المناطق البعيدة والأرياف']
      },

      stats: [
        { value: '+50', label: 'تخصص طبي دقيق', icon: <BriefcaseMedical className="w-5 h-5 text-blue-600" /> },
        { value: '+500', label: 'طبيب معتمد ونشط', icon: <UserCheck className="w-5 h-5 text-blue-600" /> },
        { value: '+20K', label: 'صحة مستخدم مؤمنة', icon: <Users className="w-5 h-5 text-blue-600" /> },
        { value: '+100K', label: 'استشارة ناجحة وآمنة', icon: <CheckCircle2 className="w-5 h-5 text-blue-600" /> }
      ],

      whyTitle: 'لماذا نهتم بتقديم الأفضل؟',
      whyText: 'تصاميمنا المتقنة تجمع بين راحة العين وسهولة الاستخدام الكلية لتقديم بيئة علاجية ملهمة وموثوقة.',
      features: [
        { title: 'موثوقية وأمان فائق', desc: 'تشفير شامل لبياناتك الشخصية والملف الطبي الحساس.', icon: <ShieldCheck className="w-6 h-6" /> },
        { title: 'سرعة استجابة فائقة', desc: 'تنبيهات فورية وحجوزات في غضون ثوانٍ تفادياً لأي انتظار.', icon: <Clock className="w-6 h-6" /> },
        { title: 'أطباء بنظام فلترة دقيق', desc: 'فريق معتمد يمر بفحص وتوثيق يدوي لضمان سلامتك الطبية.', icon: <UserCheck className="w-6 h-6" /> }
      ],

      ctaTitle: 'نحن هنا لنكون رفيقك نحو صحة مستدامة وأكثر إشراقاً',
      ctaText: 'التزامنا الكامل ومستويات الأمان العالية لدينا يجعلان من منصتنا الاختيار الأكثر أماناً لك وبعائلتك الفاضلة.',
      ctaBtn: 'حجز موعد فوري',
      privacyBadge: 'بياناتك مشفرة وفق معايير HIPAA العالمية'
    },
    en: {
      tag: 'Who We Are & What We Excel At',
      title: 'Our Journey & Digital Identity',
      subtitle: 'We do not just host consultations; we actively reshape digital healthcare in Algeria and the Arab world by merging clinically sound security features with a visually relaxing, luxury blue-and-white canvas.',
      
      storyTitle: 'Our Path to Digital Healthcare Leadership',
      storyDesc1: 'Founded to dismantle physical healthcare barriers, we believe in a world where clinical excellence is instantly reachable from the privacy and comfort of your living room.',
      storyDesc2: 'We empower more than one million patients across diverse states with dynamic resources while regarding patient data confidentiality as our absolute duty.',
      
      tabLabels: {
        mission: 'Our Mission',
        vision: 'Our Vision',
        values: 'Our Values',
        goals: 'Our Strategic Goals'
      },

      mission: {
        title: 'Our Medical Mission',
        desc: 'Deploy state-of-the-art secure healthcare systems to easily connect physical and digital providers to patients with full trust.',
        points: ['Facilitate seamless provider communication', 'Secure healthcare files completely', 'Deliver crystal-clear, stable video consultations']
      },
      vision: {
        title: 'Our Future Vision',
        desc: 'Become the undisputed most reliable and easiest digital medical portal in Algeria and the MENA region.',
        points: ['Intelligent coverage across 58 states', 'Integrate AI pre-diagnostics models', 'Intuitive visual patterns for older generations']
      },
      values: {
        title: 'Our Elite Values',
        desc: 'Secure architecture, ultimate clinical transparency, and maximum user responsiveness.',
        points: ['Military-grade end-to-end data encryption', 'Vetted and hand-certified providers', '100% genuine pricing and reviewed feedback']
      },
      goals: {
        title: 'Strategic Objectives',
        desc: 'Establish a seamless digital healthcare bridge to substantially enhance patient therapy.',
        points: ['Eliminate in-patient physical queues entirely', 'Leading the digital health transition', 'Reach remote rural environments with ease']
      },

      stats: [
        { value: '+50', label: 'Medical Specialties', icon: <BriefcaseMedical className="w-5 h-5 text-blue-600" /> },
        { value: '+500', label: 'Vetted Specialists', icon: <UserCheck className="w-5 h-5 text-blue-600" /> },
        { value: '+20K', label: 'Active Protected Patients', icon: <Users className="w-5 h-5 text-blue-600" /> },
        { value: '+100K', label: 'Secure Digital Sessions', icon: <CheckCircle2 className="w-5 h-5 text-blue-600" /> }
      ],

      whyTitle: 'Why We Strive For Professional Excellence',
      whyText: 'Our meticulous blueprints match visual simplicity with premium medical rigor to yield a motivating clinical experience.',
      features: [
        { title: 'Sovereign Clinical Security', desc: 'Secure vaults protect your historical health and diagnostics.', icon: <ShieldCheck className="w-6 h-6" /> },
        { title: 'Sub-second Responsiveness', desc: 'Zero-latency appointments keep your schedules highly optimal.', icon: <Clock className="w-6 h-6" /> },
        { title: 'Certified and Vetted', desc: 'Explicitly reviewed healthcare degrees verified for physical practices.', icon: <UserCheck className="w-6 h-6" /> }
      ],

      ctaTitle: 'Your Ultimate Companion Toward Sustainable Digital Health',
      ctaText: 'We prioritize HIPAA cloud standards alongside user comfort to make us the premium hub for your entire family.',
      ctaBtn: 'Instant Scheduling',
      privacyBadge: 'Sovereign client records encrypted via AES-256'
    },
    fr: {
      tag: 'Qui Nous Sommes & Notre Valeur',
      title: 'Notre Histoire & Identité Digitale',
      subtitle: 'Nous ne nous contentons pas de connecter des patients ; nous construisons le futur de la médecine numérique en Algérie et dans le monde arabe avec une interface de luxe bleu et blanc.',
      
      storyTitle: 'Notre Voie vers le Leadership Numérique',
      storyDesc1: 'Créée pour abolir les barrières géographiques et de temps, notre solution vous offre des soins d’élite d’un simple clic, de manière confidentielle.',
      storyDesc2: 'Nous aidons des milliers d’utilisateurs à accéder à des informations fiables, tout en faisant de la confidentialité une priorité cardinale.',
      
      tabLabels: {
        mission: 'Notre Mission',
        vision: 'Notre Vision',
        values: 'Nos Valeurs',
        goals: 'Nos Objectifs'
      },

      mission: {
        title: 'Notre Mission Médicale',
        desc: 'Mettre en place des outils innovants reliant les praticiens et les patients avec une rigueur absolue.',
        points: ['Simplifier les contacts médicaux', 'Sécuriser pleinement le dossier patient', 'Offrir des téléconsultations de haute qualité']
      },
      vision: {
        title: 'Notre Vision d’Avenir',
        desc: 'Devenir le portail de santé en ligne le plus sécurisé, fiable et élégant en Algérie et au MENA.',
        points: ['Couverture médicale sur 58 wilayas', 'Intégration technologique innovante', 'Interface ergonomique et accessible à tous']
      },
      values: {
        title: 'Nos Valeurs Clés',
        desc: 'Sécurité de bout en bout, transparence absolue et praticité moderne.',
        points: ['Chiffrement renforcé des données médicales', 'Validation rigoureuse des diplômes praticiens', 'Méthodologie transparente et évaluations vérifiées']
      },
      goals: {
        title: 'Nos Objectifs Stratégiques',
        desc: 'Établir une synergie numérique qui élève les soins de santé au quotidien.',
        points: ['Suppression complète des files d’attente', 'Modernisation active des hôpitaux et cabinets', 'Accès simplifié pour les zones reculées']
      },

      stats: [
        { value: '+50', label: 'Spécialités de pointe', icon: <BriefcaseMedical className="w-5 h-5 text-blue-600" /> },
        { value: '+500', label: 'Praticiens Certifiés', icon: <UserCheck className="w-5 h-5 text-blue-600" /> },
        { value: '+20K', label: 'Patients Sécurisés', icon: <Users className="w-5 h-5 text-blue-600" /> },
        { value: '+100K', label: 'Consultations Archivées', icon: <CheckCircle2 className="w-5 h-5 text-blue-600" /> }
      ],

      whyTitle: 'Pourquoi Viser l’Excellence Clinique ?',
      whyText: 'Nos choix de design épurés combinent confort oculaire et rapidité pour vous inspirer confiance.',
      features: [
        { title: 'Protection Souveraine', desc: 'Vos documents et données cliniques sont hautement cryptés.', icon: <ShieldCheck className="w-6 h-6" /> },
        { title: 'Rapidité d’Exécution', desc: 'Processus fluide de prise de rendez-vous en quelques clics.', icon: <Clock className="w-6 h-6" /> },
        { title: 'Médecins Vérifiés', desc: 'Processus d’agrément strict pour garantir votre santé.', icon: <UserCheck className="w-6 h-6" /> }
      ],

      ctaTitle: 'Votre compagnon ultime vers une santé numérique harmonieuse',
      ctaText: 'Notre engagement et nos critères d’excellence font de nous la plateforme idéale pour vous et vos proches.',
      ctaBtn: 'Prendre Rendez-vous',
      privacyBadge: 'Données protégées conformément aux normes HIPAA'
    }
  };

  const t = content[lang] || content.ar;
  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  const currentTabData = () => {
    switch (activeTab) {
      case 'mission': return t.mission;
      case 'vision': return t.vision;
      case 'values': return t.values;
      case 'goals': return t.goals;
      default: return t.mission;
    }
  };

  const activeData = currentTabData();

  return (
    <div className="py-24 bg-gradient-to-b from-blue-50/40 via-white to-blue-50/30 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 min-h-screen relative overflow-hidden transition-colors duration-300">
      
      {/* Decorative Grid Lines - Swiss Modern Concept - Azul & White theme only */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#3b82f60a_1px,transparent_1px),linear-gradient(to_bottom,#3b82f60a_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none opacity-80" />
      
      {/* Visual atmospheric ambient deep blue lights */}
      <div className="absolute top-[12%] right-[5%] w-[500px] h-[500px] rounded-full bg-blue-500/5 dark:bg-blue-600/5 blur-[140px] pointer-events-none -z-10" />
      <div className="absolute bottom-[20%] left-[5%] w-[450px] h-[450px] rounded-full bg-sky-500/5 dark:bg-blue-500/5 blur-[130px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Elite Styled Section Header */}
        <div className="text-center max-w-4xl mx-auto mb-20 space-y-6">
          <div className="flex justify-center">
            <span className="text-[11px] sm:text-xs font-black text-blue-700 bg-blue-105 dark:text-blue-300 dark:bg-blue-950/40 border-2 border-blue-200/50 dark:border-blue-900/40 rounded-full px-5 py-2 inline-flex items-center gap-1.5 font-arabic shadow-sm uppercase tracking-wide">
              <Sparkles className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400 animate-pulse" />
              <span>{t.tag}</span>
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-slate-900 dark:text-white leading-tight tracking-tight font-arabic">
            <span className="text-blue-600 dark:text-blue-400">{t.title.split(' ')[0]}</span> {t.title.split(' ').slice(1).join(' ')}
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

        {/* High-fidelity Pinterest Bento & Asymmetry Representation */}
        <div className="grid lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Card Left: Content and Story Highlights block */}
          <div className="lg:col-span-5 h-full flex flex-col justify-between">
            <div className="bg-white/90 dark:bg-slate-900/90 backdrop-blur-3xl border-2 border-blue-500/10 dark:border-blue-900/30 rounded-[2.5rem] p-8 sm:p-10 shadow-[0_30px_70px_-15px_rgba(59,130,246,0.06)] flex flex-col justify-between h-full relative overflow-hidden group/story min-h-[520px]">
              
              <div className="absolute top-0 right-0 w-48 h-48 bg-blue-500/5 rounded-full blur-[60px] pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-44 h-44 bg-blue-400/5 rounded-full blur-[50px] pointer-events-none" />

              <div className="space-y-6 relative z-10">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-1 bg-blue-600 rounded-full" />
                  <span className="text-xs font-mono font-extrabold text-blue-600 dark:text-blue-400 uppercase tracking-widest">
                    OUR HERITAGE
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white font-arabic tracking-tight leading-snug">
                  {t.storyTitle}
                </h3>

                <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400 font-bold leading-relaxed font-arabic">
                  {t.storyDesc1}
                </p>

                <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400 font-bold leading-relaxed font-arabic">
                  {t.storyDesc2}
                </p>
              </div>

              {/* Verified Badge and dynamic certification bar */}
              <div className="pt-8 border-t border-slate-150/60 dark:border-blue-950/50 mt-10 relative z-10">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-blue-100/60 dark:bg-blue-950/40 rounded-full border border-blue-200/50 dark:border-blue-900/50 flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <h4 className="text-sm font-black text-slate-900 dark:text-white font-arabic">
                      معايير تشفير وحوكمة معتمدة
                    </h4>
                    <p className="text-xs font-bold text-slate-450 dark:text-slate-400 font-arabic">
                      تخزين سحابي معزول بالكامل ومؤمن لسرية بيانات المرضى
                    </p>
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* Card Right: Interlocking interactive Tab-Switcher Bento Grid block */}
          <div className="lg:col-span-7 h-full flex flex-col justify-between">
            <div className="bg-white/95 dark:bg-slate-900/90 backdrop-blur-3xl border-2 border-blue-500/15 dark:border-blue-900/30 rounded-[2.5rem] p-6 sm:p-10 shadow-[0_35px_80px_-20px_rgba(59,130,246,0.06)] flex flex-col justify-between h-full relative overflow-hidden min-h-[520px]">
              
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-blue-500/5 rounded-full blur-[80px] pointer-events-none" />

              <div className="space-y-8 relative z-10 w-full">
                
                {/* Visual Premium Category Switcher */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 border-b border-slate-100 dark:border-blue-950/80 pb-4">
                  {(Object.keys(t.tabLabels) as Array<'mission' | 'vision' | 'values' | 'goals'>).map((tabKey) => {
                    const active = activeTab === tabKey;
                    return (
                      <button
                        key={tabKey}
                        onClick={() => setActiveTab(tabKey)}
                        className={`py-3.5 px-3.5 rounded-2xl text-xs sm:text-sm font-black font-arabic transition-all duration-300 cursor-pointer select-none border relative overflow-hidden text-center ${
                          active 
                            ? 'bg-blue-600 text-white border-transparent shadow-lg shadow-blue-500/20' 
                            : 'bg-slate-50 dark:bg-slate-950/40 hover:bg-slate-100 dark:hover:bg-slate-950 text-slate-650 dark:text-slate-400 border-slate-100 dark:border-slate-800'
                        }`}
                      >
                        {active && (
                          <motion.div 
                            layoutId="activeAboutTabGrid"
                            className="absolute inset-0 bg-blue-600 -z-10"
                            transition={{ type: "spring", stiffness: 350, damping: 30 }}
                          />
                        )}
                        <span className="relative z-10">{t.tabLabels[tabKey]}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Animated content transition inside the interactive bento card */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, x: isRTL ? -15 : 15 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: isRTL ? 15 : -15 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-6 pt-2"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-11 h-11 bg-blue-50 dark:bg-blue-950/40 text-blue-600 rounded-2xl flex items-center justify-center border border-blue-100 dark:border-blue-900/50">
                        {activeTab === 'mission' && <Target className="w-5 h-5 stroke-[2.5]" />}
                        {activeTab === 'vision' && <Eye className="w-5 h-5 stroke-[2.5]" />}
                        {activeTab === 'values' && <Award className="w-5 h-5 stroke-[2.5]" />}
                        {activeTab === 'goals' && <Compass className="w-5 h-5 stroke-[2.5]" />}
                      </div>
                      <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white font-arabic tracking-tight">
                        {activeData.title}
                      </h3>
                    </div>

                    <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400 font-bold leading-relaxed font-arabic max-w-xl">
                      {activeData.desc}
                    </p>

                    {/* Checkpoints of dynamic metrics features */}
                    <div className="space-y-3.5 pt-6 border-t border-slate-105/60 dark:border-blue-950/50">
                      {activeData.points.map((point: string, pIdx: number) => (
                        <div key={pIdx} className="flex items-center gap-3.5 text-sm sm:text-base font-semibold font-arabic text-slate-700 dark:text-slate-350">
                          <div className="w-5 h-5 bg-blue-105 dark:bg-blue-950/50 rounded-full flex items-center justify-center shrink-0 border border-blue-200/40 dark:border-blue-900/35">
                            <span className="w-1.5 h-1.5 rounded-full bg-blue-600 dark:bg-blue-400" />
                          </div>
                          <span>{point}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>

              </div>

              {/* Bottom interaction action row within Tab Bento card */}
              <div className="pt-8 border-t border-slate-150/60 dark:border-blue-950/50 mt-10 flex flex-col sm:flex-row gap-4 items-stretch sm:items-center justify-between relative z-10">
                <div className="flex items-center gap-2">
                  <Activity className="w-4 h-4 text-emerald-500 animate-pulse" />
                  <span className="text-[11px] font-mono tracking-wider font-extrabold text-emerald-500 uppercase">
                    ACTIVE PLATFORM COMPLIANCE
                  </span>
                </div>

                <button 
                  onClick={() => window.dispatchEvent(new CustomEvent('navigateToTab', { detail: 'book' }))}
                  className="bg-blue-600 hover:bg-blue-500 text-white rounded-2xl px-6 py-4 font-black text-center text-sm transition-all shadow-[0_12px_24px_-8px_rgba(59,130,246,0.4)] hover:shadow-[0_12px_32px_-6px_rgba(59,130,246,0.5)] cursor-pointer flex items-center justify-center gap-2 font-arabic"
                >
                  <span>{t.ctaBtn}</span>
                  <ArrowIcon className="w-4 h-4" />
                </button>
              </div>

            </div>
          </div>

        </div>

        {/* Dynamic Metric Numbers block - Crisp blue and white panels */}
        <div className="mt-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 items-center">
            {t.stats.map((stat, sIdx) => (
              <div 
                key={sIdx} 
                className="bg-white/80 dark:bg-slate-900/60 backdrop-blur-3xl border border-blue-500/10 dark:border-slate-800 rounded-3xl p-6 flex items-center gap-4 shadow-[0_10px_35px_-8px_rgba(59,130,246,0.03)] hover:border-blue-500/25 transition-all group/stat"
              >
                <div className="w-12 h-12 bg-blue-50 dark:bg-blue-950/40 rounded-2xl border border-blue-100 dark:border-blue-900/50 flex items-center justify-center shrink-0 group-hover/stat:bg-blue-600 group-hover/stat:text-white transition-all duration-300">
                  {React.cloneElement(stat.icon, { className: "w-5 h-5 text-blue-600 group-hover/stat:text-white transition-colors" })}
                </div>
                <div className="space-y-0.5">
                  <h4 className="text-2xl sm:text-3xl font-black font-mono text-slate-900 dark:text-white leading-none tracking-tight">
                    {stat.value}
                  </h4>
                  <p className="text-xs font-bold text-slate-500 dark:text-slate-450 font-arabic">
                    {stat.label}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Middle Section: "Why We Care" Trust block */}
        <div className="mt-32">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 dark:text-white tracking-tight font-arabic">
              {t.whyTitle}
            </h2>
            <p className="text-base text-slate-600 dark:text-slate-400 font-bold font-arabic leading-relaxed">
              {t.whyText}
            </p>
            <div className="w-16 h-1 bg-blue-600 rounded-full mx-auto" />
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {t.features.map((feature, idx) => (
              <div 
                key={idx} 
                className="bg-white dark:bg-slate-950/80 p-8 rounded-[2.5rem] border border-slate-150 dark:border-slate-800 shadow-[0_10px_30px_rgba(0,0,0,0.02)] hover:border-blue-500/20 hover:shadow-lg transition-all duration-400 flex flex-col justify-between min-h-[220px]"
              >
                <div className="w-14 h-14 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 border border-blue-105 dark:border-blue-900/50 rounded-2xl flex items-center justify-center mb-6">
                  {feature.icon}
                </div>
                <div className="text-start space-y-2">
                  <h4 className="text-lg font-black text-slate-900 dark:text-white font-arabic">{feature.title}</h4>
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 font-bold font-arabic leading-relaxed">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Banner - Sovereign Trust Banner with glowing visual cues */}
        <div className="mt-32 relative">
          <div className="bg-gradient-to-br from-indigo-950 via-slate-900 to-indigo-900 dark:from-slate-950 dark:via-blue-950 dark:to-slate-950 border border-blue-900/40 rounded-[3rem] p-8 sm:p-14 md:p-16 relative overflow-hidden shadow-2xl flex flex-col justify-between items-stretch">
            
            {/* Visual mesh element of high fidelity */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:24px_24px] rounded-[3rem] opacity-40 pointer-events-none" />
            <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-br from-teal-400/10 to-teal-600/10 rounded-full blur-[80px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-br from-blue-500/10 to-indigo-600/10 rounded-full blur-[80px] pointer-events-none" />

            <div className="relative z-10 flex flex-col lg:flex-row items-center gap-10 justify-between w-full max-w-6xl mx-auto">
              
              <div className="space-y-6 text-center lg:text-start flex-1">
                <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-1.5 rounded-full text-xs font-bold text-teal-400 font-mono tracking-wide uppercase">
                  <Lock className="w-3.5 h-3.5 text-teal-400" />
                  <span>{t.privacyBadge}</span>
                </div>

                <h2 className="text-2xl sm:text-3xl md:text-4.5xl font-black text-white font-arabic leading-snug">
                  {t.ctaTitle}
                </h2>

                <p className="text-sm sm:text-base text-slate-300 font-medium font-arabic max-w-2xl leading-relaxed">
                  {t.ctaText}
                </p>
              </div>

              {/* Action layout button wrapper */}
              <div className="shrink-0 flex flex-col items-center gap-3 w-full lg:w-auto">
                <motion.button 
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => window.dispatchEvent(new CustomEvent('navigateToTab', { detail: 'book' }))}
                  className="w-full lg:w-auto bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white rounded-2xl px-10 py-5 font-black text-center text-base transition-all shadow-[0_12px_24px_-8px_rgba(59,130,246,0.5)] cursor-pointer flex items-center justify-center gap-3.5 font-arabic"
                >
                  <span>{t.ctaBtn}</span>
                  <ArrowIcon className="w-5 h-5" />
                </motion.button>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono">
                  AES-256 SECURED CONNECTION
                </span>
              </div>

            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
