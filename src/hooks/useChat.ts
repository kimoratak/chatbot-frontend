'use client';

import { useState, useCallback } from 'react';
import type { Message, Conversation, Source } from '@/types';
import { generateId } from '@/lib/utils';
import api from '@/lib/api';

interface UseChatOptions {
  conversationId?: string;
  onError?: (error: string) => void;
}

interface UseChatReturn {
  messages: Message[];
  conversations: Conversation[];
  currentConversationId: string | null;
  isLoading: boolean;
  isSending: boolean;
  error: string | null;
  sendMessage: (content: string) => Promise<void>;
  loadConversation: (conversationId: string) => Promise<void>;
  loadConversations: () => Promise<void>;
  startNewConversation: () => void;
  deleteConversation: (conversationId: string) => Promise<void>;
  sendFeedback: (messageId: string, feedback: 'positive' | 'negative') => Promise<void>;
  clearError: () => void;
}

// Mock data สำหรับ demo
const mockSources: Source[] = [
  {
    id: '1',
    documentId: 'doc1',
    documentName: 'ระเบียบการลงทะเบียนเรียน 2567.pdf',
    content: 'นักศึกษาสามารถลงทะเบียนเรียนผ่านระบบออนไลน์ได้ตั้งแต่วันที่...',
    pageNumber: 3,
    similarity: 0.92,
  },
  {
    id: '2',
    documentId: 'doc2',
    documentName: 'ประกาศปฏิทินการศึกษา.pdf',
    content: 'ช่วงเวลาการลงทะเบียนเรียนภาคเรียนที่ 1 ปีการศึกษา 2567...',
    pageNumber: 1,
    similarity: 0.87,
  },
];

const mockResponses: Record<string, string> = {
  default: `สวัสดีครับ! ผมเป็นผู้ช่วยตอบคำถามบริการนักศึกษา ยินดีช่วยเหลือครับ 

คุณสามารถสอบถามเกี่ยวกับ:
- การลงทะเบียนเรียน
- ค่าเทอมและการชำระเงิน
- ทุนการศึกษา
- ตารางเรียนและตารางสอบ
- และอื่นๆ

มีอะไรให้ช่วยครับ?`,
  
  register: `การลงทะเบียนเรียนสามารถทำได้ผ่านระบบ REG ของมหาวิทยาลัย โดยมีขั้นตอนดังนี้:

1. **เข้าสู่ระบบ** - ใช้รหัสนักศึกษาและรหัสผ่านเข้าระบบ reg.university.ac.th
2. **เลือกรายวิชา** - ค้นหาและเลือกวิชาที่ต้องการลงทะเบียน
3. **ตรวจสอบตารางเรียน** - ตรวจสอบว่าเวลาเรียนไม่ซ้อนทับกัน
4. **ยืนยันการลงทะเบียน** - กดยืนยันและพิมพ์ใบลงทะเบียน
5. **ชำระเงิน** - ชำระค่าเทอมภายในระยะเวลาที่กำหนด

หมายเหตุ: ระบบเปิดให้ลงทะเบียนตั้งแต่วันที่ 15-30 ของเดือนก่อนเปิดภาคเรียน`,

  fee: `ค่าเทอมสำหรับปีการศึกษา 2567 มีรายละเอียดดังนี้:

**คณะวิศวกรรมศาสตร์**
- ภาคปกติ: 21,000 บาท/เทอม
- ภาคพิเศษ: 35,000 บาท/เทอม

**คณะบริหารธุรกิจ**
- ภาคปกติ: 18,000 บาท/เทอม
- ภาคพิเศษ: 30,000 บาท/เทอม

สามารถผ่อนชำระได้ 2 งวด โดยงวดแรกชำระไม่น้อยกว่า 50% ของค่าเทอมทั้งหมด`,

  scholarship: `มหาวิทยาลัยมีทุนการศึกษาหลายประเภท:

1. **ทุนเรียนดี** - สำหรับนักศึกษาที่มีผลการเรียน GPA 3.50 ขึ้นไป
2. **ทุนขาดแคลน** - สำหรับนักศึกษาที่ครอบครัวมีรายได้น้อย
3. **ทุนกิจกรรม** - สำหรับนักศึกษาที่มีผลงานด้านกิจกรรม
4. **ทุนกีฬา** - สำหรับนักเรียนที่มีความสามารถด้านกีฬา

กำหนดยื่นขอทุน: ภายในวันที่ 30 มิถุนายน ของทุกปี
สอบถามเพิ่มเติม: กองกิจการนักศึกษา ชั้น 2 อาคารกิจกรรม`,
};

function getMockResponse(content: string): string {
  const lowerContent = content.toLowerCase();
  
  if (lowerContent.includes('ลงทะเบียน') || lowerContent.includes('register')) {
    return mockResponses.register;
  }
  if (lowerContent.includes('ค่าเทอม') || lowerContent.includes('ค่าเรียน') || lowerContent.includes('fee')) {
    return mockResponses.fee;
  }
  if (lowerContent.includes('ทุน') || lowerContent.includes('scholarship')) {
    return mockResponses.scholarship;
  }
  
  return mockResponses.default;
}

export function useChat(options: UseChatOptions = {}): UseChatReturn {
  const [messages, setMessages] = useState<Message[]>([]);
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [currentConversationId, setCurrentConversationId] = useState<string | null>(
    options.conversationId || null
  );
  const [isLoading, setIsLoading] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const clearError = useCallback(() => setError(null), []);

  const loadConversations = useCallback(async () => {
    setIsLoading(true);
    try {
      const response = await api.getConversations();
      if (response.success && response.data) {
        setConversations(response.data);
      }
    } catch (err) {
      // For demo, use mock data
      setConversations([
        {
          id: '1',
          userId: 'user1',
          title: 'การลงทะเบียนเรียน',
          lastMessage: 'ขอบคุณครับ',
          messageCount: 5,
          createdAt: new Date(Date.now() - 86400000).toISOString(),
          updatedAt: new Date(Date.now() - 86400000).toISOString(),
        },
        {
          id: '2',
          userId: 'user1',
          title: 'สอบถามค่าเทอม',
          lastMessage: 'ค่าเทอมเท่าไหร่ครับ',
          messageCount: 3,
          createdAt: new Date(Date.now() - 172800000).toISOString(),
          updatedAt: new Date(Date.now() - 172800000).toISOString(),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const loadConversation = useCallback(async (conversationId: string) => {
    setIsLoading(true);
    setCurrentConversationId(conversationId);
    try {
      const response = await api.getConversation(conversationId);
      if (response.success && response.data) {
        setMessages(response.data.messages);
      }
    } catch (err) {
      setError('ไม่สามารถโหลดการสนทนาได้');
      options.onError?.('ไม่สามารถโหลดการสนทนาได้');
    } finally {
      setIsLoading(false);
    }
  }, [options]);

  const startNewConversation = useCallback(() => {
    setCurrentConversationId(null);
    setMessages([]);
    setError(null);
  }, []);

  const sendMessage = useCallback(async (content: string) => {
    if (!content.trim() || isSending) return;

    setIsSending(true);
    setError(null);

    // Add user message immediately
    const userMessage: Message = {
      id: generateId(),
      conversationId: currentConversationId || 'new',
      role: 'user',
      content: content.trim(),
      createdAt: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, userMessage]);

    try {
      // Try API first
      const response = await api.sendMessage({
        message: content,
        conversationId: currentConversationId || undefined,
      });

      if (response.success && response.data) {
        setMessages((prev) => [...prev, response.data!.message]);
        if (!currentConversationId) {
          setCurrentConversationId(response.data.conversationId);
        }
      } else {
        throw new Error('API not available');
      }
    } catch {
      // Use mock response for demo
      await new Promise((resolve) => setTimeout(resolve, 1000 + Math.random() * 1000));

      const botMessage: Message = {
        id: generateId(),
        conversationId: currentConversationId || 'new',
        role: 'assistant',
        content: getMockResponse(content),
        sources: content.toLowerCase().includes('ลงทะเบียน') ? mockSources : undefined,
        createdAt: new Date().toISOString(),
      };

      setMessages((prev) => [...prev, botMessage]);

      if (!currentConversationId) {
        const newConvId = generateId();
        setCurrentConversationId(newConvId);
        setConversations((prev) => [
          {
            id: newConvId,
            userId: 'user1',
            title: content.slice(0, 30) + (content.length > 30 ? '...' : ''),
            lastMessage: content,
            messageCount: 2,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          },
          ...prev,
        ]);
      }
    } finally {
      setIsSending(false);
    }
  }, [currentConversationId, isSending]);

  const deleteConversation = useCallback(async (conversationId: string) => {
    try {
      await api.deleteConversation(conversationId);
      setConversations((prev) => prev.filter((c) => c.id !== conversationId));
      if (currentConversationId === conversationId) {
        startNewConversation();
      }
    } catch {
      // Remove from local state anyway for demo
      setConversations((prev) => prev.filter((c) => c.id !== conversationId));
    }
  }, [currentConversationId, startNewConversation]);

  const sendFeedback = useCallback(async (messageId: string, feedback: 'positive' | 'negative') => {
    try {
      await api.sendFeedback(messageId, feedback);
      setMessages((prev) =>
        prev.map((m) => (m.id === messageId ? { ...m, feedback } : m))
      );
    } catch {
      // Update local state anyway for demo
      setMessages((prev) =>
        prev.map((m) => (m.id === messageId ? { ...m, feedback } : m))
      );
    }
  }, []);

  return {
    messages,
    conversations,
    currentConversationId,
    isLoading,
    isSending,
    error,
    sendMessage,
    loadConversation,
    loadConversations,
    startNewConversation,
    deleteConversation,
    sendFeedback,
    clearError,
  };
}

export default useChat;
