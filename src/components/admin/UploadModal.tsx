'use client';

import { useState, useRef, type DragEvent, type ChangeEvent } from 'react';
import { Upload, FileText, FileIcon, X, AlertCircle } from 'lucide-react';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { cn, formatFileSize } from '@/lib/utils';
import type { Category } from '@/types';

interface UploadModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUpload: (file: File, categoryId: string) => Promise<void>;
  categories: Category[];
}

const MAX_FILE_SIZE = 50 * 1024 * 1024; // 50MB
const ACCEPTED_TYPES = [
  'application/pdf',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
];

export function UploadModal({
  isOpen,
  onClose,
  onUpload,
  categories,
}: UploadModalProps) {
  const [file, setFile] = useState<File | null>(null);
  const [categoryId, setCategoryId] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const validateFile = (file: File): string | null => {
    if (!ACCEPTED_TYPES.includes(file.type)) {
      return 'รองรับเฉพาะไฟล์ PDF และ DOCX เท่านั้น';
    }
    if (file.size > MAX_FILE_SIZE) {
      return 'ขนาดไฟล์ต้องไม่เกิน 50MB';
    }
    return null;
  };

  const handleFileSelect = (selectedFile: File) => {
    const validationError = validateFile(selectedFile);
    if (validationError) {
      setError(validationError);
      return;
    }
    setError(null);
    setFile(selectedFile);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);

    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile) {
      handleFileSelect(droppedFile);
    }
  };

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      handleFileSelect(selectedFile);
    }
  };

  const handleSubmit = async () => {
    if (!file || !categoryId) return;

    setIsUploading(true);
    setUploadProgress(0);

    // Simulate progress
    const progressInterval = setInterval(() => {
      setUploadProgress((prev) => Math.min(prev + 10, 90));
    }, 200);

    try {
      await onUpload(file, categoryId);
      setUploadProgress(100);
      setTimeout(() => {
        handleReset();
        onClose();
      }, 500);
    } catch (err) {
      setError('เกิดข้อผิดพลาดในการอัปโหลด กรุณาลองใหม่อีกครั้ง');
    } finally {
      clearInterval(progressInterval);
      setIsUploading(false);
    }
  };

  const handleReset = () => {
    setFile(null);
    setCategoryId('');
    setError(null);
    setUploadProgress(0);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleClose = () => {
    if (!isUploading) {
      handleReset();
      onClose();
    }
  };

  const isPdf = file?.type === 'application/pdf';

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="อัปโหลดเอกสาร" size="lg">
      <div className="space-y-5">
        {/* Drop zone */}
        <div
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onClick={() => fileInputRef.current?.click()}
          className={cn(
            'relative border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all duration-200',
            isDragging
              ? 'border-primary-400 bg-primary-50'
              : file
              ? 'border-emerald-400 bg-emerald-50'
              : 'border-surface-300 hover:border-primary-400 hover:bg-primary-50/50'
          )}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf,.docx"
            onChange={handleInputChange}
            className="hidden"
          />

          {file ? (
            <div className="flex items-center justify-center gap-4">
              <div
                className={cn(
                  'w-14 h-14 rounded-xl flex items-center justify-center',
                  isPdf ? 'bg-red-100' : 'bg-blue-100'
                )}
              >
                {isPdf ? (
                  <FileText className="w-7 h-7 text-red-600" />
                ) : (
                  <FileIcon className="w-7 h-7 text-blue-600" />
                )}
              </div>
              <div className="text-left">
                <p className="font-medium text-surface-900">{file.name}</p>
                <p className="text-sm text-surface-500">{formatFileSize(file.size)}</p>
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleReset();
                }}
                className="p-2 text-surface-400 hover:text-surface-600 hover:bg-surface-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          ) : (
            <>
              <Upload
                className={cn(
                  'w-12 h-12 mx-auto mb-4',
                  isDragging ? 'text-primary-500' : 'text-surface-400'
                )}
              />
              <p className="text-surface-700 font-medium mb-1">
                ลากไฟล์มาวางที่นี่
              </p>
              <p className="text-sm text-surface-500">
                หรือ <span className="text-primary-500">คลิกเพื่อเลือกไฟล์</span>
              </p>
              <p className="text-xs text-surface-400 mt-3">
                รองรับ PDF, DOCX (สูงสุด 50MB)
              </p>
            </>
          )}
        </div>

        {/* Error message */}
        {error && (
          <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-red-50 text-red-600">
            <AlertCircle className="w-5 h-5 flex-shrink-0" />
            <p className="text-sm">{error}</p>
          </div>
        )}

        {/* Category select */}
        <div>
          <label className="block text-sm font-medium text-surface-700 mb-1.5">
            หมวดหมู่ <span className="text-red-500">*</span>
          </label>
          <select
            value={categoryId}
            onChange={(e) => setCategoryId(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-surface-200 bg-white text-surface-900 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-400 transition-all"
          >
            <option value="">เลือกหมวดหมู่</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>

        {/* Upload progress */}
        {isUploading && (
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-surface-600">กำลังอัปโหลด...</span>
              <span className="text-primary-600 font-medium">{uploadProgress}%</span>
            </div>
            <div className="h-2 bg-surface-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-primary-500 to-primary-600 transition-all duration-300"
                style={{ width: `${uploadProgress}%` }}
              />
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="flex items-center justify-end gap-3 pt-2">
          <Button variant="secondary" onClick={handleClose} disabled={isUploading}>
            ยกเลิก
          </Button>
          <Button
            onClick={handleSubmit}
            disabled={!file || !categoryId || isUploading}
            isLoading={isUploading}
          >
            <Upload className="w-4 h-4" />
            อัปโหลด
          </Button>
        </div>
      </div>
    </Modal>
  );
}

export default UploadModal;
