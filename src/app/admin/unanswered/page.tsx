'use client';

import { useState } from 'react';
import {
  AlertCircle,
  Search,
  Filter,
  Plus,
  FileText,
  Upload,
  CheckCircle,
  Clock,
  MessageSquare,
  TrendingUp,
  ArrowRight,
  HelpCircle,
  MoreHorizontal,
  Lightbulb
} from 'lucide-react';
import { mockUnansweredQuestions } from '@/lib/mockData';

interface UnansweredQuestion {
  id: string;
  query: string;
  count: number;
  lastAsked: string;
  suggestedAction?: string;
}

export default function UnansweredPage() {
  const [questions, setQuestions] = useState<UnansweredQuestion[]>(mockUnansweredQuestions);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedQuestion, setSelectedQuestion] = useState<string | null>(null);

  const filteredQuestions = questions.filter(q =>
    q.query.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const totalCount = questions.reduce((sum, q) => sum + q.count, 0);

  const handleMarkResolved = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm('ยืนยันว่าปัญหานี้ได้รับการแก้ไขแล้ว?')) {
      setQuestions(prev => prev.filter(q => q.id !== id));
      if (selectedQuestion === id) setSelectedQuestion(null);
    }
  };

  return (
    <div className="min-h-screen bg-surface-50/50 py-8 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Header Section */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-surface-200 pb-6">
          <div className="space-y-1">
            <h1 className="text-3xl font-bold tracking-tight text-surface-900">ช่องว่างความรู้ (Knowledge Gaps)</h1>
            <p className="text-surface-500">คำถามที่ AI ยังตอบไม่ได้ จัดการเพิ่มข้อมูลเพื่อให้ระบบฉลาดขึ้น</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 px-4 py-2 bg-white border border-surface-200 text-surface-700 font-medium rounded-xl hover:bg-surface-50 transition-colors shadow-sm">
              <FileText className="w-4 h-4" />
              ดูรายงาน
            </button>
            <a
              href="/admin/documents"
              className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white font-medium rounded-xl hover:bg-primary-700 transition-colors shadow-sm shadow-primary-500/20"
            >
              <Upload className="w-4 h-4" />
              อัปโหลดเอกสาร
            </a>
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="bg-white border border-surface-200 rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 bg-red-50 rounded-xl flex items-center justify-center">
                <AlertCircle className="w-6 h-6 text-red-500" />
              </div>
              <span className="text-xs font-medium text-red-600 bg-red-50 px-2 py-1 rounded-full">+5 วันนี้</span>
            </div>
            <div>
              <p className="text-3xl font-bold text-surface-900">{questions.length}</p>
              <p className="text-sm text-surface-500">คำถามที่ต้องตรวจสอบ</p>
            </div>
          </div>

          <div className="bg-white border border-surface-200 rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 bg-orange-50 rounded-xl flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-orange-500" />
              </div>
              <span className="text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded-full">-12% จากสัปดาห์ก่อน</span>
            </div>
            <div>
              <p className="text-3xl font-bold text-surface-900">{totalCount}</p>
              <p className="text-sm text-surface-500">จำนวนครั้งที่ถามซ้ำ</p>
            </div>
          </div>

          <div className="bg-white border border-surface-200 rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center">
                <Clock className="w-6 h-6 text-blue-500" />
              </div>
            </div>
            <div>
              <p className="text-3xl font-bold text-surface-900">1.2 วัน</p>
              <p className="text-sm text-surface-500">เวลาเฉลี่ยในการแก้ไข</p>
            </div>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="bg-white rounded-2xl border border-surface-200 shadow-sm overflow-hidden">
          {/* Toolbar */}
          <div className="p-4 border-b border-surface-100 flex flex-col sm:flex-row gap-4 justify-between bg-surface-50/50">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-surface-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="ค้นหาคำถาม..."
                className="w-full pl-10 pr-4 py-2.5 bg-white border border-surface-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-400 transition-all"
              />
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 text-sm text-surface-500">
                <Filter className="w-4 h-4" />
                <span className="hidden sm:inline">เรียงตาม:</span>
                <select className="bg-white border border-surface-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/20 cursor-pointer hover:border-surface-300 transition-colors">
                  <option>ความถี่ (มาก-น้อย)</option>
                  <option>ล่าสุด</option>
                  <option>เก่าสุด</option>
                </select>
              </div>
            </div>
          </div>

          {/* List */}
          <div className="divide-y divide-surface-100">
            {filteredQuestions.map((question) => {
              const isSelected = selectedQuestion === question.id;
              
              return (
                <div 
                  key={question.id} 
                  className={`transition-all duration-300 ${isSelected ? 'bg-surface-50' : 'bg-white hover:bg-surface-50'}`}
                >
                  {/* Summary Row */}
                  <div 
                    onClick={() => setSelectedQuestion(isSelected ? null : question.id)}
                    className="p-5 cursor-pointer flex items-start gap-4"
                  >
                    <div className="w-10 h-10 bg-red-50 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <HelpCircle className="w-5 h-5 text-red-500" />
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-4">
                        <h3 className={`text-base font-semibold transition-colors ${isSelected ? 'text-primary-700' : 'text-surface-900'}`}>
                          "{question.query}"
                        </h3>
                        <div className="flex items-center gap-2 flex-shrink-0">
                          <button 
                            onClick={(e) => handleMarkResolved(question.id, e)}
                            className="p-2 text-surface-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors group relative"
                            title="ทำเครื่องหมายว่าแก้ไขแล้ว"
                          >
                            <CheckCircle className="w-5 h-5" />
                            <span className="absolute hidden group-hover:block right-0 -top-8 bg-surface-800 text-white text-xs py-1 px-2 rounded whitespace-nowrap">แก้ไขแล้ว</span>
                          </button>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-6 mt-2 text-sm text-surface-500">
                        <span className="flex items-center gap-1.5 text-orange-600 bg-orange-50 px-2 py-0.5 rounded-md font-medium text-xs">
                          <TrendingUp className="w-3.5 h-3.5" />
                          {question.count} ครั้ง
                        </span>
                        <span className="flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5" />
                          {new Date(question.lastAsked).toLocaleDateString('th-TH', { 
                            day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' 
                          })}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Expanded Solution Panel */}
                  <div className={`overflow-hidden transition-[max-height,opacity] duration-300 ease-in-out ${
                    isSelected ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
                  }`}>
                    <div className="p-5 pt-0 pl-[4.5rem]">
                      <div className="bg-white border border-surface-200 rounded-xl p-5 shadow-sm">
                        <div className="flex items-center gap-2 mb-4">
                          <Lightbulb className="w-5 h-5 text-yellow-500" />
                          <p className="text-sm font-semibold text-surface-800">เลือกวิธีแก้ไขปัญหา</p>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {/* Option 1: Upload Doc */}
                          <button className="flex items-start gap-4 p-4 border border-surface-200 rounded-xl hover:border-primary-400 hover:bg-primary-50/30 hover:shadow-md transition-all text-left group">
                            <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center text-blue-600 group-hover:bg-blue-100 transition-colors">
                              <Upload className="w-5 h-5" />
                            </div>
                            <div>
                              <p className="font-semibold text-surface-900 group-hover:text-primary-700">อัปโหลดเอกสารใหม่</p>
                              <p className="text-xs text-surface-500 mt-1">หากคำตอบอยู่ในไฟล์ PDF หรือ Word ที่ยังไม่มีในระบบ</p>
                            </div>
                          </button>

                          {/* Option 2: Create FAQ */}
                          <button className="flex items-start gap-4 p-4 border border-surface-200 rounded-xl hover:border-green-400 hover:bg-green-50/30 hover:shadow-md transition-all text-left group">
                            <div className="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center text-green-600 group-hover:bg-green-100 transition-colors">
                              <MessageSquare className="w-5 h-5" />
                            </div>
                            <div>
                              <p className="font-semibold text-surface-900 group-hover:text-green-700">สร้าง FAQ</p>
                              <p className="text-xs text-surface-500 mt-1">พิมพ์คำถามและคำตอบโดยตรง สำหรับข้อมูลสั้นๆ</p>
                            </div>
                          </button>
                        </div>

                        <div className="mt-4 pt-4 border-t border-surface-100 flex justify-end">
                          <button className="text-sm text-surface-500 hover:text-surface-800 flex items-center gap-1 transition-colors">
                            <ArrowRight className="w-4 h-4" />
                            ส่งต่อให้เจ้าหน้าที่ตรวจสอบ
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {filteredQuestions.length === 0 && (
            <div className="py-20 text-center">
              <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-4 animate-in zoom-in duration-300">
                <CheckCircle className="w-10 h-10 text-green-500" />
              </div>
              <h3 className="text-lg font-bold text-surface-900">เยี่ยมมาก! ไม่มีคำถามตกค้าง</h3>
              <p className="text-surface-500 mt-2">ระบบตอบคำถามได้ครอบคลุมทั้งหมดแล้ว</p>
            </div>
          )}
        </div>

        {/* Tips Section */}
        <div className="bg-gradient-to-r from-surface-800 to-surface-900 rounded-2xl p-6 text-white shadow-lg relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-10 transform translate-x-1/4 -translate-y-1/4">
             <Lightbulb className="w-40 h-40" />
          </div>
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h3 className="text-lg font-bold mb-2 flex items-center gap-2">
                <Lightbulb className="w-5 h-5 text-yellow-400" />
                Tips: ทำอย่างไรให้ AI ตอบได้แม่นยำขึ้น?
              </h3>
              <ul className="text-surface-300 text-sm space-y-1 ml-7 list-disc">
                <li>ตรวจสอบคุณภาพไฟล์เอกสาร (PDF ที่เป็นรูปภาพอาจอ่านยาก)</li>
                <li>ตั้งชื่อหัวข้อใน FAQ ให้ตรงกับคำที่คนมักจะใช้ค้นหา</li>
              </ul>
            </div>
            <button className="px-5 py-2.5 bg-white/10 hover:bg-white/20 border border-white/20 rounded-xl text-sm font-medium transition-colors backdrop-blur-sm whitespace-nowrap">
              ดูคู่มือการจัดการข้อมูล
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}