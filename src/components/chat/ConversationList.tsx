'use client';

import { MessageSquare, Plus, Trash2, MoreVertical } from 'lucide-react';
import { cn, formatRelativeTime, truncateText } from '@/lib/utils';
import type { Conversation } from '@/types';
import { useState } from 'react';

interface ConversationListProps {
  conversations: Conversation[];
  currentConversationId: string | null;
  onSelect: (id: string) => void;
  onNew: () => void;
  onDelete: (id: string) => void;
}

export function ConversationList({
  conversations,
  currentConversationId,
  onSelect,
  onNew,
  onDelete,
}: ConversationListProps) {
  const [menuOpenId, setMenuOpenId] = useState<string | null>(null);

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="p-4 border-b border-surface-100">
        <button
          onClick={onNew}
          className={cn(
            'w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl',
            'bg-gradient-to-r from-primary-500 to-primary-600 text-white font-medium',
            'shadow-soft hover:shadow-glow hover:scale-[1.02] active:scale-[0.98]',
            'transition-all duration-200'
          )}
        >
          <Plus className="w-4 h-4" />
          แชทใหม่
        </button>
      </div>

      {/* Conversation list */}
      <div className="flex-1 overflow-y-auto scrollbar-thin p-2">
        {conversations.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-surface-400 px-4 text-center">
            <MessageSquare className="w-12 h-12 mb-3 opacity-50" />
            <p className="text-sm">ยังไม่มีประวัติการสนทนา</p>
            <p className="text-xs mt-1">เริ่มแชทใหม่เลย!</p>
          </div>
        ) : (
          <div className="space-y-1">
            {conversations.map((conversation) => (
              <div
                key={conversation.id}
                className={cn(
                  'group relative flex items-center gap-3 px-3 py-2.5 rounded-xl cursor-pointer',
                  'transition-all duration-200',
                  currentConversationId === conversation.id
                    ? 'bg-primary-50 text-primary-700'
                    : 'hover:bg-surface-100 text-surface-700'
                )}
                onClick={() => onSelect(conversation.id)}
              >
                <MessageSquare
                  className={cn(
                    'w-4 h-4 flex-shrink-0',
                    currentConversationId === conversation.id
                      ? 'text-primary-500'
                      : 'text-surface-400'
                  )}
                />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">
                    {truncateText(conversation.title, 25)}
                  </p>
                  <p className="text-xs text-surface-400 truncate">
                    {formatRelativeTime(conversation.updatedAt)}
                  </p>
                </div>

                {/* More menu */}
                <div className="relative">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setMenuOpenId(menuOpenId === conversation.id ? null : conversation.id);
                    }}
                    className={cn(
                      'p-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity',
                      'hover:bg-surface-200 text-surface-500'
                    )}
                  >
                    <MoreVertical className="w-4 h-4" />
                  </button>

                  {menuOpenId === conversation.id && (
                    <>
                      <div
                        className="fixed inset-0 z-10"
                        onClick={() => setMenuOpenId(null)}
                      />
                      <div className="absolute right-0 top-full mt-1 z-20 bg-white rounded-xl shadow-lg border border-surface-200 py-1 min-w-[120px]">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onDelete(conversation.id);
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
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default ConversationList;
