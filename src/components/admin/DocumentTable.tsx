'use client';

import { useState } from 'react';
import {
  FileText,
  FileIcon,
  MoreVertical,
  Trash2,
  RefreshCw,
  Eye,
  Download,
  CheckCircle,
  Clock,
  XCircle,
  AlertCircle,
} from 'lucide-react';
import { cn, formatDate, formatFileSize } from '@/lib/utils';
import type { Document } from '@/types';

interface DocumentTableProps {
  documents: Document[];
  onDelete: (id: string) => void;
  onReprocess: (id: string) => void;
  onView: (doc: Document) => void;
}

const statusConfig = {
  completed: {
    label: 'พร้อมใช้งาน',
    icon: CheckCircle,
    className: 'text-emerald-600 bg-emerald-50',
  },
  processing: {
    label: 'กำลังประมวลผล',
    icon: Clock,
    className: 'text-amber-600 bg-amber-50',
  },
  pending: {
    label: 'รอดำเนินการ',
    icon: AlertCircle,
    className: 'text-blue-600 bg-blue-50',
  },
  failed: {
    label: 'ล้มเหลว',
    icon: XCircle,
    className: 'text-red-600 bg-red-50',
  },
};

export function DocumentTable({
  documents,
  onDelete,
  onReprocess,
  onView,
}: DocumentTableProps) {
  const [menuOpenId, setMenuOpenId] = useState<string | null>(null);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());

  const toggleSelect = (id: string) => {
    const newSelected = new Set(selectedIds);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedIds(newSelected);
  };

  const toggleSelectAll = () => {
    if (selectedIds.size === documents.length) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(documents.map((d) => d.id)));
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-surface-100 shadow-soft overflow-hidden">
      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-surface-100">
              <th className="px-4 py-3 text-left">
                <input
                  type="checkbox"
                  checked={selectedIds.size === documents.length && documents.length > 0}
                  onChange={toggleSelectAll}
                  className="w-4 h-4 rounded border-surface-300 text-primary-500 focus:ring-primary-500"
                />
              </th>
              <th className="px-4 py-3 text-left text-sm font-medium text-surface-600">
                ชื่อเอกสาร
              </th>
              <th className="px-4 py-3 text-left text-sm font-medium text-surface-600">
                หมวดหมู่
              </th>
              <th className="px-4 py-3 text-left text-sm font-medium text-surface-600">
                ขนาด
              </th>
              <th className="px-4 py-3 text-left text-sm font-medium text-surface-600">
                สถานะ
              </th>
              <th className="px-4 py-3 text-left text-sm font-medium text-surface-600">
                วันที่อัปโหลด
              </th>
              <th className="px-4 py-3 text-right text-sm font-medium text-surface-600">
                จัดการ
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-surface-100">
            {documents.map((doc) => {
              const status = statusConfig[doc.status];
              const StatusIcon = status.icon;

              return (
                <tr
                  key={doc.id}
                  className="hover:bg-surface-50 transition-colors"
                >
                  <td className="px-4 py-3">
                    <input
                      type="checkbox"
                      checked={selectedIds.has(doc.id)}
                      onChange={() => toggleSelect(doc.id)}
                      className="w-4 h-4 rounded border-surface-300 text-primary-500 focus:ring-primary-500"
                    />
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div
                        className={cn(
                          'w-10 h-10 rounded-lg flex items-center justify-center',
                          doc.fileType === 'pdf'
                            ? 'bg-red-100 text-red-600'
                            : 'bg-blue-100 text-blue-600'
                        )}
                      >
                        {doc.fileType === 'pdf' ? (
                          <FileText className="w-5 h-5" />
                        ) : (
                          <FileIcon className="w-5 h-5" />
                        )}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-surface-900">
                          {doc.originalName}
                        </p>
                        {doc.pageCount && (
                          <p className="text-xs text-surface-500">
                            {doc.pageCount} หน้า
                          </p>
                        )}
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className="inline-flex items-center px-2.5 py-1 rounded-lg bg-surface-100 text-sm text-surface-700">
                      {doc.category?.name || '-'}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-sm text-surface-600">
                    {formatFileSize(doc.fileSize)}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={cn(
                        'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium',
                        status.className
                      )}
                    >
                      <StatusIcon className="w-3.5 h-3.5" />
                      {status.label}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-sm text-surface-600">
                    {formatDate(doc.createdAt)}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-1">
                      <button
                        onClick={() => onView(doc)}
                        className="p-2 text-surface-400 hover:text-surface-600 hover:bg-surface-100 rounded-lg transition-colors"
                        title="ดูรายละเอียด"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      
                      <div className="relative">
                        <button
                          onClick={() =>
                            setMenuOpenId(menuOpenId === doc.id ? null : doc.id)
                          }
                          className="p-2 text-surface-400 hover:text-surface-600 hover:bg-surface-100 rounded-lg transition-colors"
                        >
                          <MoreVertical className="w-4 h-4" />
                        </button>

                        {menuOpenId === doc.id && (
                          <>
                            <div
                              className="fixed inset-0 z-10"
                              onClick={() => setMenuOpenId(null)}
                            />
                            <div className="absolute right-0 top-full mt-1 z-20 bg-white rounded-xl shadow-lg border border-surface-200 py-1 min-w-[160px]">
                              <button
                                onClick={() => {
                                  onReprocess(doc.id);
                                  setMenuOpenId(null);
                                }}
                                className="w-full flex items-center gap-2 px-3 py-2 text-sm text-surface-700 hover:bg-surface-50 transition-colors"
                              >
                                <RefreshCw className="w-4 h-4" />
                                ประมวลผลใหม่
                              </button>
                              <button className="w-full flex items-center gap-2 px-3 py-2 text-sm text-surface-700 hover:bg-surface-50 transition-colors">
                                <Download className="w-4 h-4" />
                                ดาวน์โหลด
                              </button>
                              <hr className="my-1 border-surface-100" />
                              <button
                                onClick={() => {
                                  onDelete(doc.id);
                                  setMenuOpenId(null);
                                }}
                                className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors"
                              >
                                <Trash2 className="w-4 h-4" />
                                ลบ
                              </button>
                            </div>
                          </>
                        )}
                      </div>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Empty state */}
      {documents.length === 0 && (
        <div className="flex flex-col items-center justify-center py-12 text-surface-400">
          <FileText className="w-12 h-12 mb-3 opacity-50" />
          <p className="text-sm">ยังไม่มีเอกสาร</p>
        </div>
      )}
    </div>
  );
}

export default DocumentTable;
