"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  FileText,
  FolderOpen,
  MessageSquare,
  Settings,
  GraduationCap,
  ChevronLeft,
  ChevronRight,
  Bot,
  HelpCircle,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface AdminSidebarProps {
  collapsed?: boolean;
  onToggle?: () => void;
}

const menuItems = [
  {
    title: "Dashboard",
    href: "/admin",
    icon: LayoutDashboard,
  },
  {
    title: "จัดการเอกสาร",
    href: "/admin/documents",
    icon: FileText,
  },
  {
    title: 'หมวดหมู่',
    href: '/admin/categories',
    icon: FolderOpen,
  },
  {
    title: 'FAQ (คำถามที่พบบ่อย)', // เพิ่มเมนู FAQ
    href: '/admin/FAQ',
    icon: HelpCircle,
  },
  {
    title: "คำถามที่ยังไม่สามารถตอบได้",
    href: "/admin/unanswered",
    icon: MessageSquare,
  },
  // {
  //   title: "ตั้งค่าระบบ",
  //   href: "/admin/settings",
  //   icon: Settings,
  // },
];

export function AdminSidebar({
  collapsed = false,
  onToggle,
}: AdminSidebarProps) {
  const pathname = usePathname();

  return (
    <aside
      className={cn(
        "flex flex-col bg-surface-900 text-white transition-all duration-300",
        collapsed ? "w-20" : "w-64",
      )}
    >
      {/* Header / Toggle Area - เปลี่ยนเป็น Button และย้าย onToggle มาที่นี่ */}
      <button
        onClick={onToggle}
        className={cn(
          "flex items-center gap-3 px-4 py-5 border-b border-surface-700 w-full",
          "hover:bg-surface-800 transition-colors group outline-none",
        )}
        title={collapsed ? "ขยายเมนู" : "ย่อเมนู"}
      >
        <div className="relative flex-shrink-0">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center">
            <GraduationCap className="w-5 h-5 text-white" />
          </div>
          <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-md bg-accent-500 flex items-center justify-center">
            <Bot className="w-3 h-3 text-white" />
          </div>
        </div>

        {!collapsed && (
          <>
            <div className="min-w-0 flex-1 text-left ml-1">
              <h1 className="text-sm font-semibold truncate">
                Student Service
              </h1>
              <p className="text-xs text-surface-400">Admin Panel</p>
            </div>
            {/* ไอคอนลูกศรเล็กๆ แสดงสถานะการย่อ/ขยาย */}
            <ChevronLeft className="w-4 h-4 text-surface-500 group-hover:text-white transition-colors" />
          </>
        )}
      </button>

      {/* Navigation */}
      <nav className="flex-1 p-3 space-y-1">
        {menuItems.map((item) => {
          const isActive =
            pathname === item.href ||
            (item.href !== "/admin" && pathname.startsWith(item.href));

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200",
                isActive
                  ? "bg-primary-500/20 text-primary-400"
                  : "text-surface-400 hover:bg-surface-800 hover:text-white",
              )}
            >
              <item.icon className="w-5 h-5 flex-shrink-0" />
              {!collapsed && (
                <span className="text-sm font-medium">{item.title}</span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* ลบส่วน Collapse button เดิมออกแล้ว */}

      {/* Back to chat */}
      <div className="p-3 border-t border-surface-700">
        <Link
          href="/chat"
          className={cn(
            "flex items-center gap-3 px-3 py-2.5 rounded-xl",
            "text-surface-400 hover:bg-surface-800 hover:text-white transition-colors",
          )}
        >
          <MessageSquare className="w-5 h-5 flex-shrink-0" />
          {!collapsed && <span className="text-sm">กลับหน้าแชท</span>}
        </Link>
      </div>
    </aside>
  );
}

export default AdminSidebar;
