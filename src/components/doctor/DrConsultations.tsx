import React, { useState, useEffect } from 'react';
import { Video, Phone, CheckCircle, Search, MessageSquare, Clock, RefreshCw, XCircle } from 'lucide-react';
import { db } from '../../lib/firebase';
import { collection, onSnapshot, doc, updateDoc, addDoc } from 'firebase/firestore';

export default function DrConsultations() {
  const [consultations, setConsultations] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    setLoading(true);
    const colRef = collection(db, 'appointments');
    const unsubscribe = onSnapshot(colRef, (snapshot) => {
      const list = snapshot.docs
        .map(dS => ({
          id: dS.id,
          ...dS.data()
        }))
        .filter((apt: any) => apt.type === 'consultation');
      setConsultations(list);
      setLoading(false);
    }, (err) => {
      console.error(err);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const handleUpdateStatus = async (id: string, newStatus: string) => {
    try {
      await updateDoc(doc(db, 'appointments', id), {
        status: newStatus
      });
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddDemoConsultation = async () => {
    try {
      await addDoc(collection(db, 'appointments'), {
        patientId: 'demo_' + Math.floor(Math.random() * 100),
        patientName: 'سارة عبد الله',
        doctorId: 'doctor_mohamed_bouzid',
        doctorName: 'د. محمد بوزيد',
        specialty: 'طبيب عام',
        date: new Date().toISOString().split('T')[0],
        time: '11:30 - 12:00',
        phone: '0550000000',
        status: 'pending',
        type: 'consultation',
        notes: 'استشارة فورية عن بعد'
      });
    } catch (err) {
      console.error(err);
    }
  };

  const pendingList = consultations.filter(c => c.status === 'pending');
  const activeList = consultations.filter(c => c.status !== 'pending' && c.status !== 'cancelled');

  const filteredPending = pendingList.filter(c => 
    (c.patientName || '').toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredActive = activeList.filter(c => 
    (c.patientName || '').toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 text-slate-800 dark:text-slate-100">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-black text-slate-800 dark:text-white">الاستشارات عن بُعد 🩺</h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm font-medium mt-1">إدارة وتحكّم باستشارات الفيديو والصوت والمحادثات النصية مع المرضى</p>
        </div>
        <button 
          onClick={handleAddDemoConsultation}
          className="bg-[#117676] hover:bg-[#0c5c5c] text-white px-6 py-2.5 rounded-xl font-bold flex items-center gap-2 shadow-lg shadow-[#117676]/20 transition-all cursor-pointer active:scale-95"
        >
          <Video className="w-5 h-5 animate-bounce" />
          إضافة استشارة تجريبية
        </button>
      </div>

      {loading ? (
        <div className="py-12 flex flex-col items-center justify-center gap-3 text-slate-400">
          <RefreshCw className="w-8 h-8 animate-spin text-[#117676]" />
          <span className="text-sm font-bold font-sans">جاري مزامنة الاستشارات مع Firestore...</span>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Active/Pending Consultations */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white dark:bg-slate-900 rounded-[2rem] border border-slate-100 dark:border-slate-800 shadow-[0_8px_30px_rgb(0,0,0,0.02)] p-6">
               <h3 className="text-lg font-black text-slate-800 dark:text-white mb-6 flex items-center gap-2">
                  <span className="relative flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                  </span>
                  في الانتظار الآن ({filteredPending.length})
               </h3>
               
               <div className="space-y-4">
                  {filteredPending.length === 0 ? (
                    <div className="p-8 text-center text-slate-400 font-bold border-2 border-dashed border-slate-100 dark:border-slate-800/80 rounded-2xl">
                      لا توجد استشارات متصلة بقاعدة البيانات في قائمة الانتظار حالياً.
                    </div>
                  ) : (
                    filteredPending.map((c: any) => (
                      <div key={c.id} className="border border-emerald-100 dark:border-emerald-900/30 bg-emerald-50/20 dark:bg-emerald-950/10 rounded-2xl p-5 flex flex-col sm:flex-row gap-4 justify-between items-center relative overflow-hidden group">
                         <div className="absolute top-0 right-0 w-2 h-full bg-emerald-500"></div>
                         <div className="flex items-center gap-4 w-full sm:w-auto">
                            <div className="w-14 h-14 bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-emerald-100 dark:border-emerald-900/30 flex items-center justify-center p-1 relative shrink-0">
                               <img src={`https://ui-avatars.com/api/?name=${c.patientName || 'A'}&background=f1f5f9&color=0f172a`} className="w-full h-full rounded-lg" />
                               <div className="absolute -bottom-1.5 -right-1.5 w-6 h-6 bg-purple-100 text-purple-600 rounded-lg flex items-center justify-center border-2 border-white dark:border-slate-800">
                                 <Video className="w-3 h-3" />
                               </div>
                            </div>
                            <div>
                               <h4 className="font-bold text-slate-850 dark:text-slate-150">{c.patientName || 'مريض مسجل'}</h4>
                               <p className="text-xs text-slate-500 mt-1">{c.specialty || 'استشارة عامة'} • {c.notes || 'استشارة فورية عن بعد'}</p>
                            </div>
                         </div>
                         <div className="flex gap-2 w-full sm:w-auto">
                           <button 
                             onClick={() => handleUpdateStatus(c.id, 'active')}
                             className="flex-1 sm:flex-none px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold shadow-lg shadow-emerald-500/20 transition-all flex items-center justify-center gap-2"
                           >
                             قبول الطلب
                           </button>
                           <button 
                             onClick={() => handleUpdateStatus(c.id, 'cancelled')}
                             className="p-2.5 text-red-500 bg-red-50 dark:bg-red-950/35 hover:bg-red-100 rounded-xl font-bold transition-all"
                           >
                             <XCircle className="w-5 h-5" />
                           </button>
                         </div>
                      </div>
                    ))
                  )}
               </div>
            </div>
            
            {/* Active Consultations Table */}
            <div className="bg-white dark:bg-slate-900 rounded-[2rem] border border-slate-100 dark:border-slate-800 shadow-[0_8px_30px_rgb(0,0,0,0.02)] overflow-hidden">
               <div className="p-6 border-b border-slate-50 dark:border-slate-800/80">
                  <h3 className="text-lg font-black text-slate-800 dark:text-white">الاستشارات الجارية والمؤكدة</h3>
               </div>
               {filteredActive.length === 0 ? (
                 <div className="p-8 text-center text-slate-400 font-bold">
                   لا توجد استشارات مقبولة حالياً.
                 </div>
               ) : (
                 <table className="w-full text-right">
                    <tbody className="divide-y divide-slate-50 dark:divide-slate-800">
                      {filteredActive.map((c: any) => (
                        <tr key={c.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-950/20 transition-colors">
                          <td className="px-6 py-4">
                             <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-xl bg-teal-50 dark:bg-teal-950/30 text-teal-600 flex items-center justify-center font-bold">
                                   <MessageSquare className="w-4 h-4" />
                                </div>
                                <div>
                                   <p className="font-bold text-sm text-slate-850 dark:text-slate-150">{c.patientName}</p>
                                   <p className="text-[11px] text-slate-400">{c.date} • {c.specialty}</p>
                                </div>
                             </div>
                          </td>
                          <td className="px-6 py-4 text-left">
                             <button
                               onClick={() => handleUpdateStatus(c.id, 'completed')}
                               className="text-emerald-600 bg-emerald-50 dark:bg-emerald-950/40 px-4 py-1.5 rounded-lg text-xs font-bold hover:bg-emerald-600 hover:text-white transition-colors"
                             >
                               إنهاء الجلسة 🩺
                             </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                 </table>
               )}
            </div>
          </div>

          {/* Sidebar for Messages/Recent */}
          <div className="bg-white dark:bg-slate-900 rounded-[2rem] border border-slate-100 dark:border-slate-800 shadow-[0_8px_30px_rgb(0,0,0,0.02)] p-6 flex flex-col h-[600px]">
            <h3 className="text-lg font-black text-slate-850 dark:text-slate-150 mb-4">الرسائل الأخيرة</h3>
            <div className="relative mb-6">
              <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
              <input 
                type="text" 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="بحث في الرسائل والطلب..." 
                className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl py-2 pr-10 pl-4 text-sm focus:outline-none focus:ring-2 focus:ring-[#117676]/20 focus:border-[#117676]" 
              />
            </div>
            
            <div className="flex-1 overflow-y-auto space-y-4 pr-1">
               {[
                 {name: 'خالد إبراهيم', msg: 'دكتور، هل يمكنني تناول الدواء...', time: 'منذ 10 د'},
                 {name: 'منى علي', msg: 'شكراً لك دكتور، أشعر بتحسن كبير', time: 'منذ 1 س'},
                 {name: 'ياسين محمد', msg: 'نتيجة التحليل مرفقة', time: 'أمس'},
               ].map((msg, i) => (
                  <div key={i} className="flex gap-3 p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-950/20 cursor-pointer transition-colors border border-transparent hover:border-slate-100 dark:hover:border-slate-800">
                     <div className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-700 shrink-0"></div>
                     <div className="flex-1 min-w-0 font-sans">
                        <div className="flex justify-between items-baseline mb-0.5">
                           <p className="text-sm font-bold text-slate-800 dark:text-slate-200 truncate">{msg.name}</p>
                           <span className="text-[10px] font-bold text-slate-400 shrink-0">{msg.time}</span>
                        </div>
                        <p className="text-xs text-slate-500 dark:text-slate-400 truncate">{msg.msg}</p>
                     </div>
                  </div>
               ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
