'use client';

import { useState } from 'react';
import {
  Search,
  Plus,
  Edit,
  Trash2,
  MoreVertical,
  CheckCircle,
  XCircle,
  MessageCircle,
  Eye,
  Filter,
  Save,
  X
} from 'lucide-react';

// --- Type Definition ---
interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: string;
  status: 'published' | 'draft';
  views: number;
  lastUpdated: string;
}

// --- Mock Data ---
const mockFAQs: FAQ[] = [
  {
    id: '1',
    question: 'ขั้นตอนการลงทะเบียนเรียนต้องทำอย่างไร?',
    answer: 'นักศึกษาสามารถลงทะเบียนเรียนได้ผ่านระบบ Online โดยเข้าสู่เว็บไซต์ reg.university.ac.th จากนั้นเลือกเมนู "ลงทะเบียนเรียน" และเลือกวิชาที่ต้องการตามแผนการเรียน',
    category: 'การลงทะเบียน',
    status: 'published',
    views: 1250,
    lastUpdated: '2024-01-15',
  },
  {
    id: '2',
    question: 'ลืมรหัสผ่านเข้าระบบห้องสมุด ต้องติดต่อที่ไหน?',
    answer: 'สามารถรีเซ็ตรหัสผ่านได้ที่หน้าเว็บไซต์ห้องสมุด หรือติดต่อเจ้าหน้าที่เคาน์เตอร์บริการชั้น 1 อาคารวิทยบริการ พร้อมบัตรนักศึกษา',
    category: 'บริการห้องสมุด',
    status: 'published',
    views: 850,
    lastUpdated: '2024-02-10',
  },
  {
    id: '3',
    question: 'ทุนการศึกษาสำหรับปีการศึกษา 2567 มีอะไรบ้าง?',
    answer: 'ทางมหาวิทยาลัยมีทุนการศึกษาหลากหลายประเภท ทั้งทุนเรียนดี ทุนขาดแคลนทุนทรัพย์ และทุนกิจกรรม รายละเอียดเพิ่มเติมสามารถดูได้ที่กองพัฒนานักศึกษา',
    category: 'ทุนการศึกษา',
    status: 'draft',
    views: 120,
    lastUpdated: '2024-03-01',
  },
];

const CATEGORIES = ['ทั้งหมด', 'การลงทะเบียน', 'บริการห้องสมุด', 'ทุนการศึกษา', 'ทั่วไป'];

export default function FAQPage() {
  const [faqs, setFaqs] = useState<FAQ[]>(mockFAQs);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('ทั้งหมด');
  
  // Modal States
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [currentFaq, setCurrentFaq] = useState<Partial<FAQ>>({}); // For Add/Edit
  const [deleteId, setDeleteId] = useState<string | null>(null);

  // Filter Logic
  const filteredFaqs = faqs.filter(faq => {
    const matchesSearch = faq.question.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'ทั้งหมด' || faq.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Handlers
  const handleSave = () => {
    if (!currentFaq.question || !currentFaq.answer) return;

    if (currentFaq.id) {
      // Edit Mode
      setFaqs(prev => prev.map(f => f.id === currentFaq.id ? { ...f, ...currentFaq } as FAQ : f));
    } else {
      // Add Mode
      const newFaq: FAQ = {
        id: Date.now().toString(),
        question: currentFaq.question,
        answer: currentFaq.answer,
        category: currentFaq.category || 'ทั่วไป',
        status: currentFaq.status || 'published',
        views: 0,
        lastUpdated: new Date().toISOString().split('T')[0],
      };
      setFaqs(prev => [newFaq, ...prev]);
    }
    setIsModalOpen(false);
    setCurrentFaq({});
  };

  const openEditModal = (faq: FAQ) => {
    setCurrentFaq(faq);
    setIsModalOpen(true);
  };

  const openAddModal = () => {
    setCurrentFaq({ category: 'ทั่วไป', status: 'published' });
    setIsModalOpen(true);
  };

  const confirmDelete = () => {
    if (deleteId) {
      setFaqs(prev => prev.filter(f => f.id !== deleteId));
      setIsDeleteModalOpen(false);
      setDeleteId(null);
    }
  };

  const toggleStatus = (id: string) => {
    setFaqs(prev => prev.map(f => {
      if (f.id === id) {
        return { ...f, status: f.status === 'published' ? 'draft' : 'published' };
      }
      return f;
    }));
  };

  return (
    <div className="min-h-screen bg-slate-50/50 py-8 font-sans text-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-6">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900">จัดการ FAQ</h1>
            <p className="text-slate-500 mt-1">สร้างและแก้ไขคำถามที่พบบ่อยสำหรับ Knowledge Base</p>
          </div>
          <button
            onClick={openAddModal}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-blue-600 text-white font-medium rounded-xl hover:bg-blue-700 transition-all shadow-sm active:scale-95"
          >
            <Plus className="w-5 h-5" />
            เพิ่มคำถามใหม่
          </button>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600">
              <MessageCircle className="w-6 h-6" />
            </div>
            <div>
              <p className="text-2xl font-bold">{faqs.length}</p>
              <p className="text-sm text-slate-500">คำถามทั้งหมด</p>
            </div>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
             <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center text-green-600">
              <CheckCircle className="w-6 h-6" />
            </div>
            <div>
              <p className="text-2xl font-bold">{faqs.filter(f => f.status === 'published').length}</p>
              <p className="text-sm text-slate-500">เผยแพร่แล้ว</p>
            </div>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
             <div className="w-12 h-12 bg-purple-50 rounded-xl flex items-center justify-center text-purple-600">
              <Eye className="w-6 h-6" />
            </div>
            <div>
              <p className="text-2xl font-bold">{faqs.reduce((acc, curr) => acc + curr.views, 0).toLocaleString()}</p>
              <p className="text-sm text-slate-500">ยอดการเข้าชมรวม</p>
            </div>
          </div>
        </div>

        {/* Filters & Content */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          {/* Toolbar */}
          <div className="p-4 border-b border-slate-100 flex flex-col sm:flex-row gap-4 justify-between bg-slate-50/50">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="ค้นหาคำถาม หรือ คำตอบ..."
                className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
              />
            </div>
            <div className="flex items-center gap-2">
              <Filter className="w-5 h-5 text-slate-400" />
              <select 
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="bg-white border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 cursor-pointer"
              >
                {CATEGORIES.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
          </div>

          {/* List */}
          <div className="divide-y divide-slate-100">
            {filteredFaqs.length > 0 ? (
              filteredFaqs.map((faq) => (
                <div key={faq.id} className="p-5 hover:bg-slate-50 transition-colors group">
                  <div className="flex items-start gap-4">
                    {/* Icon/Status Indicator */}
                    <div className="mt-1">
                       {faq.status === 'published' ? (
                         <div className="w-2 h-2 rounded-full bg-green-500 ring-4 ring-green-100"></div>
                       ) : (
                         <div className="w-2 h-2 rounded-full bg-slate-300 ring-4 ring-slate-100"></div>
                       )}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between mb-1">
                        <h3 className="text-base font-semibold text-slate-900 group-hover:text-blue-700 transition-colors">
                          {faq.question}
                        </h3>
                        {/* Actions */}
                        <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button 
                            onClick={() => openEditModal(faq)}
                            className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button 
                            onClick={() => { setDeleteId(faq.id); setIsDeleteModalOpen(true); }}
                            className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                      
                      <p className="text-slate-600 text-sm line-clamp-2 mb-3">{faq.answer}</p>
                      
                      <div className="flex items-center gap-4 text-xs text-slate-500">
                        <span className="bg-slate-100 px-2 py-1 rounded-md text-slate-600 font-medium">
                          {faq.category}
                        </span>
                        <span className="flex items-center gap-1">
                          <Eye className="w-3.5 h-3.5" /> {faq.views}
                        </span>
                        <span>
                          แก้ไขล่าสุด: {new Date(faq.lastUpdated).toLocaleDateString('th-TH')}
                        </span>
                        <button 
                          onClick={() => toggleStatus(faq.id)}
                          className={`ml-auto font-medium ${faq.status === 'published' ? 'text-green-600 hover:text-green-700' : 'text-slate-500 hover:text-slate-700'}`}
                        >
                          {faq.status === 'published' ? 'เผยแพร่แล้ว' : 'ฉบับร่าง'}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="p-12 text-center text-slate-500">
                <Search className="w-12 h-12 mx-auto mb-3 opacity-20" />
                <p>ไม่พบข้อมูลที่ค้นหา</p>
              </div>
            )}
          </div>
        </div>

        {/* --- ADD/EDIT MODAL --- */}
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="bg-white rounded-2xl shadow-xl w-full max-w-2xl overflow-hidden animate-in zoom-in-95 duration-200">
              <div className="flex items-center justify-between p-5 border-b border-slate-100">
                <h3 className="font-bold text-lg text-slate-900">
                  {currentFaq.id ? 'แก้ไขคำถาม' : 'เพิ่มคำถามใหม่'}
                </h3>
                <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600 p-1">
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <div className="p-6 space-y-5">
                {/* Question */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">คำถาม <span className="text-red-500">*</span></label>
                  <input
                    type="text"
                    value={currentFaq.question || ''}
                    onChange={e => setCurrentFaq({...currentFaq, question: e.target.value})}
                    placeholder="เช่น เปิดรับสมัครนักศึกษาเมื่อไหร่?"
                    className="w-full px-3 py-2.5 bg-white border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                  />
                </div>

                {/* Answer */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">คำตอบ <span className="text-red-500">*</span></label>
                  <textarea
                    rows={5}
                    value={currentFaq.answer || ''}
                    onChange={e => setCurrentFaq({...currentFaq, answer: e.target.value})}
                    placeholder="ใส่รายละเอียดคำตอบ..."
                    className="w-full px-3 py-2.5 bg-white border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 resize-none"
                  />
                </div>

                {/* Meta Options */}
                <div className="grid grid-cols-1  gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5 w-full">หมวดหมู่</label>
                    <select
                      value={currentFaq.category || 'ทั่วไป'}
                      onChange={e => setCurrentFaq({...currentFaq, category: e.target.value})}
                      className="w-full px-3 py-2.5 bg-white border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                    >
                      {CATEGORIES.filter(c => c !== 'ทั้งหมด').map(c => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>
                  {/* <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">สถานะ</label>
                    <div className="flex items-center gap-4 mt-2">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="status"
                          checked={currentFaq.status === 'published'}
                          onChange={() => setCurrentFaq({...currentFaq, status: 'published'})}
                          className="w-4 h-4 text-blue-600 focus:ring-blue-500"
                        />
                        <span className="text-sm text-slate-700">เผยแพร่</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="status"
                          checked={currentFaq.status === 'draft'}
                          onChange={() => setCurrentFaq({...currentFaq, status: 'draft'})}
                          className="w-4 h-4 text-slate-500 focus:ring-slate-500"
                        />
                        <span className="text-sm text-slate-700">ฉบับร่าง</span>
                      </label>
                    </div>
                  </div> */}
                </div>
              </div>

              <div className="p-5 bg-slate-50 border-t border-slate-100 flex justify-end gap-3">
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="px-5 py-2.5 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-xl hover:bg-slate-50 transition-colors"
                >
                  ยกเลิก
                </button>
                <button
                  onClick={handleSave}
                  className="px-5 py-2.5 text-sm font-medium text-white bg-blue-600 rounded-xl hover:bg-blue-700 shadow-sm transition-colors flex items-center gap-2"
                >
                  <Save className="w-4 h-4" />
                  บันทึกข้อมูล
                </button>
              </div>
            </div>
          </div>
        )}

        {/* --- DELETE MODAL --- */}
        {isDeleteModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="bg-white rounded-2xl shadow-xl w-full max-w-sm overflow-hidden animate-in zoom-in-95 duration-200 p-6 text-center">
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Trash2 className="w-6 h-6 text-red-600" />
              </div>
              <h3 className="font-bold text-lg text-slate-900 mb-2">ยืนยันการลบ?</h3>
              <p className="text-slate-500 text-sm mb-6">
                คุณต้องการลบ FAQ นี้ใช่หรือไม่ <br/> การกระทำนี้ไม่สามารถย้อนกลับได้
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => setIsDeleteModalOpen(false)}
                  className="flex-1 px-4 py-2.5 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-xl hover:bg-slate-50 transition-colors"
                >
                  ยกเลิก
                </button>
                <button
                  onClick={confirmDelete}
                  className="flex-1 px-4 py-2.5 text-sm font-medium text-white bg-red-600 rounded-xl hover:bg-red-700 transition-colors shadow-sm"
                >
                  ลบข้อมูล
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}