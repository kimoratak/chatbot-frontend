'use client';

import { useState, useRef, useEffect, type FormEvent, type KeyboardEvent } from 'react';
import { Send, Paperclip, Mic, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ChatInputProps {
  onSend: (message: string) => void;
  disabled?: boolean;
  placeholder?: string;
}

const quickQuestions = [
  'วิธีลงทะเบียนเรียน',
  'ค่าเทอมเท่าไหร่',
  'ขอทุนการศึกษา',
  'ตารางสอบ',
];

export function ChatInput({
  onSend,
  disabled = false,
  placeholder = 'พิมพ์ข้อความ...',
}: ChatInputProps) {
  const [message, setMessage] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 150)}px`;
    }
  }, [message]);

  const handleSubmit = (e?: FormEvent) => {
    e?.preventDefault();
    if (message.trim() && !disabled) {
      onSend(message.trim());
      setMessage('');
      if (textareaRef.current) {
        textareaRef.current.style.height = 'auto';
      }
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const handleQuickQuestion = (question: string) => {
    onSend(question);
  };

  return (
    <div className="space-y-3">
      {/* Quick questions */}
      {!message && (
        <div className="flex flex-wrap gap-2 justify-center animate-fade-in">
          {quickQuestions.map((question) => (
            <button
              key={question}
              onClick={() => handleQuickQuestion(question)}
              disabled={disabled}
              className={cn(
                'px-3 py-1.5 text-sm rounded-full border transition-all duration-200',
                'bg-white border-surface-200 text-surface-600',
                'hover:border-primary-300 hover:text-primary-600 hover:bg-primary-50',
                'disabled:opacity-50 disabled:cursor-not-allowed'
              )}
            >
              <Sparkles className="w-3 h-3 inline mr-1.5 opacity-60" />
              {question}
            </button>
          ))}
        </div>
      )}

      {/* Input form */}
      <form onSubmit={handleSubmit} className="relative">
        <div
          className={cn(
            'flex items-end gap-2 p-2 rounded-2xl border bg-white shadow-soft',
            'transition-all duration-200',
            disabled
              ? 'border-surface-200 opacity-70'
              : 'border-surface-200 focus-within:border-primary-400 focus-within:shadow-glow'
          )}
        >
          {/* Attachment button */}
          <button
            type="button"
            disabled={disabled}
            className={cn(
              'p-2.5 rounded-xl text-surface-400 transition-colors',
              'hover:bg-surface-100 hover:text-surface-600',
              'disabled:opacity-50 disabled:cursor-not-allowed'
            )}
            title="แนบไฟล์"
          >
            <Paperclip className="w-5 h-5" />
          </button>

          {/* Textarea */}
          <textarea
            ref={textareaRef}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={placeholder}
            disabled={disabled}
            rows={1}
            className={cn(
              'flex-1 resize-none bg-transparent text-surface-900 placeholder:text-surface-400',
              'focus:outline-none text-[15px] leading-relaxed py-2',
              'disabled:cursor-not-allowed'
            )}
          />

          {/* Voice button */}
          <button
            type="button"
            disabled={disabled}
            className={cn(
              'p-2.5 rounded-xl text-surface-400 transition-colors',
              'hover:bg-surface-100 hover:text-surface-600',
              'disabled:opacity-50 disabled:cursor-not-allowed'
            )}
            title="พูดข้อความ"
          >
            <Mic className="w-5 h-5" />
          </button>

          {/* Send button */}
          <button
            type="submit"
            disabled={disabled || !message.trim()}
            className={cn(
              'p-2.5 rounded-xl transition-all duration-200',
              message.trim() && !disabled
                ? 'bg-gradient-to-r from-primary-500 to-primary-600 text-white shadow-soft hover:shadow-glow hover:scale-105'
                : 'bg-surface-100 text-surface-400 cursor-not-allowed'
            )}
            title="ส่งข้อความ"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </form>

      {/* Disclaimer */}
      <p className="text-xs text-center text-surface-400">
        AI อาจตอบผิดพลาดได้ กรุณาตรวจสอบข้อมูลกับเจ้าหน้าที่อีกครั้ง
      </p>
    </div>
  );
}

export default ChatInput;
