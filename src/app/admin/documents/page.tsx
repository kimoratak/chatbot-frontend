'use client';

import { useState } from 'react';
import { Search, Upload, Filter, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui';
import { DocumentTable, UploadModal } from '@/components/admin';
import type { Document, Category } from '@/types';

// Mock data
const mockCategories: Category[] = [
  { id: '1', name: 'ทะเบียนเรียน', description: 'เอกสารเกี่ยวกับการลงทะเบียน', documentCount: 5 },
  { id: '2', name: 'การเงิน', description: 'เอกสารเกี่ยวกับค่าเทอมและการชำระเงิน', documentCount: 3 },
  { id: '3', name: 'ทุนการศึกษา', description: 'เอกสารเกี่ยวกับทุนต่างๆ', documentCount: 4 },
  { id: '4', name: 'ปฏิทินการศึกษา', description: 'ตารางเรียน ตารางสอบ', documentCount: 2 },
];

const mockDocuments: Document[] = [
  {
    id: '1',
    filename: 'registration_guide_2567.pdf',
    originalName: 'คู่มือการลงทะเบียนเรียน 2567.pdf',
    fileType: 'pdf',
    fileSize: 2500000,
    pageCount: 15,
    categoryId: '1',
    category: mockCategories[0],
    status: 'completed',
    uploadedBy: 'admin',
    createdAt: '2024-01-15T10:30:00Z',
  },
  {
    id: '2',
    filename: 'tuition_fee_2567.pdf',
    originalName: 'ประกาศค่าเทอม ปีการศึกษา 2567.pdf',
    fileType: 'pdf',
    fileSize: 1200000,
    pageCount: 8,
    categoryId: '2',
    category: mockCategories[1],
    status: 'completed',
    uploadedBy: 'admin',
    createdAt: '2024-01-10T14:20:00Z',
  },
  {
    id: '3',
    filename: 'scholarship_info.docx',
    originalName: 'ข้อมูลทุนการศึกษา.docx',
    fileType: 'docx',
    fileSize: 850000,
    pageCount: 12,
    categoryId: '3',
    category: mockCategories[2],
    status: 'processing',
    uploadedBy: 'admin',
    createdAt: '2024-01-20T09:15:00Z',
  },
  {
    id: '4',
    filename: 'academic_calendar.pdf',
    originalName: 'ปฏิทินการศึกษา 2567.pdf',
    fileType: 'pdf',
    fileSize: 500000,
    pageCount: 4,
    categoryId: '4',
    category: mockCategories[3],
    status: 'completed',
    uploadedBy: 'admin',
    createdAt: '2024-01-05T11:00:00Z',
  },
  {
    id: '5',
    filename: 'exam_rules.pdf',
    originalName: 'ระเบียบการสอบ.pdf',
    fileType: 'pdf',
    fileSize: 1800000,
    pageCount: 10,
    categoryId: '1',
    category: mockCategories[0],
    status: 'failed',
    uploadedBy: 'admin',
    createdAt: '2024-01-18T16:45:00Z',
  },
];

export default function DocumentsPage() {
  const [documents, setDocuments] = useState<Document[]>(mockDocuments);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('');
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);

  const filteredDocuments = documents.filter((doc) => {
    const matchesSearch = doc.originalName
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchesCategory = !selectedCategory || doc.categoryId === selectedCategory;
    const matchesStatus = !selectedStatus || doc.status === selectedStatus;
    return matchesSearch && matchesCategory && matchesStatus;
  });

  const handleUpload = async (file: File, categoryId: string) => {
    // Simulate upload
    await new Promise((resolve) => setTimeout(resolve, 2000));

    const newDoc: Document = {
      id: String(Date.now()),
      filename: file.name.replace(/\s+/g, '_'),
      originalName: file.name,
      fileType: file.name.endsWith('.pdf') ? 'pdf' : 'docx',
      fileSize: file.size,
      categoryId,
      category: mockCategories.find((c) => c.id === categoryId),
      status: 'processing',
      uploadedBy: 'admin',
      createdAt: new Date().toISOString(),
    };

    setDocuments([newDoc, ...documents]);
  };

  const handleDelete = (id: string) => {
    if (confirm('ต้องการลบเอกสารนี้หรือไม่?')) {
      setDocuments(documents.filter((d) => d.id !== id));
    }
  };

  const handleReprocess = (id: string) => {
    setDocuments(
      documents.map((d) =>
        d.id === id ? { ...d, status: 'processing' as const } : d
      )
    );
    // Simulate processing
    setTimeout(() => {
      setDocuments((docs) =>
        docs.map((d) =>
          d.id === id ? { ...d, status: 'completed' as const } : d
        )
      );
    }, 3000);
  };

  const handleView = (doc: Document) => {
    console.log('View document:', doc);
    // TODO: Open document viewer
  };

  return (
    <div className="p-6 lg:p-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-surface-900 font-display">
            จัดการเอกสาร
          </h1>
          <p className="text-surface-500 mt-1">
            อัปโหลดและจัดการเอกสารสำหรับ RAG
          </p>
        </div>
        <Button onClick={() => setIsUploadModalOpen(true)}>
          <Upload className="w-4 h-4" />
          อัปโหลดเอกสาร
        </Button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl border border-surface-100 p-4 shadow-soft">
        <div className="flex flex-col sm:flex-row gap-4">
          {/* Search */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-surface-400" />
            <input
              type="text"
              placeholder="ค้นหาเอกสาร..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-surface-200 bg-white text-surface-900 placeholder:text-surface-400 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-400 transition-all"
            />
          </div>

          {/* Category filter */}
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-surface-400 pointer-events-none" />
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="pl-9 pr-8 py-2.5 rounded-xl border border-surface-200 bg-white text-surface-700 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-400 transition-all appearance-none cursor-pointer"
            >
              <option value="">ทุกหมวดหมู่</option>
              {mockCategories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          {/* Status filter */}
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="px-4 py-2.5 rounded-xl border border-surface-200 bg-white text-surface-700 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-400 transition-all appearance-none cursor-pointer"
          >
            <option value="">ทุกสถานะ</option>
            <option value="completed">พร้อมใช้งาน</option>
            <option value="processing">กำลังประมวลผล</option>
            <option value="pending">รอดำเนินการ</option>
            <option value="failed">ล้มเหลว</option>
          </select>

          {/* Refresh */}
          <Button variant="secondary" size="md">
            <RefreshCw className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl border border-surface-100 p-4 text-center">
          <p className="text-2xl font-bold text-surface-900">{documents.length}</p>
          <p className="text-sm text-surface-500">เอกสารทั้งหมด</p>
        </div>
        <div className="bg-white rounded-xl border border-surface-100 p-4 text-center">
          <p className="text-2xl font-bold text-emerald-600">
            {documents.filter((d) => d.status === 'completed').length}
          </p>
          <p className="text-sm text-surface-500">พร้อมใช้งาน</p>
        </div>
        <div className="bg-white rounded-xl border border-surface-100 p-4 text-center">
          <p className="text-2xl font-bold text-amber-600">
            {documents.filter((d) => d.status === 'processing').length}
          </p>
          <p className="text-sm text-surface-500">กำลังประมวลผล</p>
        </div>
        <div className="bg-white rounded-xl border border-surface-100 p-4 text-center">
          <p className="text-2xl font-bold text-red-600">
            {documents.filter((d) => d.status === 'failed').length}
          </p>
          <p className="text-sm text-surface-500">ล้มเหลว</p>
        </div>
      </div>

      {/* Document table */}
      <DocumentTable
        documents={filteredDocuments}
        onDelete={handleDelete}
        onReprocess={handleReprocess}
        onView={handleView}
      />

      {/* Pagination */}
      {filteredDocuments.length > 0 && (
        <div className="flex items-center justify-between">
          <p className="text-sm text-surface-500">
            แสดง 1-{filteredDocuments.length} จาก {filteredDocuments.length} รายการ
          </p>
          <div className="flex items-center gap-2">
            <Button variant="secondary" size="sm" disabled>
              ก่อนหน้า
            </Button>
            <Button variant="secondary" size="sm" disabled>
              ถัดไป
            </Button>
          </div>
        </div>
      )}

      {/* Upload modal */}
      <UploadModal
        isOpen={isUploadModalOpen}
        onClose={() => setIsUploadModalOpen(false)}
        onUpload={handleUpload}
        categories={mockCategories}
      />
    </div>
  );
}
