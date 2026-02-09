'use client';

import { useEffect, useState } from 'react';
import {
  GraduationCap,
  Menu,
  X,
  Settings,
  LogOut,
  User,
  ChevronDown,
} from 'lucide-react';
import { ChatWindow, ConversationList } from '@/components/chat';
import { useChat } from '@/hooks/useChat';
import { cn } from '@/lib/utils';

export default function ChatPage() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const {
    messages,
    conversations,
    currentConversationId,
    isSending,
    sendMessage,
    loadConversation,
    loadConversations,
    startNewConversation,
    deleteConversation,
    sendFeedback,
  } = useChat();

  useEffect(() => {
    loadConversations();
  }, [loadConversations]);

  // Close mobile menu on larger screens
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Sidebar - Desktop */}
      <aside
        className={cn(
          'hidden md:flex flex-col bg-white border-r border-surface-100 transition-all duration-300',
          sidebarOpen ? 'w-72' : 'w-0'
        )}
      >
        {sidebarOpen && (
          <ConversationList
            conversations={conversations}
            currentConversationId={currentConversationId}
            onSelect={loadConversation}
            onNew={startNewConversation}
            onDelete={deleteConversation}
          />
        )}
      </aside>

      {/* Mobile sidebar overlay */}
      {mobileMenuOpen && (
        <>
          <div
            className="fixed inset-0 bg-surface-900/50 backdrop-blur-sm z-40 md:hidden"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="fixed inset-y-0 left-0 w-72 bg-white z-50 md:hidden animate-slide-in-right">
            <ConversationList
              conversations={conversations}
              currentConversationId={currentConversationId}
              onSelect={(id) => {
                loadConversation(id);
                setMobileMenuOpen(false);
              }}
              onNew={() => {
                startNewConversation();
                setMobileMenuOpen(false);
              }}
              onDelete={deleteConversation}
            />
          </aside>
        </>
      )}

      {/* Main content */}
      <main className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="flex items-center justify-between px-4 py-3 bg-white/80 backdrop-blur-lg border-b border-surface-100">
          <div className="flex items-center gap-3">
            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="md:hidden p-2 -ml-2 text-surface-600 hover:bg-surface-100 rounded-lg transition-colors"
            >
              <Menu className="w-5 h-5" />
            </button>

            {/* Desktop sidebar toggle */}
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="hidden md:block p-2 -ml-2 text-surface-600 hover:bg-surface-100 rounded-lg transition-colors"
            >
              {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            {/* Logo */}
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center">
                <GraduationCap className="w-4 h-4 text-white" />
              </div>
              <div className="hidden sm:block">
                <h1 className="text-sm font-semibold text-surface-900 font-display">
                  ระบบบริการนักศึกษา
                </h1>
                <p className="text-xs text-surface-500">Student Service Chatbot</p>
              </div>
            </div>
          </div>

          {/* Right side - User menu */}
          <div className="relative">
            <button
              onClick={() => setUserMenuOpen(!userMenuOpen)}
              className="flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-surface-100 transition-colors"
            >
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center">
                <User className="w-4 h-4 text-white" />
              </div>
              <span className="hidden sm:block text-sm font-medium text-surface-700">
                นักศึกษา
              </span>
              <ChevronDown className="w-4 h-4 text-surface-400" />
            </button>

            {/* Dropdown menu */}
            {userMenuOpen && (
              <>
                <div
                  className="fixed inset-0 z-10"
                  onClick={() => setUserMenuOpen(false)}
                />
                <div className="absolute right-0 top-full mt-2 z-20 bg-white rounded-xl shadow-lg border border-surface-200 py-1 min-w-[180px] animate-slide-up">
                  <div className="px-4 py-3 border-b border-surface-100">
                    <p className="text-sm font-medium text-surface-900">สมชาย ใจดี</p>
                    <p className="text-xs text-surface-500">รหัส: 65012345</p>
                  </div>
                  <a
                    href="/admin"
                    className="flex items-center gap-3 px-4 py-2.5 text-sm text-surface-600 hover:bg-surface-50 transition-colors"
                  >
                    <Settings className="w-4 h-4" />
                    หน้า Admin
                  </a>
                  <button className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors">
                    <LogOut className="w-4 h-4" />
                    ออกจากระบบ
                  </button>
                </div>
              </>
            )}
          </div>
        </header>

        {/* Chat window */}
        <div className="flex-1 min-h-0">
          <ChatWindow
            messages={messages}
            isSending={isSending}
            onSend={sendMessage}
            onFeedback={sendFeedback}
          />
        </div>
      </main>
    </div>
  );
}
