import React, { useState, useEffect } from 'react';
import { 
  Database, Table, Search, Trash2, Globe, RefreshCcw, X, PlusCircle, 
  FileJson, CheckCircle, AlertCircle, Eye, EyeOff, Sparkles, Filter
} from 'lucide-react';
import { db } from '../lib/firebase';
import { 
  collection, getDocs, deleteDoc, doc, addDoc, onSnapshot, query, limit 
} from 'firebase/firestore';

interface DatabaseExplorerProps {
  isOpen: boolean;
  onClose: () => void;
  lang: 'ar' | 'en' | 'fr';
}

export default function DatabaseExplorer({ isOpen, onClose, lang }: DatabaseExplorerProps) {
  const [activeCollection, setActiveCollection] = useState<'appointments' | 'users'>('appointments');
  const [searchTerm, setSearchTerm] = useState('');
  const [documents, setDocuments] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedDoc, setSelectedDoc] = useState<any | null>(null);
  const [jsonView, setJsonView] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{ text: string; type: 'success' | 'error' } | null>(null);

  // Auto-clear status flags
  useEffect(() => {
    if (statusMessage) {
      const timer = setTimeout(() => setStatusMessage(null), 4000);
      return () => clearTimeout(timer);
    }
  }, [statusMessage]);

  // Read collection in real-time
  useEffect(() => {
    if (!isOpen) return;
    
    setLoading(true);
    setStatusMessage(null);
    setSelectedDoc(null);
    
    try {
      const colRef = collection(db, activeCollection);
      const q = query(colRef, limit(100));
      
      const unsubscribe = onSnapshot(q, (snapshot) => {
        const docsList = snapshot.docs.map(docSnap => ({
          id: docSnap.id,
          ...docSnap.data()
        }));
        setDocuments(docsList);
        setLoading(false);
      }, (err) => {
        console.error("Firestore listen error: ", err);
        setStatusMessage({
          text: lang === 'ar' ? 'فشل جلب البيانات بسبب الصلاحيات أو الاتصال.' : 'Failed to fetch data due to authorization or offline status.',
          type: 'error'
        });
        setLoading(false);
      });
      
      return () => unsubscribe();
    } catch (e: any) {
      console.error(e);
      setLoading(false);
    }
  }, [activeCollection, isOpen, lang]);

  if (!isOpen) return null;

  const handleDelete = async (docId: string) => {
    if (!confirm(lang === 'ar' ? 'هل أنت متأكد من حذف هذا السجل نهائياً من قاعدة البيانات؟' : 'Are you sure you want to permanently delete this document?')) {
      return;
    }
    try {
      await deleteDoc(doc(db, activeCollection, docId));
      setStatusMessage({
        text: lang === 'ar' ? 'تم حذف المستند بنجاح من Firestore!' : 'Document deleted successfully from Firestore!',
        type: 'success'
      });
      if (selectedDoc?.id === docId) {
        setSelectedDoc(null);
      }
    } catch (err: any) {
      setStatusMessage({
        text: lang === 'ar' ? `فشل الحذف: ${err.message}` : `Deletion failed: ${err.message}`,
        type: 'error'
      });
    }
  };

  const handleCreateMockDoc = async () => {
    try {
      if (activeCollection === 'appointments') {
        const mockApt = {
          patientId: 'mock_patient_' + Math.floor(Math.random() * 1000),
          patientName: lang === 'ar' ? 'محمد بن بوزينة (تجريبي)' : 'Mohamed Ben Bouzina (Demo)',
          doctorId: 'doctor_mohamed_bouzid',
          doctorName: lang === 'ar' ? 'د. محمد بوزيد' : 'Dr. Mohamed Bouzid',
          specialty: lang === 'ar' ? 'أخصائي أمراض القلب' : 'Cardiologist',
          date: new Date(Date.now() + 86400000 * Math.floor(Math.random() * 5)).toISOString().split('T')[0],
          time: '14:00 - 15:00',
          phone: '0661' + Math.floor(100000 + Math.random() * 900000),
          status: 'pending',
          type: Math.random() > 0.5 ? 'clinic' : 'consultation',
          notes: lang === 'ar' ? 'فحص دوري تجريبي' : 'Scheduled demo follow-up notes'
        };
        await addDoc(collection(db, 'appointments'), mockApt);
      } else {
        const mockUser = {
          role: Math.random() > 0.3 ? 'patient' : 'doctor',
          name: lang === 'ar' ? 'الدكتورة أمل بوشعير' : 'Dr. Amel Bouchair',
          email: 'amel.' + Math.floor(Math.random() * 100) + '@example.com',
          specialty: lang === 'ar' ? 'أعصاب أطفال' : 'Pediatric Neurology',
          createdAt: new Date().toISOString()
        };
        await addDoc(collection(db, 'users'), mockUser);
      }
      setStatusMessage({
        text: lang === 'ar' ? 'تمت إضافة مستند عشوائي لتجربة قاعدة البيانات! ✨' : 'Inserted a random demo document for live sync testing! ✨',
        type: 'success'
      });
    } catch (err: any) {
      setStatusMessage({
        text: lang === 'ar' ? `فشل الإضافة: ${err.message}` : `Failed to add: ${err.message}`,
        type: 'error'
      });
    }
  };

  const filteredDocs = documents.filter(d => {
    const rawString = JSON.stringify(d).toLowerCase();
    return rawString.includes(searchTerm.toLowerCase());
  });

  return (
    <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 text-right" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      <div className="bg-white dark:bg-slate-900 w-full max-w-6xl h-[85vh] rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl flex flex-col overflow-hidden animate-in zoom-in-95 duration-200">
        
        {/* Header Header */}
        <div className="p-6 bg-slate-50 dark:bg-slate-950/40 border-b border-slate-100 dark:border-slate-800/80 flex justify-between items-center shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-emerald-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-emerald-700/20">
              <Database className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <h3 className="text-xl font-black text-slate-800 dark:text-white flex items-center gap-2">
                {lang === 'ar' ? 'مستكشف قاعدة بيانات Firestore 🗄️' : 'Firestore Realtime Database Explorer 🗄️'}
                <span className="text-xs bg-emerald-100 dark:bg-emerald-900/30 text-emerald-800 dark:text-emerald-300 font-bold px-2 py-0.5 rounded-full">
                  {lang === 'ar' ? 'مباشر' : 'Live Sync'}
                </span>
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                {lang === 'ar' ? 'تصفح وإدارة مجموعات البيانات الحقيقية من متصفحك مباشرة' : 'Direct web-based visual management console for your database'}
              </p>
            </div>
          </div>
          
          <button 
            onClick={onClose}
            className="p-3 text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 rounded-2xl transition-all"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content Body Layout */}
        <div className="flex-1 flex flex-col md:flex-row divide-y md:divide-y-0 md:divide-x md:divide-x-reverse divide-slate-100 dark:divide-slate-800 overflow-hidden">
          
          {/* Main List Section */}
          <div className="flex-1 flex flex-col overflow-hidden p-6 gap-4">
            
            {/* Control bar */}
            <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-3">
              <div className="flex bg-slate-100 dark:bg-slate-950 p-1 rounded-2xl gap-1 border border-slate-200/50 dark:border-slate-800">
                <button 
                  onClick={() => setActiveCollection('appointments')}
                  className={`px-5 py-2 font-black rounded-xl text-xs transition-all flex items-center gap-2 ${activeCollection === 'appointments' ? 'bg-[#117676] text-white shadow-md' : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'}`}
                >
                  <Table className="w-3.5 h-3.5" />
                  {lang === 'ar' ? 'جدول المواعيد (appointments)' : 'Appointments Table'}
                </button>
                <button 
                  onClick={() => setActiveCollection('users')}
                  className={`px-5 py-2 font-black rounded-xl text-xs transition-all flex items-center gap-2 ${activeCollection === 'users' ? 'bg-[#117676] text-white shadow-md' : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'}`}
                >
                  <Table className="w-3.5 h-3.5" />
                  {lang === 'ar' ? 'المستخدمين (users)' : 'Users Table'}
                </button>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleCreateMockDoc}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black px-4 py-2.5 rounded-xl flex items-center gap-1.5 transition-all shadow-md active:scale-95"
                >
                  <PlusCircle className="w-4 h-4" />
                  {lang === 'ar' ? 'إضافة سجل تجريبي' : 'Add Test Entry'}
                </button>
              </div>
            </div>

            {/* Status Feedback Messages */}
            {statusMessage && (
              <div className={`p-4 rounded-2xl border flex items-center gap-3 text-sm font-semibold transition-all ${
                statusMessage.type === 'success' 
                  ? 'bg-emerald-50 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-800/30 text-emerald-600 dark:text-emerald-400' 
                  : 'bg-red-50 dark:bg-red-950/20 border-red-200 dark:border-red-800/30 text-red-600 dark:text-red-400'
              }`}>
                {statusMessage.type === 'success' ? <CheckCircle className="w-5 h-5 shrink-0" /> : <AlertCircle className="w-5 h-5 shrink-0" />}
                <span>{statusMessage.text}</span>
              </div>
            )}

            {/* Live Search */}
            <div className="relative">
              <Search className={`absolute ${lang === 'ar' ? 'right-4' : 'left-4'} top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5`} />
              <input 
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder={lang === 'ar' ? 'البحث السريع في مستندات هذه المجموعة...' : 'Live instant filter in these documents...'}
                className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl py-3 pr-12 pl-4 text-sm focus:outline-none focus:ring-2 focus:ring-[#117676]/20 focus:border-[#117676] text-slate-800 dark:text-white"
              />
            </div>

            {/* Document list view container */}
            <div className="flex-1 overflow-y-auto border border-slate-100 dark:border-slate-800/80 rounded-2xl">
              {loading ? (
                <div className="h-full flex flex-col items-center justify-center gap-3 text-slate-400 py-12">
                  <RefreshCcw className="w-8 h-8 animate-spin text-[#117676]" />
                  <p className="text-sm font-bold">{lang === 'ar' ? 'جاري الاتصال بـ Firestore والتحقق...' : 'Connecting to Firestore...'}</p>
                </div>
              ) : filteredDocs.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center gap-3 text-slate-400 py-16 text-center px-4">
                  <span className="text-4xl text-slate-300 dark:text-slate-700">📭</span>
                  <div>
                    <p className="text-base font-black text-slate-700 dark:text-slate-300">
                      {lang === 'ar' ? 'لا توجد مستندات بعد!' : 'No collections / entries found!'}
                    </p>
                    <p className="text-xs text-slate-400 max-w-sm mx-auto mt-1">
                      {lang === 'ar' 
                        ? 'مجموعة البيانات هذه فارغة أو أنك لم تقم بحجز مواعيد بعد. انقر على "إضافة سجل تجريبي" لإدراج عنصر فوراً.'
                        : 'This path is completely vacant in your DB instance. Try clicking "Add Test Entry" to mock up some data!'}
                    </p>
                  </div>
                </div>
              ) : (
                <table className="w-full text-[13px] text-right border-collapse select-none">
                  <thead>
                    <tr className="bg-slate-50/50 dark:bg-slate-950/40 text-slate-400 dark:text-slate-500 font-bold border-b border-slate-100 dark:border-slate-800">
                      <th className="px-4 py-3 font-semibold text-center w-12">#</th>
                      <th className="px-4 py-3 font-semibold">Document ID</th>
                      <th className="px-4 py-3 font-semibold">
                        {activeCollection === 'appointments' ? (lang === 'ar' ? 'المريض' : 'Patient') : (lang === 'ar' ? 'الاسم' : 'Name')}
                      </th>
                      <th className="px-4 py-3 font-semibold">
                        {activeCollection === 'appointments' ? (lang === 'ar' ? 'التخصص الطبي' : 'Specialty') : (lang === 'ar' ? 'الدور' : 'Role')}
                      </th>
                      <th className="px-4 py-3 font-semibold">
                        {activeCollection === 'appointments' ? (lang === 'ar' ? 'الحالة' : 'Status') : (lang === 'ar' ? 'البريد الإلكتروني' : 'Email')}
                      </th>
                      <th className="px-4 py-3 font-semibold text-center w-28">{lang === 'ar' ? 'خيارات' : 'Options'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {filteredDocs.map((docItem, index) => (
                      <tr 
                        key={docItem.id} 
                        onClick={() => setSelectedDoc(docItem)}
                        className={`group hover:bg-slate-50/50 dark:hover:bg-slate-950/30 transition-all cursor-pointer ${selectedDoc?.id === docItem.id ? 'bg-emerald-500/10 dark:bg-emerald-500/5' : ''}`}
                      >
                        <td className="px-4 py-3.5 text-center font-bold text-slate-400">{index + 1}</td>
                        <td className="px-4 py-3.5 font-mono text-xs text-slate-500 truncate max-w-[120px]" title={docItem.id}>
                          {docItem.id}
                        </td>
                        <td className="px-4 py-3.5 font-black text-slate-700 dark:text-slate-300">
                          {docItem.patientName || docItem.name || 'Anonymous'}
                        </td>
                        <td className="px-4 py-3.5">
                          <span className="bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 px-2 py-0.5 rounded-lg text-xs font-semibold">
                            {docItem.specialty || docItem.role || 'Unspecified'}
                          </span>
                        </td>
                        <td className="px-4 py-3.5">
                          {activeCollection === 'appointments' ? (
                            <span className={`px-2.5 py-1 rounded-full text-[10px] font-black ${
                              docItem.status === 'pending' 
                                ? 'bg-amber-100 dark:bg-amber-950/30 text-amber-700 dark:text-amber-400' 
                                : docItem.status === 'cancelled'
                                ? 'bg-red-100 dark:bg-red-950/30 text-red-700 dark:text-red-400'
                                : 'bg-emerald-100 dark:bg-emerald-950/30 text-emerald-750 dark:text-emerald-400'
                            }`}>
                              {docItem.status || 'pending'}
                            </span>
                          ) : (
                            <span className="font-mono text-slate-500 text-xs">{docItem.email || 'N/A'}</span>
                          )}
                        </td>
                        <td className="px-4 py-3.5 text-center" onClick={(e) => e.stopPropagation()}>
                          <div className="flex gap-2 justify-center items-center">
                            <button 
                              onClick={() => setSelectedDoc(docItem)}
                              className="p-1 px-2 text-blue-600 bg-blue-50 dark:bg-blue-950/20 hover:bg-blue-100 rounded-lg text-xs font-bold"
                            >
                              {lang === 'ar' ? 'تفاصيل' : 'Details'}
                            </button>
                            <button 
                              onClick={() => handleDelete(docItem.id)}
                              className="p-1.5 text-red-500 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-950/30 rounded-lg transition-colors"
                              title={lang === 'ar' ? 'حذف من Firestore' : 'Delete Document'}
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>

          {/* Document Detail Inspector Pane */}
          <div className="w-full md:w-80 p-6 bg-slate-50/50 dark:bg-slate-950/20 flex flex-col overflow-hidden shrink-0">
            <div className="flex items-center justify-between border-b border-slate-200/60 dark:border-slate-800 pb-3 mb-4">
              <span className="font-black text-sm text-slate-850 dark:text-slate-250 flex items-center gap-1.5">
                <FileJson className="w-4 h-4 text-emerald-600" />
                {lang === 'ar' ? 'مفتش المستندات' : 'Document Inspector'}
              </span>
              
              {selectedDoc && (
                <button
                  onClick={() => setJsonView(!jsonView)}
                  className="text-xs bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 hover:text-slate-900 @p-1.5 px-3 py-1 text-slate-600 dark:text-slate-400 rounded-lg font-bold flex items-center gap-1"
                >
                  {jsonView ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  {jsonView ? 'مبسط' : 'JSON Raw'}
                </button>
              )}
            </div>

            <div className="flex-1 overflow-y-auto">
              {!selectedDoc ? (
                <div className="h-full flex flex-col items-center justify-center text-center text-slate-400 gap-3 py-12 px-4">
                  <Sparkles className="w-8 h-8 text-slate-350 dark:text-slate-700 animate-spin" style={{ animationDuration: '3s' }} />
                  <div>
                    <p className="text-xs font-black text-slate-600 dark:text-slate-400">
                      {lang === 'ar' ? 'حدد مستنداً لعرض بياناته' : 'Select a document to inspect details'}
                    </p>
                    <p className="text-[10px] text-slate-400 mt-1 max-w-[200px] mx-auto">
                      {lang === 'ar' 
                        ? 'انقر على أي صف في الجدول الأيمن وسيتم تفعيله هنا لمراجعة الحقول المفصلة.'
                        : 'Choose any document from the list to preview field values or get Raw JSON.'}
                    </p>
                  </div>
                </div>
              ) : jsonView ? (
                <div className="p-3 bg-slate-950 text-emerald-400 font-mono text-xs rounded-xl line-clamp-none overflow-x-auto text-left whitespace-pre ltr" dir="ltr">
                  {JSON.stringify(selectedDoc, null, 2)}
                </div>
              ) : (
                <div className="space-y-4">
                  {/* Detailed inspector item-by-item */}
                  <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-4 rounded-2xl shadow-sm">
                    <span className="text-[10px] text-slate-400 font-bold block uppercase tracking-wider">Document ID</span>
                    <span className="text-xs font-mono select-all select-text break-all text-slate-800 dark:text-slate-300 font-semibold">{selectedDoc.id}</span>
                  </div>

                  {Object.entries(selectedDoc).map(([key, val]) => {
                    if (key === 'id') return null;
                    return (
                      <div key={key} className="bg-white dark:bg-slate-900 border border-slate-150/40 dark:border-slate-800/60 p-4 rounded-xl flex flex-col gap-1">
                        <span className="text-[11px] text-[#117676] dark:text-emerald-400 font-bold block">{key}</span>
                        {typeof val === 'object' ? (
                          <span className="text-xs font-mono text-slate-600 dark:text-slate-400 truncate tracking-tight">{JSON.stringify(val)}</span>
                        ) : (
                          <span className="text-xs font-semibold text-slate-800 dark:text-slate-300 break-words">{String(val)}</span>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {selectedDoc && (
              <div className="pt-4 shrink-0 border-t border-slate-200/50 dark:border-slate-850 mt-4">
                <button 
                  onClick={() => handleDelete(selectedDoc.id)}
                  className="w-full py-3 bg-red-650 hover:bg-red-700 text-white rounded-xl text-xs font-black flex items-center justify-center gap-2 shadow-sm transition-all shadow-red-900/10"
                >
                  <Trash2 className="w-4 h-4" />
                  {lang === 'ar' ? 'حذف هذا المستند' : 'Delete This document'}
                </button>
              </div>
            )}
          </div>

        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-50 dark:bg-slate-950/50 border-t border-slate-100 dark:border-slate-800/80 text-center text-xs text-slate-400 font-medium flex justify-between items-center sm:px-6 shrink-0">
          <span>{lang === 'ar' ? 'مستكشف قاعدة بيانات "أتها في صحتك"' : '"Athla f\'Shatak" Database Tool'}</span>
          <span>Google AI Studio Platform Sandbox Environment</span>
        </div>

      </div>
    </div>
  );
}
