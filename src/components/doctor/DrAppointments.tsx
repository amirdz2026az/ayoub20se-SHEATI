import React, { useState, useEffect } from 'react';
import { Calendar, Search, Filter, MoreVertical, Stethoscope, Video, Phone, CheckCircle, Clock, XCircle, RefreshCw } from 'lucide-react';
import { db } from '../../lib/firebase';
import { collection, onSnapshot, doc, updateDoc, addDoc } from 'firebase/firestore';

export default function DrAppointments() {
  const [appointments, setAppointments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'pending' | 'completed' | 'cancelled'>('all');

  useEffect(() => {
    setLoading(true);
    const colRef = collection(db, 'appointments');
    const unsubscribe = onSnapshot(colRef, (snapshot) => {
      const list = snapshot.docs.map(dS => ({
        id: dS.id,
        ...dS.data()
      }));
      setAppointments(list);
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
      console.error("Error updating appointment: ", err);
    }
  };

  const handleAddDemoAppointment = async () => {
    try {
      await addDoc(collection(db, 'appointments'), {
        patientId: 'demo_' + Math.floor(Math.random() * 100),
        patientName: 'أحمد مرابط',
        doctorId: 'doctor_mohamed_bouzid',
        doctorName: 'د. محمد بوزيد',
        specialty: 'أخصائي أمراض القلب',
        date: new Date().toISOString().split('T')[0],
        time: '12:30 - 13:00',
        phone: '0551234567',
        status: 'pending',
        type: 'clinic',
        notes: 'متابعة دورية'
      });
    } catch (err) {
      console.error(err);
    }
  };

  // Filter & Search Logic
  const filtered = appointments.filter(apt => {
    // Only display clinic/standard appointments here
    const isStandardType = apt.type !== 'consultation';
    if (!isStandardType && appointments.some(a => a.type === 'clinic')) {
      // If we have distinct types, separate them. If not, show all.
      return false;
    }
    
    const matchesSearch = (apt.patientName || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
                          (apt.specialty || '').toLowerCase().includes(searchTerm.toLowerCase());
    
    if (filterStatus === 'all') return matchesSearch;
    return matchesSearch && apt.status === filterStatus;
  });

  // Default fallback mock data if Firestore is dry
  const displayList = filtered.length > 0 ? filtered : (
    searchTerm || filterStatus !== 'all' ? [] : [
      { id: 'mock1', patientName: 'أحمد خالد', date: 'اليوم، 10:00 ص', specialty: 'عيادة', status: 'approved', type: 'clinic' },
      { id: 'mock2', patientName: 'سارة عبد الله', date: 'اليوم، 11:30 ص', specialty: 'فيديو', status: 'pending', type: 'clinic' },
      { id: 'mock3', patientName: 'عمر فاروق', date: 'غداً، 09:00 ص', specialty: 'صوتية', status: 'approved', type: 'clinic' }
    ]
  );

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 text-slate-800 dark:text-slate-100">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 animate-fade-in">
        <div>
          <h2 className="text-2xl font-black text-slate-800 dark:text-white">إدارة المواعيد المباشرة 🩺</h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm font-medium mt-1">عرض ومتابعة الحجوزات القادمة من قاعدة البيانات بصفة فورية</p>
        </div>
        <button 
          onClick={handleAddDemoAppointment}
          className="bg-[#117676] hover:bg-[#0c5c5c] text-white px-6 py-2.5 rounded-xl font-bold flex items-center gap-2 shadow-lg shadow-[#117676]/20 transition-all cursor-pointer active:scale-95"
        >
          <Calendar className="w-5 h-5 animate-bounce" />
          إضافة حجز تجريبي سريع
        </button>
      </div>

      {/* Google Sheets Sync panel integration has been disabled per user request */}

      <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-[2rem] shadow-[0_8px_30px_rgb(0,0,0,0.02)] overflow-hidden">
        <div className="p-6 border-b border-slate-50 dark:border-slate-800/80 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <div className="relative flex-1 sm:w-64">
              <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
              <input 
                type="text" 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="بحث باسم المريض..." 
                className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl py-2 pr-10 pl-4 text-sm focus:outline-none focus:ring-2 focus:ring-[#117676]/20 focus:border-[#117676]" 
              />
            </div>
          </div>
          
          <div className="flex bg-slate-100 dark:bg-slate-955 p-1 rounded-xl w-full sm:w-auto border border-transparent dark:border-slate-800">
             <button 
               onClick={() => setFilterStatus('all')}
               className={`flex-1 sm:flex-none px-5 py-1.5 font-bold rounded-lg text-sm transition-all ${filterStatus === 'all' ? 'bg-white dark:bg-slate-800 text-[#117676] shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
             >
               الكل
             </button>
             <button 
               onClick={() => setFilterStatus('pending')}
               className={`flex-1 sm:flex-none px-5 py-1.5 font-bold rounded-lg text-sm transition-all ${filterStatus === 'pending' ? 'bg-white dark:bg-slate-800 text-[#117676] shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
             >
               في الانتظار
             </button>
             <button 
               onClick={() => setFilterStatus('completed')}
               className={`flex-1 sm:flex-none px-5 py-1.5 font-bold rounded-lg text-sm transition-all ${filterStatus === 'completed' ? 'bg-white dark:bg-slate-800 text-[#117676] shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
             >
               المكتملة
             </button>
          </div>
        </div>

        {loading ? (
          <div className="py-12 flex flex-col items-center justify-center gap-3 text-slate-400">
            <RefreshCw className="w-8 h-8 animate-spin text-[#117676]" />
            <span className="text-sm font-bold">جاري الاتصال بـ Firestore...</span>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-right border-collapse min-w-[800px]">
              <thead>
                <tr className="bg-slate-50/50 dark:bg-slate-950/20 text-slate-400 dark:text-slate-500 text-xs uppercase tracking-wider font-bold">
                  <th className="px-6 py-4 font-bold">المريض</th>
                  <th className="px-6 py-4 font-bold">التاريخ والوقت</th>
                  <th className="px-6 py-4 font-bold">القسم/التخصص</th>
                  <th className="px-6 py-4 font-bold">الحالة</th>
                  <th className="px-6 py-4 font-bold text-center">الإجراءات</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50 dark:divide-slate-800">
                {displayList.map((apt: any) => {
                  const isPending = apt.status === 'pending' || apt.status === 'في الانتظار';
                  const isCancelled = apt.status === 'cancelled' || apt.status === 'ملغى';
                  return (
                    <tr key={apt.id} className="hover:bg-slate-50/20 dark:hover:bg-slate-950/20 transition-colors group">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-[#117676] font-bold text-sm">
                            {apt.patientName ? apt.patientName.charAt(0) : 'م'}
                          </div>
                          <div>
                            <p className="font-bold text-sm text-slate-800 dark:text-slate-200">{apt.patientName || 'مريض مسجل'}</p>
                            <p className="text-[10px] text-slate-400 font-medium">{apt.phone || 'بدون هاتف'}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm font-semibold text-slate-600 dark:text-slate-400">
                        {apt.date} {apt.time ? `• ${apt.time}` : ''}
                      </td>
                      <td className="px-6 py-4">
                        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#117676] dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/30 px-3 py-1.5 rounded-lg">
                          <Stethoscope className="w-3.5 h-3.5" /> {apt.specialty || 'استشارة'}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        {isPending ? (
                          <span className="flex items-center gap-1.5 text-xs font-black text-amber-600 bg-amber-50 dark:bg-amber-950/20 border border-amber-100/50 dark:border-amber-900/30 px-3 py-1.5 rounded-lg w-fit">
                            <Clock className="w-3.5 h-3.5" /> في الانتظار
                          </span>
                        ) : isCancelled ? (
                          <span className="flex items-center gap-1.5 text-xs font-black text-red-600 bg-red-50 dark:bg-red-950/20 border border-red-100/50 dark:border-red-900/30 px-3 py-1.5 rounded-lg w-fit">
                            <XCircle className="w-3.5 h-3.5" /> ملغى
                          </span>
                        ) : (
                          <span className="flex items-center gap-1.5 text-xs font-black text-emerald-600 bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-100/50 dark:border-emerald-900/30 px-3 py-1.5 rounded-lg w-fit">
                            <CheckCircle className="w-3.5 h-3.5" /> مؤكد
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-center">
                        <div className="flex justify-center flex-row gap-2">
                          <button 
                            onClick={() => handleUpdateStatus(apt.id, 'completed')}
                            className="p-1 px-3 text-xs text-emerald-600 bg-emerald-50 dark:bg-emerald-950/20 hover:bg-emerald-100 rounded-lg font-bold"
                            title="تأكيد الموعد"
                          >
                            تأكيد
                          </button>
                          <button 
                            onClick={() => handleUpdateStatus(apt.id, 'cancelled')}
                            className="p-1 px-3 text-xs text-red-600 bg-red-50 dark:bg-red-950/20 hover:bg-red-100 rounded-lg font-bold"
                            title="إلغاء الموعد"
                          >
                            إلغاء
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
