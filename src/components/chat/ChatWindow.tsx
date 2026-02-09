'use client';

import { useRef, useEffect } from 'react';
import { Bot, GraduationCap, BookOpen, Calendar, CreditCard, Award } from 'lucide-react';
import { MessageBubble } from './MessageBubble';
import { ChatInput } from './ChatInput';
import { TypingIndicator } from './TypingIndicator';
import type { Message } from '@/types';

interface ChatWindowProps {
  messages: Message[];
  isSending: boolean;
  onSend: (message: string) => void;
  onFeedback: (messageId: string, feedback: 'positive' | 'negative') => void;
}

const welcomeFeatures = [
  {
    icon: BookOpen,
    title: 'การลงทะเบียนเรียน',
    description: 'ขั้นตอนและกำหนดการลงทะเบียน',
  },
  {
    icon: CreditCard,
    title: 'ค่าเทอมและการชำระเงิน',
    description: 'รายละเอียดค่าใช้จ่ายและวิธีชำระ',
  },
  {
    icon: Award,
    title: 'ทุนการศึกษา',
    description: 'ประเภททุนและการยื่นขอ',
  },
  {
    icon: Calendar,
    title: 'ปฏิทินการศึกษา',
    description: 'ตารางเรียนและตารางสอบ',
  },
];

export function ChatWindow({ messages, isSending, onSend, onFeedback }: ChatWindowProps) {
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isSending]);

  return (
    <div className="flex flex-col h-full">
      {/* Messages area */}
      <div className="flex-1 overflow-y-auto scrollbar-thin">
        {messages.length === 0 ? (
          <WelcomeScreen />
        ) : (
          <div className="p-4 space-y-6">
            {messages.map((message) => (
              <MessageBubble
                key={message.id}
                message={message}
                onFeedback={
                  message.role === 'assistant'
                    ? (feedback) => onFeedback(message.id, feedback)
                    : undefined
                }
              />
            ))}
            {isSending && <TypingIndicator />}
            <div ref={messagesEndRef} />
          </div>
        )}
      </div>

      {/* Input area */}
      <div className="p-4 border-t border-surface-100 bg-white/80 backdrop-blur-lg">
        <div className="max-w-3xl mx-auto">
          <ChatInput onSend={onSend} disabled={isSending} />
        </div>
      </div>
    </div>
  );
}

function WelcomeScreen() {
  return (
    <div className="flex flex-col items-center justify-center min-h-full p-8 animate-fade-in">
      {/* Logo */}
      <div className="relative mb-8">
        <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center shadow-glow">
          <GraduationCap className="w-10 h-10 text-white" />
        </div>
        <div className="absolute -bottom-1 -right-1 w-8 h-8 rounded-xl bg-gradient-to-br from-accent-400 to-accent-500 flex items-center justify-center shadow-lg">
          <Bot className="w-4 h-4 text-white" />
        </div>
      </div>

      {/* Title */}
      <h1 className="text-2xl font-bold text-surface-900 font-display mb-2">
        ระบบบริการนักศึกษา
      </h1>
      <p className="text-surface-500 mb-8 text-center max-w-md">
        ถามได้ทุกเรื่องเกี่ยวกับการเรียน การลงทะเบียน ค่าเทอม และบริการต่างๆ ของมหาวิทยาลัย
      </p>

      {/* Feature cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full max-w-lg">
        {welcomeFeatures.map((feature) => (
          <div
            key={feature.title}
            className="flex items-start gap-3 p-4 rounded-xl bg-white border border-surface-100 shadow-soft hover:shadow-md hover:border-primary-200 transition-all duration-200 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-lg bg-primary-50 flex items-center justify-center flex-shrink-0 group-hover:bg-primary-100 transition-colors">
              <feature.icon className="w-5 h-5 text-primary-600" />
            </div>
            <div>
              <p className="font-medium text-surface-900 text-sm">{feature.title}</p>
              <p className="text-xs text-surface-500 mt-0.5">{feature.description}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Hint */}
      <p className="text-sm text-surface-400 mt-8">
        💡 ลองถามว่า &quot;วิธีลงทะเบียนเรียน&quot;
      </p>
    </div>
  );
}

export default ChatWindow;
