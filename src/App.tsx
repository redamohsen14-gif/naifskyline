/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import Header from "./components/Header.tsx";
import Dashboard from "./components/Dashboard.tsx";
import BOQEstimator from "./components/BOQEstimator.tsx";
import PDFReportGenerator from "./components/PDFReportGenerator.tsx";
import AISummary from "./components/AISummary.tsx";
import ScraperInfo from "./components/ScraperInfo.tsx";
import { SaudiMaterialsData, MaterialItem } from "./data.ts";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, HelpCircle, ArrowUpRight, TrendingDown, Info } from "lucide-react";

export default function App() {
  const [activeTab, setActiveTab] = useState<string>("dashboard");
  const [materials, setMaterials] = useState<MaterialItem[]>(SaudiMaterialsData);
  const [isScraping, setIsScraping] = useState<boolean>(false);
  const [scrapeLogs, setScrapeLogs] = useState<string[]>([
    "خادم محرك السحب متصل بقاعدة بيانات PostgreSQL...",
    "في انتظار تفعيل السحب اللحظي التلقائي أو اليدوي...",
  ]);

  // دالة لمحاكاة سحب البيانات الآلي وتدفق اللوغات في الطرفية (Terminal)
  const handleSimulateScrape = async () => {
    if (isScraping) return;
    setIsScraping(true);
    setScrapeLogs([]);

    const addLog = (msg: string, delay: number) => {
      return new Promise<void>((resolve) => {
        setTimeout(() => {
          setScrapeLogs((prev) => [...prev, `[${new Date().toLocaleTimeString("ar-SA")}] ${msg}`]);
          resolve();
        }, delay);
      });
    };

    await addLog("البدء في استدعاء سكريبت السحب playwright_scraper.py...", 100);
    await addLog("جاري تشغيل محاكاة متصفح كروميوم بدون واجهة (Headless Chromium)...", 800);
    await addLog("جاري الاتصال بـ: https://sca.sa/ar/materials-index (الهيئة السعودية للمقاولين)...", 1000);
    await addLog("تم الاتصال بنجاح. جاري قراءة جدول الأسعار الوطني المعياري لعام 2026...", 900);
    await addLog("تم سحب البيانات الخام! جاري تنظيف وتصنيف البيانات (Data Cleaning & Validation)...", 1100);
    await addLog("مطابقة البيانات: تصفية القيم الشاذة، وإزالة الرموز والحروف المكررة...", 700);

    try {
      // إرسال طلب تفعيل المحاكاة والتذبذب للسيرفر
      const res = await fetch("/api/trigger-scrape", { method: "POST" });
      const result = await res.json();

      if (result.success) {
        setMaterials(result.data);
        await addLog(`تم العثور على 10 بنود وتحديث أسعارها بنسب تذبذب بين -2% و +2%.`, 500);
        await addLog("تم تخزين البيانات المحدثة بنجاح في جدول الأسعار المؤتمن.", 600);
        await addLog("بث التحديث لجميع جداول لوحات تحكم المقاولين المفتوحة (Realtime Broadcast)...", 600);
        await addLog("✓ تم الانتهاء من عملية التحديث اللحظي بنجاح تام!", 400);
      } else {
        await addLog("ERROR: فشل استجابة الخادم أثناء حفظ البيانات المحدثة.", 500);
      }
    } catch (error) {
      await addLog("ERROR: فشل الاتصال بخادم السحب الخلفي. جاري الرجوع لقاعدة البيانات المحلية.", 500);
    } finally {
      setIsScraping(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50/50 pb-16 selection:bg-emerald-500 selection:text-white" dir="rtl">
      {/* 1. الهيدر والتبويبات */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onSimulateScrape={handleSimulateScrape}
        isScraping={isScraping}
      />

      {/* 2. شريط الطوارئ والتنبيهات المباشرة */}
      <div className="bg-emerald-600 text-white py-2.5 px-4 text-xs font-bold font-sans flex justify-between items-center shadow-xs">
        <div className="max-w-7xl mx-auto w-full flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex items-center gap-2">
            <span className="bg-white/20 px-2 py-0.5 rounded-sm animate-pulse text-[10px]">مباشر</span>
            <span>مؤشرات أسعار البناء والمصنعيات في المملكة العربية السعودية لشهر يونيو 2026 ممتثلة لرؤية 2030</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="hidden md:inline font-mono">سعر حديد التسليح اليوم: 2,850 ر.س / طن</span>
            <span className="hidden lg:inline font-mono">الخرسانة الجاهزة: 215 ر.س / م³</span>
          </div>
        </div>
      </div>

      {/* 3. حاوية المحتوى الرئيسي للتبويبات */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.2 }}
          >
            {activeTab === "dashboard" && <Dashboard materials={materials} />}
            {activeTab === "boq" && <BOQEstimator materials={materials} />}
            {activeTab === "reports" && <PDFReportGenerator materials={materials} />}
            {activeTab === "ai" && <AISummary />}
            {activeTab === "scraper" && (
              <ScraperInfo
                onTriggerScrape={handleSimulateScrape}
                isScraping={isScraping}
                scrapeLogs={scrapeLogs}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* 4. معلومات إضافية تحتوية حول المنصة للتوضيح السلس للمستخدم */}
      <footer className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 border-t border-gray-100 pt-8 text-center text-xs text-gray-400 font-sans space-y-2">
        <p className="font-semibold text-gray-500">مركز المقاول الذكي 2026 - جميع الحقوق محفوظة لقطاع المقاولات والإنشاءات السعودي</p>
        <p>نظام ذكي متكامل مصمم خصيصاً لمساعدة شركات الإنشاءات والمقاولين في إدارة التدفقات المالية والمشتريات بدقة استرشادية متكاملة.</p>
      </footer>
    </div>
  );
}

