import React, { useState } from "react";
import { Sparkles, Cpu, Send, RefreshCw, Check, ArrowLeft, Loader2, Award, Calendar } from "lucide-react";
import { motion } from "motion/react";

export default function AISummary() {
  const [summary, setSummary] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loadingStep, setLoadingStep] = useState(0);

  const loadingSteps = [
    "جاري قراءة مؤشرات السوق السعودي والأسعار اللحظية...",
    "جاري قياس تذبذب الأسعار والانحرافات التراكمية...",
    "جاري استدعاء نموذج المستشار الذكي (Gemini 3.5)...",
    "جاري صياغة التوصيات المالية المناسبة وتوفير الفرص...",
    "تجهيز التقرير التنفيذي لشركتكم الموقرة..."
  ];

  // دالة لتوليد الملخص باستدعاء سيرفر الـ API الخلفي الآمن
  const handleGenerateSummary = async () => {
    setLoading(true);
    setError(null);
    setSummary(null);
    setLoadingStep(0);

    // تحديث رسائل التحميل ببطء لرفع مستوى تجربة المستخدم
    const stepInterval = setInterval(() => {
      setLoadingStep((prev) => (prev < loadingSteps.length - 1 ? prev + 1 : prev));
    }, 1500);

    try {
      const response = await fetch("/api/summary", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
      });

      const result = await response.json();

      if (result.success) {
        setSummary(result.summary);
      } else {
        setError(result.error || "حدث خطأ غير متوقع أثناء استدعاء الذكاء الاصطناعي.");
      }
    } catch (err: any) {
      console.error(err);
      setError("فشل الاتصال بالخادم. يرجى التأكد من تشغيل خادم التطبيق وتعيين مفتاح GEMINI_API_KEY.");
    } finally {
      clearInterval(stepInterval);
      setLoading(false);
    }
  };

  // مفسر مخصص وبسيط للـ Markdown لجعل النصوص والتقاط القوائم في غاية الجمال والدقة دون اعتماد مكتبات خارجية غير متوافقة مع React 19
  const parseMarkdownToJsx = (text: string) => {
    const lines = text.split("\n");
    return lines.map((line, idx) => {
      let trimmed = line.trim();

      // معالجة العناوين الرئيسية
      if (trimmed.startsWith("###")) {
        return (
          <h4 key={idx} className="text-base font-bold text-emerald-800 mt-6 mb-2 border-r-4 border-emerald-600 pr-3 font-sans">
            {trimmed.replace("###", "").replace(/\*\*/g, "").trim()}
          </h4>
        );
      }
      if (trimmed.startsWith("##")) {
        return (
          <h3 key={idx} className="text-lg font-bold text-gray-950 mt-8 mb-3 pb-1 border-b border-gray-100 font-sans">
            {trimmed.replace("##", "").replace(/\*\*/g, "").trim()}
          </h3>
        );
      }
      if (trimmed.startsWith("#")) {
        return (
          <h2 key={idx} className="text-xl font-black text-gray-950 mt-10 mb-4 pb-2 border-b-2 border-emerald-100 font-sans">
            {trimmed.replace("#", "").replace(/\*\*/g, "").trim()}
          </h2>
        );
      }

      // معالجة نقاط القوائم المنسدلة
      if (trimmed.startsWith("-") || trimmed.startsWith("*")) {
        const content = trimmed.substring(1).trim();
        return (
          <li key={idx} className="list-none flex items-start gap-2.5 my-2.5 text-gray-700 leading-relaxed text-sm">
            <span className="bg-emerald-100 text-emerald-800 w-5 h-5 rounded-full flex items-center justify-center shrink-0 text-[10px] font-bold mt-0.5">✓</span>
            <span className="flex-1">{renderBoldText(content)}</span>
          </li>
        );
      }

      // معالجة الفقرات العادية أو المرقمة
      if (/^\d+\./.test(trimmed)) {
        return (
          <div key={idx} className="flex items-start gap-3 my-4 p-3.5 bg-gray-50/50 rounded-xl border border-gray-100/60 text-sm text-gray-700 leading-relaxed">
            <span className="bg-gray-900 text-white w-6 h-6 rounded-lg flex items-center justify-center shrink-0 text-xs font-bold font-mono">
              {trimmed.match(/^\d+/)?.[0]}
            </span>
            <p className="flex-1">{renderBoldText(trimmed.replace(/^\d+\.\s*/, ""))}</p>
          </div>
        );
      }

      if (trimmed === "") {
        return <div key={idx} className="h-2" />;
      }

      return (
        <p key={idx} className="text-gray-700 leading-relaxed text-sm my-2">
          {renderBoldText(trimmed)}
        </p>
      );
    });
  };

  // دالة مساعدة لتلوين الكلمات المحاطة بـ ** لجعلها غامقة (Bold)
  const renderBoldText = (text: string) => {
    const parts = text.split(/\*\*([^*]+)\*\*/g);
    return parts.map((part, i) => {
      if (i % 2 === 1) {
        return <strong key={i} className="font-bold text-gray-950 bg-amber-50/50 px-1 rounded">{part}</strong>;
      }
      return part;
    });
  };

  return (
    <div className="space-y-8" dir="rtl">
      {/* هيدر المستشار الذكي */}
      <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-xs relative overflow-hidden">
        {/* خلفية جمالية خفيفة */}
        <div className="absolute left-0 top-0 bottom-0 w-1/3 bg-linear-to-r from-emerald-500/5 to-transparent pointer-events-none rounded-l-2xl"></div>
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-5 relative z-10">
          <div className="space-y-1.5">
            <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full flex items-center gap-1 w-fit">
              <Sparkles className="w-3.5 h-3.5 text-emerald-600 animate-pulse" />
              مستشار المقاولات المالي الذكي (Gemini Pro AI)
            </span>
            <h2 className="text-xl font-bold text-gray-900 font-sans">
              الملخص التنفيذي والاستراتيجي اليومي للمقاول
            </h2>
            <p className="text-xs text-gray-400">
              قم بطلب تحليل فوري لأسواق البناء والعمالة السعودية اليوم. سيقوم المستشار بفحص الأسعار وإرشادك لأفضل وقت ومواد للشراء فوراً!
            </p>
          </div>

          <button
            id="btn-generate-ai-summary"
            onClick={handleGenerateSummary}
            disabled={loading}
            className="px-5 py-3 bg-gray-900 hover:bg-gray-800 text-white font-bold text-xs rounded-xl flex items-center gap-2 cursor-pointer transition-all duration-150 shrink-0 shadow-md hover:shadow-lg disabled:bg-gray-200 disabled:text-gray-400"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin text-emerald-500" />
                جاري التحليل...
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 text-emerald-400" />
                توليد الملخص التنفيذي الآن
              </>
            )}
          </button>
        </div>
      </div>

      {/* شاشة التحميل الذكية والتفاعلية للمستخدم */}
      {loading && (
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white p-8 rounded-3xl border border-gray-100 shadow-xs flex flex-col items-center justify-center text-center space-y-6"
        >
          <div className="relative">
            <div className="w-16 h-16 rounded-full border-4 border-emerald-500/10 border-t-emerald-600 animate-spin flex items-center justify-center"></div>
            <Sparkles className="w-6 h-6 text-emerald-600 absolute top-5 left-5 animate-pulse" />
          </div>
          <div className="space-y-2">
            <h4 className="text-base font-bold text-gray-900">المستشار الذكي يدرس السوق الآن...</h4>
            <p className="text-xs text-emerald-700 font-medium animate-pulse">{loadingSteps[loadingStep]}</p>
          </div>
          <div className="w-48 bg-gray-100 h-1 rounded-full overflow-hidden">
            <div
              className="bg-emerald-600 h-1 rounded-full transition-all duration-300"
              style={{ width: `${((loadingStep + 1) / loadingSteps.length) * 100}%` }}
            ></div>
          </div>
        </motion.div>
      )}

      {/* عرض الخطأ إن وجد */}
      {error && (
        <div className="bg-rose-50 border border-rose-100 p-5 rounded-2xl flex gap-3 text-rose-800">
          <Cpu className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
          <div>
            <h4 className="text-sm font-bold">عذراً، فشل توليد التقرير الذكي</h4>
            <p className="text-xs mt-1 leading-relaxed">{error}</p>
            <button
              onClick={handleGenerateSummary}
              className="mt-3 px-3.5 py-1.5 bg-rose-600 hover:bg-rose-700 text-white rounded-lg text-xs font-semibold cursor-pointer flex items-center gap-1 transition-all"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              إعادة المحاولة
            </button>
          </div>
        </div>
      )}

      {/* التقرير التنفيذي المولد بنجاح من Gemini API */}
      {summary && !loading && (
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-3xl border border-gray-100 shadow-xs overflow-hidden"
        >
          {/* ترويسة التقرير والاعتمادية */}
          <div className="bg-gray-900 text-white px-6 py-5 flex justify-between items-center flex-wrap gap-4">
            <div className="flex items-center gap-3">
              <div className="bg-emerald-500 text-gray-950 p-2 rounded-xl flex items-center justify-center">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] text-emerald-300 font-bold block">تقرير معتمد بالذكاء الاصطناعي</span>
                <h3 className="text-sm font-bold">الملخص الاستشاري التنفيذي اليومي لشركة المقاولات</h3>
              </div>
            </div>

            <div className="flex items-center gap-4 text-xs text-gray-300">
              <div className="flex items-center gap-1">
                <Calendar className="w-4 h-4 text-emerald-400" />
                <span>النسخة المحدثة: 28 يونيو 2026</span>
              </div>
              <span className="bg-emerald-500/20 text-emerald-300 px-2.5 py-0.5 rounded font-bold font-mono text-[10px]">GEMINI-3.5-FLASH</span>
            </div>
          </div>

          {/* محتوى التحليل */}
          <div className="p-6 md:p-8 space-y-2 prose max-w-none text-right">
            {parseMarkdownToJsx(summary)}
          </div>

          {/* تذييل التحذير القانوني الاسترشادي */}
          <div className="bg-amber-50/40 border-t border-amber-100/50 p-4 px-6 text-[10px] text-amber-800 leading-relaxed flex gap-2">
            <span>⚠️</span>
            <p>
              <strong>ملاحظة استرشادية:</strong> هذا الملخص تم توليده تلقائياً بواسطة خوارزميات الذكاء الاصطناعي (Gemini Model) بناءً على عينة أسعار السوق المدخلة بالمنصة. تُعد هذه النصائح استرشادية وقابلة للتغيير تبعاً لظروف كل منطقة وتوافر البضائع، ولا تعفي المقاول من ضرورة مراجعة السوق الميدانية والتحقق من المواصفات الهندسية لكل مادة قبل التعاقد.
            </p>
          </div>
        </motion.div>
      )}

      {/* الحالة الافتراضية قبل التوليد */}
      {!summary && !loading && !error && (
        <div className="bg-gray-50/60 border border-gray-100 rounded-3xl p-12 text-center space-y-4 max-w-2xl mx-auto">
          <div className="bg-white p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto shadow-xs">
            <Sparkles className="w-8 h-8 text-emerald-600 animate-pulse" />
          </div>
          <div className="space-y-1.5">
            <h3 className="text-base font-bold text-gray-900">جاهز لتحليل بيانات أسعار اليوم</h3>
            <p className="text-xs text-gray-500 leading-relaxed">
              انقر على الزر بالأعلى ليقوم مستشار Gemini AI بدراسة الأسعار اللحظية وإعطائك نصيحة تسويقية ومالية متكاملة تضمن أعلى مستويات الوفر المالي لشركتكم.
            </p>
          </div>
          <button
            id="btn-trigger-ai-start"
            onClick={handleGenerateSummary}
            className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl cursor-pointer transition-all shadow-md shadow-emerald-100"
          >
            طلب الاستشارة الفورية الآن
          </button>
        </div>
      )}
    </div>
  );
}
