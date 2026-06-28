import React, { useState } from "react";
import { PythonScraperCode } from "../data.js";
import { Cpu, Copy, Check, FileCode, Play, Terminal, Layers, Database, ShieldCheck, HelpCircle } from "lucide-react";
import { motion } from "motion/react";

interface ScraperInfoProps {
  onTriggerScrape: () => void;
  isScraping: boolean;
  scrapeLogs: string[];
}

export default function ScraperInfo({ onTriggerScrape, isScraping, scrapeLogs }: ScraperInfoProps) {
  const [copied, setCopied] = useState(false);
  const [activeCodeTab, setActiveCodeTab] = useState("python");

  const handleCopy = () => {
    navigator.clipboard.writeText(PythonScraperCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-8" dir="rtl">
      {/* 1. قسم اقتراح الهيكلية التقنية (Bento Grid Architecture) */}
      <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-xs">
        <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full">
          خارطة الطريق والهيكلية التقنية المقترحة للإنتاج (Production Architecture)
        </span>
        <h2 className="text-xl font-bold text-gray-900 mt-2.5">
          الهندسة الفنية لـ "مركز المقاول الذكي 2026"
        </h2>
        <p className="text-xs text-gray-400 mt-1">
          اقتراح هيكلية فنية متكاملة ومستدامة تمكنكم من ربط اللوحات بقاعدة بيانات سحابية ومعالجة البيانات الضخمة بكفاءة وموثوقية عالية.
        </p>

        {/* شبكة البنتو الفنية */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-6 text-right">
          {/* الواجهة الأمامية */}
          <div className="bg-gray-50 p-5 rounded-2xl border border-gray-100 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="bg-blue-50 text-blue-600 p-2 rounded-xl w-10 h-10 flex items-center justify-center">
                <Layers className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-gray-900 text-sm">الواجهة الأمامية (Frontend App)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">
                استخدام إطار العمل <strong>Next.js 14+ (App Router)</strong> مع لغة <strong>TypeScript</strong> لبناء واجهة سريعة ومتوافقة مع محركات البحث (SEO). يتم تزيين الواجهات بـ <strong>Tailwind CSS</strong> للتحكم الكامل، مع مكتبة <strong>ShadcnUI</strong> لتقديم عناصر واجهة احترافية وموحدة.
              </p>
            </div>
            <div className="text-[10px] text-blue-700 font-bold bg-blue-50 px-2 py-0.5 rounded w-fit mt-4">
              React 19 + Tailwind v4
            </div>
          </div>

          {/* معالجة البيانات وبايثون */}
          <div className="bg-gray-50 p-5 rounded-2xl border border-gray-100 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="bg-emerald-50 text-emerald-600 p-2 rounded-xl w-10 h-10 flex items-center justify-center">
                <Cpu className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-gray-900 text-sm">خلفية النظام والمعالجة (Backend & AI)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">
                تخصيص خدمة <strong>FastAPI (Python)</strong> أو <strong>Node.js</strong> لإتاحة منافذ API سريعة جداً. تقوم خدمات بايثون بتشغيل محرك السحب التلقائي (Playwright/Celery) ومطابقة البيانات المجمعة، مع ربطها بـ <strong>Gemini API</strong> لتقديم التقارير الاستشارية اللحظية للمقاولين.
              </p>
            </div>
            <div className="text-[10px] text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded w-fit mt-4">
              FastAPI + Gemini 3.5 + Playwright
            </div>
          </div>

          {/* قاعدة البيانات والسحابة */}
          <div className="bg-gray-50 p-5 rounded-2xl border border-gray-100 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="bg-purple-50 text-purple-600 p-2 rounded-xl w-10 h-10 flex items-center justify-center">
                <Database className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-gray-900 text-sm">قاعدة البيانات السحابية (Database)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">
                ننصح بـ <strong>Supabase (PostgreSQL)</strong> أو <strong>Firebase (Firestore)</strong> لإدارة قواعد البيانات والتحقق من الهوية (Authentication). يتيح ذلك مزامنة لحظية (Realtime Subscriptions) لتحديث جداول الأسعار في لوحات تحكم المقاولين لحظة سحبها مباشرة دون الحاجة لتحديث الصفحة.
              </p>
            </div>
            <div className="text-[10px] text-purple-700 font-bold bg-purple-50 px-2 py-0.5 rounded w-fit mt-4">
              PostgreSQL Realtime + Firebase
            </div>
          </div>
        </div>
      </div>

      {/* 2. محاكي تشغيل محرك السحب اللحظي (Interactive Terminal Simulation) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* المحاكي الأيمن (الترمينال) */}
        <div className="lg:col-span-5 bg-gray-950 text-gray-200 p-5 rounded-2xl shadow-lg border border-gray-800 flex flex-col justify-between min-h-[380px] font-mono">
          <div>
            <div className="flex justify-between items-center border-b border-gray-800 pb-3 mb-4">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-rose-500"></span>
                <span className="w-3 h-3 rounded-full bg-amber-500"></span>
                <span className="w-3 h-3 rounded-full bg-emerald-500"></span>
                <span className="text-xs text-gray-500 mr-2 font-mono">playwright_scraper.py</span>
              </div>
              <span className="text-[10px] text-emerald-500 bg-emerald-950 px-2 py-0.5 rounded font-bold">محاكي آمن</span>
            </div>

            {/* أسطر لوج الترمينال */}
            <div className="space-y-1.5 text-xs overflow-y-auto max-h-[260px] pr-1 scrollbar-thin scrollbar-thumb-gray-800">
              {scrapeLogs.map((log, idx) => (
                <p key={idx} className={log.includes("ERROR") ? "text-rose-400" : log.includes("نجاح") || log.includes("تم") ? "text-emerald-400" : "text-gray-300"}>
                  {log}
                </p>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-gray-900 mt-4 flex items-center justify-between">
            <span className="text-[10px] text-gray-500">حالة الخادم: متصل ومنصت لـ cron-job</span>
            <button
              id="btn-trigger-simulator-scrape"
              onClick={onTriggerScrape}
              disabled={isScraping}
              className={`px-4 py-2 text-xs font-bold rounded-lg flex items-center gap-1.5 cursor-pointer transition-all ${
                isScraping
                  ? "bg-gray-800 text-gray-500 cursor-not-allowed"
                  : "bg-emerald-600 hover:bg-emerald-500 text-white"
              }`}
            >
              <Play className="w-3.5 h-3.5" />
              {isScraping ? "جاري التشغيل..." : "تشغيل المحاكي الآن"}
            </button>
          </div>
        </div>

        {/* مستعرض الأكواد الأيسر */}
        <div className="lg:col-span-7 bg-white p-5 rounded-2xl border border-gray-100 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center border-b border-gray-50 pb-3 mb-4">
              <div className="flex items-center gap-2">
                <FileCode className="w-5 h-5 text-emerald-600" />
                <h3 className="text-sm font-bold text-gray-900">كود سكريبت السحب الآلي (Python Scraper Code)</h3>
              </div>
              <button
                id="btn-copy-code"
                onClick={handleCopy}
                className="px-3 py-1.5 border border-gray-200 hover:bg-gray-50 text-gray-700 text-xs font-semibold rounded-lg flex items-center gap-1 cursor-pointer transition-all"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    تم النسخ!
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    نسخ الكود الكامل
                  </>
                )}
              </button>
            </div>

            {/* شرح توضيحي للسكريبت بالعربية */}
            <div className="bg-emerald-50/50 p-4 rounded-xl text-xs text-emerald-800 leading-relaxed mb-4">
              <p className="font-bold">💡 شرح معماري لمحرك جمع البيانات المكتوب:</p>
              <ul className="list-disc pr-4 mt-1.5 space-y-1">
                <li>يستخدم تقنية <strong>Asynchronous Playwright</strong> لتخطي الحماية وجدران الحماية بالمواقع الرسمية عبر محاكاة متصفح كامل.</li>
                <li>يجمع البيانات من جدول الأسعار، ويقوم بعملية <strong>Data Cleaning</strong> لتنظيف الفواصل والرموز غير الرقمية وتصحيحها.</li>
                <li>يحدد نسبة التغير ويصنف المواد تلقائياً (Categorization) ثم يحفظها في قاعدة البيانات لمطابقتها في الـ BOQ والملخص التنفيذي.</li>
              </ul>
            </div>

            {/* نافذة عرض الكود */}
            <div className="relative rounded-xl overflow-hidden border border-gray-100 bg-gray-50 text-left" style={{ direction: "ltr" }}>
              <pre className="p-4 text-[11px] font-mono text-gray-700 overflow-y-auto max-h-[220px] scrollbar-thin">
                <code>{PythonScraperCode}</code>
              </pre>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
