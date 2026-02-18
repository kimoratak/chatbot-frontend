'use client';

import { useState } from 'react';
import {
  FolderOpen,
  Plus,
  Edit,
  Trash2,
  FileText,
  Search,
  ChevronRight,
  X,
  AlertTriangle,
  CheckCircle2,
  Clock
} from 'lucide-react';
import { mockCategories, mockDocuments } from '@/lib/mockData';

interface Category {
  id: string;
  name: string;
  description: string;
  documentCount: number;
}

export default function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>(mockCategories);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  
  // State สำหรับ Modal
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [deleteCategoryId, setDeleteCategoryId] = useState<string | null>(null); // ถ้ามี ID แสดงว่าเปิด Modal ลบ
  
  const [newCategory, setNewCategory] = useState({ name: '', description: '' });
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCategories = categories.filter(cat =>
    cat.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    cat.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const selectedCategoryData = categories.find(c => c.id === selectedCategory);
  const categoryDocuments = mockDocuments.filter(d => d.categoryId === selectedCategory);

  const handleAddCategory = () => {
    if (!newCategory.name.trim()) return;
    
    const category: Category = {
      id: `cat-${Date.now()}`,
      name: newCategory.name,
      description: newCategory.description,
      documentCount: 0,
    };
    
    setCategories(prev => [...prev, category]);
    setNewCategory({ name: '', description: '' });
    setIsAddModalOpen(false); // ปิด Modal
  };

  const confirmDeleteCategory = () => {
    if (deleteCategoryId) {
      setCategories(prev => prev.filter(c => c.id !== deleteCategoryId));
      if (selectedCategory === deleteCategoryId) {
        setSelectedCategory(null);
      }
      setDeleteCategoryId(null); // ปิด Modal
    }
  };

  return (
    <div className="min-h-screen bg-surface-50/50 py-8 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-surface-200 pb-6">
          <div className="space-y-1">
            <h1 className="text-3xl font-bold tracking-tight text-surface-900">หมวดหมู่เอกสาร</h1>
            <p className="text-surface-500">จัดการและจัดระเบียบเอกสารของคุณให้ค้นหาง่าย</p>
          </div>
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-primary-600 text-white font-medium rounded-xl hover:bg-primary-700 focus:ring-4 focus:ring-primary-100 transition-all shadow-sm active:scale-95"
          >
            <Plus className="w-5 h-5" />
            เพิ่มหมวดหมู่
          </button>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Categories List */}
          <div className="lg:col-span-4 flex flex-col gap-4 lg:sticky lg:top-8 h-fit">
            
            {/* Search */}
            <div className="bg-white rounded-2xl border border-surface-200 shadow-sm p-4">
              <div className="relative group">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-surface-400 group-focus-within:text-primary-500 transition-colors" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="ค้นหาหมวดหมู่..."
                  className="w-full pl-10 pr-4 py-2.5 bg-surface-50 border border-surface-200 rounded-xl text-sm transition-all focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500"
                />
              </div>
            </div>

            {/* List */}
            <div className="bg-white rounded-2xl border border-surface-200 shadow-sm overflow-hidden flex flex-col">
              <div className="overflow-y-auto max-h-[600px] scrollbar-thin p-2 space-y-1">
                {filteredCategories.map((category) => {
                  const isSelected = selectedCategory === category.id;
                  return (
                    <button
                      key={category.id}
                      onClick={() => setSelectedCategory(category.id)}
                      className={`w-full flex items-center gap-3 p-3 text-left rounded-xl transition-all duration-200 group ${
                        isSelected
                          ? 'bg-primary-50 text-primary-900 shadow-sm ring-1 ring-primary-200'
                          : 'hover:bg-surface-50 text-surface-600 hover:text-surface-900'
                      }`}
                    >
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center transition-colors ${
                        isSelected
                          ? 'bg-primary-600 text-white shadow-md shadow-primary-500/20'
                          : 'bg-surface-100 text-surface-500 group-hover:bg-white group-hover:shadow-sm'
                      }`}>
                        <FolderOpen className="w-5 h-5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className={`font-medium truncate text-sm ${
                          isSelected ? 'text-primary-900' : 'text-surface-900'
                        }`}>
                          {category.name}
                        </p>
                        <p className={`text-xs truncate ${
                          isSelected ? 'text-primary-600' : 'text-surface-500'
                        }`}>
                          {category.documentCount} เอกสาร
                        </p>
                      </div>
                      {isSelected && <ChevronRight className="w-4 h-4 text-primary-500" />}
                    </button>
                  );
                })}

                {filteredCategories.length === 0 && (
                  <div className="p-8 text-center text-surface-500">
                    <FolderOpen className="w-10 h-10 mx-auto mb-2 text-surface-300 opacity-50" />
                    <p className="text-sm">ไม่พบหมวดหมู่ที่ค้นหา</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Column: Details */}
          <div className="lg:col-span-8 space-y-6">
            {selectedCategoryData ? (
              <div className="bg-white rounded-2xl border border-surface-200 shadow-sm overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500">
                {/* Category Header */}
                <div className="p-6 md:p-8 border-b border-surface-100 bg-gradient-to-br from-white to-surface-50">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-5">
                      <div className="w-16 h-16 rounded-2xl bg-white border border-surface-100 shadow-md flex items-center justify-center">
                        <FolderOpen className="w-8 h-8 text-primary-600" />
                      </div>
                      <div>
                        <h2 className="text-2xl font-bold text-surface-900">{selectedCategoryData.name}</h2>
                        <p className="text-surface-500 mt-1">{selectedCategoryData.description}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button className="p-2 text-surface-500 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors">
                        <Edit className="w-5 h-5" />
                      </button>
                      <button
                        onClick={() => setDeleteCategoryId(selectedCategoryData.id)}
                        className="p-2 text-surface-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>

                  {/* Stats Grid */}
                  <div className="grid grid-cols-3 gap-4 mt-8">
                    <div className="p-4 bg-white border border-surface-200 rounded-xl shadow-sm">
                      <div className="flex items-center gap-2 text-surface-500 mb-1">
                        <FileText className="w-4 h-4" />
                        <span className="text-xs font-medium">ทั้งหมด</span>
                      </div>
                      <p className="text-2xl font-bold text-surface-900">{selectedCategoryData.documentCount}</p>
                    </div>
                    <div className="p-4 bg-white border border-surface-200 rounded-xl shadow-sm">
                       <div className="flex items-center gap-2 text-surface-500 mb-1">
                        <CheckCircle2 className="w-4 h-4 text-green-500" />
                        <span className="text-xs font-medium">เสร็จสิ้น</span>
                      </div>
                      <p className="text-2xl font-bold text-surface-900">12</p>
                    </div>
                    <div className="p-4 bg-white border border-surface-200 rounded-xl shadow-sm">
                      <div className="flex items-center gap-2 text-surface-500 mb-1">
                        <Clock className="w-4 h-4 text-yellow-500" />
                        <span className="text-xs font-medium">รออนุมัติ</span>
                      </div>
                      <p className="text-2xl font-bold text-surface-900">3</p>
                    </div>
                  </div>
                </div>

                {/* Documents List */}
                <div className="p-6 md:p-8">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="font-semibold text-lg text-surface-900">เอกสารในหมวดหมู่</h3>
                    <a href="#" className="text-sm font-medium text-primary-600 hover:text-primary-700 hover:underline">
                      ดูทั้งหมด
                    </a>
                  </div>

                  {categoryDocuments.length > 0 ? (
                    <div className="space-y-3">
                      {categoryDocuments.map((doc) => (
                        <div
                          key={doc.id}
                          className="group flex items-center gap-4 p-4 bg-surface-50 hover:bg-white border border-transparent hover:border-surface-200 hover:shadow-sm rounded-xl transition-all duration-200 cursor-pointer"
                        >
                          <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-transform group-hover:scale-105 ${
                            doc.fileType === 'pdf' ? 'bg-red-50 text-red-600' : 'bg-blue-50 text-blue-600'
                          }`}>
                            <FileText className="w-6 h-6" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-semibold text-surface-900 truncate group-hover:text-primary-700 transition-colors">
                              {doc.originalName}
                            </p>
                            <div className="flex items-center gap-2 mt-1">
                              <span className="text-xs text-surface-500">{(doc.fileSize / 1024 / 1024).toFixed(1)} MB</span>
                              <span className="text-xs text-surface-300">•</span>
                              <span className="text-xs text-surface-500">{new Date(doc.createdAt).toLocaleDateString('th-TH')}</span>
                            </div>
                          </div>
                          <span className={`px-2.5 py-1 text-xs font-medium rounded-full border ${
                            doc.status === 'completed'
                              ? 'bg-green-50 text-green-700 border-green-100'
                              : doc.status === 'processing'
                              ? 'bg-yellow-50 text-yellow-700 border-yellow-100'
                              : 'bg-surface-100 text-surface-600 border-surface-200'
                          }`}>
                            {doc.status === 'completed' ? 'พร้อมใช้' : doc.status === 'processing' ? 'กำลังประมวลผล' : 'รอดำเนินการ'}
                          </span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="py-12 flex flex-col items-center justify-center text-center border-2 border-dashed border-surface-200 rounded-xl bg-surface-50/50">
                      <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm mb-4">
                        <FileText className="w-8 h-8 text-surface-300" />
                      </div>
                      <h4 className="text-surface-900 font-medium mb-1">ยังไม่มีเอกสารในหมวดหมู่นี้</h4>
                      <p className="text-sm text-surface-500 mb-4">เริ่มต้นด้วยการอัปโหลดเอกสารใหม่</p>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="h-full min-h-[500px] flex flex-col items-center justify-center text-center p-8 bg-white/50 border border-dashed border-surface-300 rounded-3xl">
                <div className="w-20 h-20 bg-surface-50 rounded-2xl flex items-center justify-center mb-6 shadow-inner">
                  <FolderOpen className="w-10 h-10 text-surface-300" />
                </div>
                <h3 className="text-lg font-semibold text-surface-900">เลือกหมวดหมู่</h3>
                <p className="text-surface-500 max-w-xs mx-auto mt-2">
                  คลิกที่หมวดหมู่ทางด้านซ้ายเพื่อดูรายละเอียด หรือสร้างหมวดหมู่ใหม่
                </p>
              </div>
            )}
          </div>
        </div>

        {/* --- MODAL: Add Category --- */}
        {isAddModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-surface-900/60 backdrop-blur-sm transition-opacity">
            <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in-95 duration-200">
              <div className="flex items-center justify-between p-4 border-b border-surface-100">
                <h3 className="font-semibold text-lg text-surface-900">เพิ่มหมวดหมู่ใหม่</h3>
                <button 
                  onClick={() => setIsAddModalOpen(false)}
                  className="text-surface-400 hover:text-surface-600 hover:bg-surface-100 p-1 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-5 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-surface-700 mb-1.5">ชื่อหมวดหมู่ <span className="text-red-500">*</span></label>
                  <input
                    type="text"
                    value={newCategory.name}
                    onChange={(e) => setNewCategory(prev => ({ ...prev, name: e.target.value }))}
                    placeholder="เช่น เอกสารบัญชี, สัญญา"
                    className="w-full px-3 py-2.5 bg-white border border-surface-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-shadow"
                    autoFocus
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-surface-700 mb-1.5">คำอธิบาย</label>
                  <textarea
                    value={newCategory.description}
                    onChange={(e) => setNewCategory(prev => ({ ...prev, description: e.target.value }))}
                    placeholder="อธิบายรายละเอียดเพิ่มเติม..."
                    rows={3}
                    className="w-full px-3 py-2.5 bg-white border border-surface-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-shadow resize-none"
                  />
                </div>
              </div>
              <div className="p-4 bg-surface-50 border-t border-surface-100 flex justify-end gap-3">
                <button
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 text-sm font-medium text-surface-700 bg-white border border-surface-300 rounded-xl hover:bg-surface-50 focus:ring-4 focus:ring-surface-100 transition-all"
                >
                  ยกเลิก
                </button>
                <button
                  onClick={handleAddCategory}
                  disabled={!newCategory.name.trim()}
                  className="px-4 py-2 text-sm font-medium text-white bg-primary-600 rounded-xl hover:bg-primary-700 focus:ring-4 focus:ring-primary-100 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-sm"
                >
                  สร้างหมวดหมู่
                </button>
              </div>
            </div>
          </div>
        )}

        {/* --- MODAL: Delete Confirmation --- */}
        {deleteCategoryId && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-surface-900/60 backdrop-blur-sm transition-opacity">
            <div className="bg-white rounded-2xl shadow-xl w-full max-w-sm overflow-hidden animate-in fade-in zoom-in-95 duration-200">
              <div className="p-6 text-center">
                <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <AlertTriangle className="w-6 h-6 text-red-600" />
                </div>
                <h3 className="font-semibold text-lg text-surface-900 mb-2">ยืนยันการลบ?</h3>
                <p className="text-surface-500 text-sm mb-6">
                  คุณต้องการลบหมวดหมู่นี้ใช่ไหม <br/>
                  การกระทำนี้ไม่สามารถย้อนกลับได้
                </p>
                <div className="flex gap-3">
                  <button
                    onClick={() => setDeleteCategoryId(null)}
                    className="flex-1 px-4 py-2.5 text-sm font-medium text-surface-700 bg-white border border-surface-300 rounded-xl hover:bg-surface-50 focus:ring-4 focus:ring-surface-100 transition-all"
                  >
                    ยกเลิก
                  </button>
                  <button
                    onClick={confirmDeleteCategory}
                    className="flex-1 px-4 py-2.5 text-sm font-medium text-white bg-red-600 rounded-xl hover:bg-red-700 focus:ring-4 focus:ring-red-100 transition-all shadow-sm"
                  >
                    ลบหมวดหมู่
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}