'use client';

import { useState } from 'react';
import {
  ThumbsUp,
  ThumbsDown,
  Copy,
  Check,
  FileText,
  ExternalLink,
  Bot,
  User,
} from 'lucide-react';
import { cn, formatRelativeTime } from '@/lib/utils';
import type { Message, Source } from '@/types';

interface MessageBubbleProps {
  message: Message;
  onFeedback?: (feedback: 'positive' | 'negative') => void;
}

export function MessageBubble({ message, onFeedback }: MessageBubbleProps) {
  const [copied, setCopied] = useState(false);
  const isUser = message.role === 'user';

  const handleCopy = async () => {
    await navigator.clipboard.writeText(message.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className={cn(
        'flex gap-3 animate-slide-up',
        isUser ? 'flex-row-reverse' : 'flex-row'
      )}
    >
      {/* Avatar */}
      <div
        className={cn(
          'flex-shrink-0 w-9 h-9 rounded-xl flex items-center justify-center',
          isUser
            ? 'bg-gradient-to-br from-primary-500 to-primary-600'
            : 'bg-gradient-to-br from-accent-400 to-accent-500'
        )}
      >
        {isUser ? (
          <User className="w-5 h-5 text-white" />
        ) : (
          <Bot className="w-5 h-5 text-white" />
        )}
      </div>

      {/* Content */}
      <div className={cn('flex flex-col max-w-[75%]', isUser ? 'items-end' : 'items-start')}>
        <div
          className={cn(
            'px-4 py-3 rounded-2xl',
            isUser
              ? 'bg-gradient-to-br from-primary-500 to-primary-600 text-white rounded-br-md'
              : 'bg-white text-surface-800 rounded-bl-md shadow-soft border border-surface-100'
          )}
        >
          {/* Message content with markdown-like formatting */}
          <div className="whitespace-pre-wrap text-[15px] leading-relaxed">
            {message.content.split('\n').map((line, i) => {
              // Bold text
              const boldRegex = /\*\*(.*?)\*\*/g;
              const parts = line.split(boldRegex);

              return (
                <p key={i} className={i > 0 ? 'mt-2' : ''}>
                  {parts.map((part, j) =>
                    j % 2 === 1 ? (
                      <strong key={j} className="font-semibold">
                        {part}
                      </strong>
                    ) : (
                      part
                    )
                  )}
                </p>
              );
            })}
          </div>
        </div>

        {/* Sources */}
        {!isUser && message.sources && message.sources.length > 0 && (
          <div className="mt-3 space-y-2 w-full">
            <p className="text-xs font-medium text-surface-500 flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5" />
              แหล่งอ้างอิง ({message.sources.length})
            </p>
            <div className="space-y-1.5">
              {message.sources.map((source) => (
                <SourceCard key={source.id} source={source} />
              ))}
            </div>
          </div>
        )}

        {/* Actions */}
        <div
          className={cn(
            'flex items-center gap-1 mt-2',
            isUser ? 'flex-row-reverse' : 'flex-row'
          )}
        >
          <span className="text-xs text-surface-400 px-1">
            {formatRelativeTime(message.createdAt)}
          </span>

          {!isUser && (
            <>
              <button
                onClick={handleCopy}
                className="p-1.5 text-surface-400 hover:text-surface-600 hover:bg-surface-100 rounded-lg transition-colors"
                title="คัดลอก"
              >
                {copied ? (
                  <Check className="w-3.5 h-3.5 text-emerald-500" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
              </button>

              {onFeedback && (
                <>
                  <button
                    onClick={() => onFeedback('positive')}
                    className={cn(
                      'p-1.5 rounded-lg transition-colors',
                      message.feedback === 'positive'
                        ? 'text-emerald-500 bg-emerald-50'
                        : 'text-surface-400 hover:text-emerald-500 hover:bg-emerald-50'
                    )}
                    title="ตอบได้ดี"
                  >
                    <ThumbsUp className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => onFeedback('negative')}
                    className={cn(
                      'p-1.5 rounded-lg transition-colors',
                      message.feedback === 'negative'
                        ? 'text-red-500 bg-red-50'
                        : 'text-surface-400 hover:text-red-500 hover:bg-red-50'
                    )}
                    title="ตอบไม่ตรงคำถาม"
                  >
                    <ThumbsDown className="w-3.5 h-3.5" />
                  </button>
                </>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function SourceCard({ source }: { source: Source }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div
      className={cn(
        'bg-surface-50 border border-surface-200 rounded-xl overflow-hidden',
        'hover:border-primary-300 transition-colors cursor-pointer'
      )}
      onClick={() => setExpanded(!expanded)}
    >
      <div className="px-3 py-2 flex items-center justify-between">
        <div className="flex items-center gap-2 min-w-0">
          <div className="w-6 h-6 rounded bg-primary-100 flex items-center justify-center flex-shrink-0">
            <FileText className="w-3.5 h-3.5 text-primary-600" />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-medium text-surface-800 truncate">
              {source.documentName}
            </p>
            {source.pageNumber && (
              <p className="text-xs text-surface-500">หน้า {source.pageNumber}</p>
            )}
          </div>
        </div>
        <div className="flex items-center gap-2 flex-shrink-0">
          <span className="text-xs text-surface-400 bg-surface-100 px-2 py-0.5 rounded-full">
            {Math.round(source.similarity * 100)}%
          </span>
          <ExternalLink className="w-3.5 h-3.5 text-surface-400" />
        </div>
      </div>

      {expanded && (
        <div className="px-3 py-2 border-t border-surface-200 bg-white">
          <p className="text-sm text-surface-600 line-clamp-3">{source.content}</p>
        </div>
      )}
    </div>
  );
}

export default MessageBubble;
