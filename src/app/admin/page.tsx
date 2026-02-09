'use client';

import {
  MessageSquare,
  Users,
  FileText,
  CheckCircle,
  TrendingUp,
  Clock,
  AlertCircle,
  ArrowRight,
} from 'lucide-react';
import { StatsCard } from '@/components/admin';
import { cn } from '@/lib/utils';

// Mock data
const stats = {
  totalQueries: 1234,
  totalUsers: 456,
  totalDocuments: 12,
  answerRate: 89,
  queriesChange: 12,
  usersChange: 8,
};

const recentQueries = [
  { query: 'วิธีลงทะเบียนเรียนออนไลน์', count: 45, answered: true },
  { query: 'ค่าเทอมปีการศึกษา 2568', count: 38, answered: true },
  { query: 'ทุนการศึกษาสำหรับนักศึกษาใหม่', count: 32, answered: true },
  { query: 'ตารางสอบกลางภาค', count: 28, answered: true },
  { query: 'หอพักมหาวิทยาลัย', count: 25, answered: false },
];

const unansweredQueries = [
  { query: 'ค่าหอพักเท่าไหร่', count: 15 },
  { query: 'สมัครทุน กยศ ยังไง', count: 12 },
  { query: 'เปิดเทอมวันไหน', count: 8 },
];

const chartData = [
  { day: 'จ', value: 45 },
  { day: 'อ', value: 62 },
  { day: 'พ', value: 58 },
  { day: 'พฤ', value: 71 },
  { day: 'ศ', value: 89 },
  { day: 'ส', value: 34 },
  { day: 'อา', value: 28 },
];

const maxChartValue = Math.max(...chartData.map((d) => d.value));

export default function AdminDashboard() {
  return (
    <div className="p-6 lg:p-8 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-surface-900 font-display">Dashboard</h1>
        <p className="text-surface-500 mt-1">ภาพรวมการใช้งานระบบ</p>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard
          title="คำถามทั้งหมด"
          value={stats.totalQueries}
          change={stats.queriesChange}
          icon={MessageSquare}
          iconColor="text-primary-600"
          iconBgColor="bg-primary-100"
        />
        <StatsCard
          title="ผู้ใช้งาน"
          value={stats.totalUsers}
          change={stats.usersChange}
          icon={Users}
          iconColor="text-emerald-600"
          iconBgColor="bg-emerald-100"
        />
        <StatsCard
          title="อัตราตอบได้"
          value={`${stats.answerRate}%`}
          icon={CheckCircle}
          iconColor="text-amber-600"
          iconBgColor="bg-amber-100"
        />
        <StatsCard
          title="เอกสารทั้งหมด"
          value={stats.totalDocuments}
          icon={FileText}
          iconColor="text-violet-600"
          iconBgColor="bg-violet-100"
        />
      </div>

      {/* Charts and lists */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chart */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-surface-100 p-6 shadow-soft">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-semibold text-surface-900 font-display">
                การใช้งานรายวัน
              </h2>
              <p className="text-sm text-surface-500">7 วันที่ผ่านมา</p>
            </div>
            <div className="flex items-center gap-2 text-emerald-600">
              <TrendingUp className="w-4 h-4" />
              <span className="text-sm font-medium">+12%</span>
            </div>
          </div>

          {/* Simple bar chart */}
          <div className="flex items-end justify-between gap-2 h-48">
            {chartData.map((item, i) => (
              <div key={item.day} className="flex-1 flex flex-col items-center gap-2">
                <div className="w-full flex flex-col items-center justify-end h-40">
                  <span className="text-xs text-surface-500 mb-1">{item.value}</span>
                  <div
                    className={cn(
                      'w-full max-w-[40px] rounded-t-lg transition-all duration-500',
                      i === chartData.length - 3
                        ? 'bg-gradient-to-t from-primary-500 to-primary-400'
                        : 'bg-surface-200'
                    )}
                    style={{
                      height: `${(item.value / maxChartValue) * 100}%`,
                      animationDelay: `${i * 100}ms`,
                    }}
                  />
                </div>
                <span className="text-xs text-surface-500">{item.day}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Popular queries */}
        <div className="bg-white rounded-2xl border border-surface-100 p-6 shadow-soft">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-surface-900 font-display">
              คำถามยอดนิยม
            </h2>
            <button className="text-sm text-primary-500 hover:text-primary-600 flex items-center gap-1">
              ดูทั้งหมด
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-3">
            {recentQueries.map((item, i) => (
              <div
                key={i}
                className="flex items-center gap-3 p-3 rounded-xl hover:bg-surface-50 transition-colors"
              >
                <div
                  className={cn(
                    'w-8 h-8 rounded-lg flex items-center justify-center text-sm font-medium',
                    i < 3
                      ? 'bg-primary-100 text-primary-600'
                      : 'bg-surface-100 text-surface-500'
                  )}
                >
                  {i + 1}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-surface-800 truncate">{item.query}</p>
                  <p className="text-xs text-surface-400">{item.count} ครั้ง</p>
                </div>
                {item.answered ? (
                  <CheckCircle className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                ) : (
                  <AlertCircle className="w-4 h-4 text-amber-500 flex-shrink-0" />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Unanswered queries */}
      <div className="bg-white rounded-2xl border border-surface-100 p-6 shadow-soft">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center">
              <AlertCircle className="w-5 h-5 text-amber-600" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-surface-900 font-display">
                คำถามที่ยังตอบไม่ได้
              </h2>
              <p className="text-sm text-surface-500">
                ควรเพิ่มเอกสารหรือข้อมูลเพื่อตอบคำถามเหล่านี้
              </p>
            </div>
          </div>
          <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-700 text-sm font-medium">
            {unansweredQueries.length} รายการ
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {unansweredQueries.map((item, i) => (
            <div
              key={i}
              className="p-4 rounded-xl border border-surface-200 hover:border-primary-300 hover:shadow-soft transition-all cursor-pointer"
            >
              <div className="flex items-start justify-between mb-2">
                <p className="text-sm font-medium text-surface-800">{item.query}</p>
                <Clock className="w-4 h-4 text-surface-400 flex-shrink-0" />
              </div>
              <p className="text-xs text-surface-500">ถูกถาม {item.count} ครั้ง</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
