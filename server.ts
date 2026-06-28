import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";
import { SaudiMaterialsData } from "./src/data.js"; // Note: we'll use CJS bundles but during dev/ts it can import JS/TS safely

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// دالة تأخير تشغيل عميل الجوزاء (Lazy Initialization)
let aiClient: GoogleGenAI | null = null;
function getGeminiClient() {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn("تحذير: GEMINI_API_KEY غير متوفر في المتغيرات البيئية.");
    }
    aiClient = new GoogleGenAI({
      apiKey: apiKey || "MOCK_KEY",
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// 1. API: توليد الملخص التنفيذي اليومي للمقاول باستخدام Gemini API
app.post("/api/summary", async (req, res) => {
  try {
    const ai = getGeminiClient();
    const materialsSummaryText = SaudiMaterialsData.map((m) => {
      const change = (((m.currentPrice - m.previousPrice) / m.previousPrice) * 100).toFixed(1);
      return `- المادة: ${m.name}\n  الفئة: ${m.category}\n  الوحدة: ${m.unit}\n  السعر الحالي: ${m.currentPrice} ريال سعودي\n  السعر السابق: ${m.previousPrice} ريال سعودي\n  التغير: ${change}%\n  التوصية المقترحة محلياً: ${m.recommendedAction === 'buy' ? 'شراء الآن (فرصة هبوط)' : m.recommendedAction === 'wait' ? 'الانتظار (أسعار مرتفعة)' : 'مراقبة السوق'}`;
    }).join("\n");

    const prompt = `أنت الآن مستشار وخبير مالي مخصص لقطاع المقاولات والإنشاءات في المملكة العربية السعودية لعام 2026.
بناءً على قائمة أسعار المواد والمصنعيات الحالية والسابقة المرفقة أدناه، يرجى كتابة "ملخص تنفيذي يومي ذكي" ومهني بالكامل باللغة العربية الفصحى.

يجب أن يجيب الملخص بوضوح على الأسئلة التالية للمقاول السعودي:
1. ما هي المواد التي شهدت انخفاضاً ملحوظاً في السعر وتمثل فرصة شراء ذهبية الآن؟
2. ما هي المواد أو المصنعيات الآخذة في الارتفاع وينصح بالتريث في شرائها أو التعاقد عليها إلا للضرورة؟
3. نصيحة استراتيجية عامة للمقاولين في إدارة التدفق المالي للمشاريع هذا الشهر وتفادي تضخم التكاليف (خاصة بالنسبة للمشاريع السكنية والتجارية في السعودية).

اجعل الأسلوب تفاعلياً ومباشراً وموجهاً لمدير شركة مقاولات أو مالك مشروع (مثلاً: "عزيزي المقاول..." أو "التوصية التنفيذية اليوم..."). استخدم نقاط واضحة وعلامات مميزة وتجنب المقدمات النظرية الطويلة.

بيانات الأسعار الحالية:
${materialsSummaryText}`;

    // استخدام النموذج الموصى به للمهام النصية الأساسية والمتقدمة
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
    });

    const summaryText = response.text || "لم نتمكن من الحصول على رد من الذكاء الاصطناعي. يرجى التحقق من مفتاح API الخاص بك.";
    res.json({ success: true, summary: summaryText });
  } catch (error: any) {
    console.error("خطأ أثناء استدعاء Gemini API:", error);
    res.status(500).json({
      success: false,
      error: "حدث خطأ أثناء معالجة الملخص الذكي. يرجى التأكد من إعداد مفتاح GEMINI_API_KEY بشكل صحيح.",
      details: error.message,
    });
  }
});

// 2. API: الحصول على أسعار المواد الافتراضية المحدثة
app.get("/api/materials", (req, res) => {
  res.json({ success: true, data: SaudiMaterialsData });
});

// 3. API: محاكاة تحديث الأسعار عبر السكربت (Trigger mock scrap)
app.post("/api/trigger-scrape", (req, res) => {
  // محاكاة سحب البيانات وتحديثها ببعض التذبذب البسيط للمحاكاة اللحظية
  const fluctuatedData = SaudiMaterialsData.map((m) => {
    const factor = 1 + (Math.random() * 0.04 - 0.02); // تذبذب بين -2% و +2%
    const newPrice = Math.round(m.currentPrice * factor * 10) / 10;
    return {
      ...m,
      previousPrice: m.currentPrice,
      currentPrice: newPrice,
    };
  });
  res.json({
    success: true,
    message: "تم تشغيل محرك السحب الآلي بنجاح وتحديث الأسعار لحظياً!",
    timestamp: new Date().toISOString(),
    data: fluctuatedData,
  });
});

// دمج Vite كميدل وير للتطوير، أو تقديم الملفات الثابتة في الإنتاج
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Smart Contractor Server] يعمل بنجاح على http://localhost:${PORT}`);
  });
}

startServer();
