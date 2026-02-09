'use client';

import { useState } from 'react';
import { Save, RefreshCw, Database, Cpu, FileText, Sliders } from 'lucide-react';
import { Button, Input } from '@/components/ui';

export default function SettingsPage() {
  const [settings, setSettings] = useState({
    // RAG Settings
    chunkSize: 500,
    chunkOverlap: 50,
    topK: 5,
    similarityThreshold: 0.7,
    
    // LLM Settings
    ollamaUrl: 'http://localhost:11434',
    modelName: 'llama3.1',
    temperature: 0.7,
    maxTokens: 2048,
    
    // System Prompt
    systemPrompt: `คุณเป็นผู้ช่วยตอบคำถามบริการนักศึกษาของมหาวิทยาลัย 
ตอบคำถามโดยใช้ข้อมูลจากเอกสารที่ให้มาเท่านั้น
หากไม่มีข้อมูลในเอกสาร ให้แจ้งว่าไม่พบข้อมูลและแนะนำให้ติดต่อเจ้าหน้าที่
ตอบเป็นภาษาไทยที่สุภาพและเข้าใจง่าย`,
  });

  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async () => {
    setIsSaving(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSaving(false);
    alert('บันทึกการตั้งค่าเรียบร้อย');
  };

  return (
    <div className="p-6 lg:p-8 space-y-6 max-w-4xl">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-surface-900 font-display">
            ตั้งค่าระบบ
          </h1>
          <p className="text-surface-500 mt-1">
            กำหนดค่าพารามิเตอร์ต่างๆ ของระบบ RAG
          </p>
        </div>
        <Button onClick={handleSave} isLoading={isSaving}>
          <Save className="w-4 h-4" />
          บันทึก
        </Button>
      </div>

      {/* RAG Settings */}
      <div className="bg-white rounded-2xl border border-surface-100 shadow-soft overflow-hidden">
        <div className="flex items-center gap-3 px-6 py-4 border-b border-surface-100 bg-surface-50">
          <div className="w-10 h-10 rounded-xl bg-primary-100 flex items-center justify-center">
            <FileText className="w-5 h-5 text-primary-600" />
          </div>
          <div>
            <h2 className="font-semibold text-surface-900">RAG Settings</h2>
            <p className="text-sm text-surface-500">
              การตั้งค่า Retrieval-Augmented Generation
            </p>
          </div>
        </div>

        <div className="p-6 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <Input
              label="Chunk Size"
              type="number"
              value={settings.chunkSize}
              onChange={(e) =>
                setSettings({ ...settings, chunkSize: Number(e.target.value) })
              }
              hint="จำนวนตัวอักษรต่อ chunk"
            />
            <Input
              label="Chunk Overlap"
              type="number"
              value={settings.chunkOverlap}
              onChange={(e) =>
                setSettings({ ...settings, chunkOverlap: Number(e.target.value) })
              }
              hint="ตัวอักษรที่ซ้อนทับระหว่าง chunks"
            />
            <Input
              label="Top K Results"
              type="number"
              value={settings.topK}
              onChange={(e) =>
                setSettings({ ...settings, topK: Number(e.target.value) })
              }
              hint="จำนวน chunks ที่ดึงมาใช้"
            />
            <div>
              <label className="block text-sm font-medium text-surface-700 mb-1.5">
                Similarity Threshold
              </label>
              <div className="flex items-center gap-4">
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={settings.similarityThreshold}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      similarityThreshold: Number(e.target.value),
                    })
                  }
                  className="flex-1 h-2 bg-surface-200 rounded-lg appearance-none cursor-pointer accent-primary-500"
                />
                <span className="text-sm font-medium text-surface-700 w-12 text-right">
                  {settings.similarityThreshold}
                </span>
              </div>
              <p className="text-xs text-surface-500 mt-1.5">
                ค่าความคล้ายคลึงขั้นต่ำสำหรับการดึงข้อมูล
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* LLM Settings */}
      <div className="bg-white rounded-2xl border border-surface-100 shadow-soft overflow-hidden">
        <div className="flex items-center gap-3 px-6 py-4 border-b border-surface-100 bg-surface-50">
          <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center">
            <Cpu className="w-5 h-5 text-emerald-600" />
          </div>
          <div>
            <h2 className="font-semibold text-surface-900">LLM Settings</h2>
            <p className="text-sm text-surface-500">
              การตั้งค่า Ollama และโมเดล Llama
            </p>
          </div>
        </div>

        <div className="p-6 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <Input
              label="Ollama URL"
              value={settings.ollamaUrl}
              onChange={(e) =>
                setSettings({ ...settings, ollamaUrl: e.target.value })
              }
              hint="URL ของ Ollama server"
            />
            <Input
              label="Model Name"
              value={settings.modelName}
              onChange={(e) =>
                setSettings({ ...settings, modelName: e.target.value })
              }
              hint="ชื่อโมเดลที่ใช้"
            />
            <div>
              <label className="block text-sm font-medium text-surface-700 mb-1.5">
                Temperature
              </label>
              <div className="flex items-center gap-4">
                <input
                  type="range"
                  min="0"
                  max="2"
                  step="0.1"
                  value={settings.temperature}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      temperature: Number(e.target.value),
                    })
                  }
                  className="flex-1 h-2 bg-surface-200 rounded-lg appearance-none cursor-pointer accent-primary-500"
                />
                <span className="text-sm font-medium text-surface-700 w-12 text-right">
                  {settings.temperature}
                </span>
              </div>
              <p className="text-xs text-surface-500 mt-1.5">
                ค่าต่ำ = ตอบตรงประเด็น, ค่าสูง = ตอบสร้างสรรค์
              </p>
            </div>
            <Input
              label="Max Tokens"
              type="number"
              value={settings.maxTokens}
              onChange={(e) =>
                setSettings({ ...settings, maxTokens: Number(e.target.value) })
              }
              hint="จำนวน tokens สูงสุดในการตอบ"
            />
          </div>

          {/* Test connection button */}
          <div className="flex items-center gap-3">
            <Button variant="secondary" size="sm">
              <RefreshCw className="w-4 h-4" />
              ทดสอบการเชื่อมต่อ
            </Button>
            <span className="text-sm text-emerald-600">✓ เชื่อมต่อสำเร็จ</span>
          </div>
        </div>
      </div>

      {/* System Prompt */}
      <div className="bg-white rounded-2xl border border-surface-100 shadow-soft overflow-hidden">
        <div className="flex items-center gap-3 px-6 py-4 border-b border-surface-100 bg-surface-50">
          <div className="w-10 h-10 rounded-xl bg-violet-100 flex items-center justify-center">
            <Sliders className="w-5 h-5 text-violet-600" />
          </div>
          <div>
            <h2 className="font-semibold text-surface-900">System Prompt</h2>
            <p className="text-sm text-surface-500">
              คำสั่งหลักสำหรับ AI ในการตอบคำถาม
            </p>
          </div>
        </div>

        <div className="p-6">
          <textarea
            value={settings.systemPrompt}
            onChange={(e) =>
              setSettings({ ...settings, systemPrompt: e.target.value })
            }
            rows={8}
            className="w-full px-4 py-3 rounded-xl border border-surface-200 bg-white text-surface-900 placeholder:text-surface-400 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-400 transition-all resize-none font-mono text-sm"
          />
          <p className="text-xs text-surface-500 mt-2">
            Prompt นี้จะถูกใช้เป็นคำสั่งหลักในทุกการสนทนา
          </p>
        </div>
      </div>

      {/* Database Info */}
      <div className="bg-white rounded-2xl border border-surface-100 shadow-soft overflow-hidden">
        <div className="flex items-center gap-3 px-6 py-4 border-b border-surface-100 bg-surface-50">
          <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center">
            <Database className="w-5 h-5 text-amber-600" />
          </div>
          <div>
            <h2 className="font-semibold text-surface-900">Database Info</h2>
            <p className="text-sm text-surface-500">ข้อมูล Vector Database</p>
          </div>
        </div>

        <div className="p-6">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="text-center p-4 rounded-xl bg-surface-50">
              <p className="text-2xl font-bold text-surface-900">12</p>
              <p className="text-sm text-surface-500">เอกสาร</p>
            </div>
            <div className="text-center p-4 rounded-xl bg-surface-50">
              <p className="text-2xl font-bold text-surface-900">1,234</p>
              <p className="text-sm text-surface-500">Chunks</p>
            </div>
            <div className="text-center p-4 rounded-xl bg-surface-50">
              <p className="text-2xl font-bold text-surface-900">4096</p>
              <p className="text-sm text-surface-500">Embedding Dim</p>
            </div>
            <div className="text-center p-4 rounded-xl bg-surface-50">
              <p className="text-2xl font-bold text-surface-900">45MB</p>
              <p className="text-sm text-surface-500">ขนาด DB</p>
            </div>
          </div>

          <div className="flex items-center gap-3 mt-4">
            <Button variant="secondary" size="sm">
              <RefreshCw className="w-4 h-4" />
              Rebuild Index
            </Button>
            <span className="text-xs text-surface-500">
              อัพเดทล่าสุด: 23 ม.ค. 2568 14:30
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
