import React, { useState } from "react";
import { MaterialItem } from "../data.js";
import { Printer, TrendingDown, TrendingUp, AlertCircle, CheckCircle, FileText, Calendar, Landmark } from "lucide-react";
import { motion } from "motion/react";

interface PDFReportGeneratorProps {
  materials: MaterialItem[];
}

interface ActualSupplyItem {
  id: string;
  name: string;
  marketPrice: number;
  actualPrice: number;
  quantity: number;
  unit: string;
}

export default function PDFReportGenerator({ materials }: PDFReportGeneratorProps) {
  const [projectName, setProjectName] = useState("مشروع فيلا الياسمين السكنية - الرياض");
  const [contractorName, setContractorName] = useState("شركة أساس الإنشاءات للمقاولات العامة");
  const [reportMonth, setReportMonth] = useState("يونيو 2026");

  // تعيين قيم افتراضية للمقارنة للتقرير الذكي
  const [supplyItems, setSupplyItems] = useState<ActualSupplyItem[]>([
    { id: "steel-reinforcement", name: "حديد تسليح وطني (سابك) - 12-16 مم", marketPrice: 2850, actualPrice: 2900, quantity: 45, unit: "طن" }, // اشترى أغلى قليلا
    { id: "concrete-resistant", name: "خرسانة جاهزة مقاومة 350 ك", marketPrice: 215, actualPrice: 198, quantity: 320, unit: "متر مكعب" }, // وفر في الخرسانة
    { id: "cement-portland", name: "إسمنت بورتلاندي عادي الكيس", marketPrice: 14.5, actualPrice: 13.8, quantity: 850, unit: "كيس (50 كجم)" }, // وفر في الإسمنت
    { id: "black-block", name: "بلوك أسود مفرغ 20سم", marketPrice: 1720, actualPrice: 1750, quantity: 12, unit: "ألف حبة" }, // اشترى أغلى
    { id: "cable-copper-4mm", name: "أسلاك كهرباء نحاس 4 مم (الرياض)", marketPrice: 245, actualPrice: 240, quantity: 25, unit: "لفة" }, // وفر في النحاس
  ]);

  // تحديث سعر التوريد الفعلي يدوياً
  const handleActualPriceChange = (id: string, price: number) => {
    const updated = supplyItems.map((item) => {
      if (item.id === id) {
        return { ...item, actualPrice: price < 0 ? 0 : price };
      }
      return item;
    });
    setSupplyItems(updated);
  };

  // تحديث الكمية يدوياً
  const handleQuantityChange = (id: string, qty: number) => {
    const updated = supplyItems.map((item) => {
      if (item.id === id) {
        return { ...item, quantity: qty < 0 ? 0 : qty };
      }
      return item;
    });
    setSupplyItems(updated);
  };

  // حساب الحسابات المالية الكلية للتقرير
  let totalMarketCost = 0;
  let totalActualCost = 0;

  const calculatedItems = supplyItems.map((item) => {
    const mCost = item.marketPrice * item.quantity;
    const aCost = item.actualPrice * item.quantity;
    const diffVal = mCost - aCost; // قيم إيجابية تعني توفير (السوق أعلى من الفعلي)
    const pctDiff = ((item.marketPrice - item.actualPrice) / item.marketPrice) * 100;

    totalMarketCost += mCost;
    totalActualCost += aCost;

    return {
      ...item,
      marketCost: mCost,
      actualCost: aCost,
      diffVal,
      pctDiff,
    };
  });

  const totalSavings = totalMarketCost - totalActualCost;
  const savingsPct = (totalSavings / totalMarketCost) * 100;
  const isOverallSavings = totalSavings >= 0;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-8" dir="rtl">
      {/* 1. لوحة تحكم إعدادات التقرير */}
      <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-xs">
        <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full">
          نظام التقارير المالية الذكية والمقارنات
        </span>
        <h2 className="text-xl font-bold text-gray-900 mt-2.5">
          مقارنة وتدقيق أسعار التوريد الفعلية ضد السوق
        </h2>
        <p className="text-xs text-gray-400 mt-1">
          أدخل تكاليف التوريد الفعلية التي اتفقت عليها مع الموردين، لمقارنتها فورياً بالأسعار السوقية المعتمدة وتحديد حجم الهدر أو التوفير المالي (Variance Analysis).
        </p>

        {/* حقول المدخلات المخصصة للتقرير */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
          <div>
            <label className="text-xs text-gray-500 block mb-1 font-semibold">اسم المشروع المستهدف:</label>
            <input
              type="text"
              value={projectName}
              onChange={(e) => setProjectName(e.target.value)}
              className="w-full px-3 py-2 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500"
            />
          </div>
          <div>
            <label className="text-xs text-gray-500 block mb-1 font-semibold">اسم شركة المقاولات (الجهة):</label>
            <input
              type="text"
              value={contractorName}
              onChange={(e) => setContractorName(e.target.value)}
              className="w-full px-3 py-2 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500"
            />
          </div>
          <div>
            <label className="text-xs text-gray-500 block mb-1 font-semibold">فترة التقرير الشهري:</label>
            <input
              type="text"
              value={reportMonth}
              onChange={(e) => setReportMonth(e.target.value)}
              className="w-full px-3 py-2 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500"
            />
          </div>
        </div>
      </div>

      {/* 2. مؤشرات التقرير التحليلية */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-xs">
          <span className="text-xs text-gray-400 font-semibold block">إجمالي تكلفة المشتريات بسعر السوق</span>
          <h4 className="text-xl font-bold text-gray-900 mt-1 font-mono">
            {Math.round(totalMarketCost).toLocaleString()} <span className="text-xs font-normal text-gray-500">ر.س</span>
          </h4>
          <span className="text-[10px] text-gray-400 mt-2 block">السعر المعياري بناءً على اللوحات الرسمية المحدثة.</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-xs">
          <span className="text-xs text-gray-400 font-semibold block">إجمالي التكلفة الفعلية المؤتمنة</span>
          <h4 className="text-xl font-bold text-gray-900 mt-1 font-mono">
            {Math.round(totalActualCost).toLocaleString()} <span className="text-xs font-normal text-gray-500">ر.س</span>
          </h4>
          <span className="text-[10px] text-gray-400 mt-2 block">سعر الفواتير الفعلي المدخل من قسم المشتريات بالمشروع.</span>
        </div>

        <div className={`p-5 rounded-2xl text-white flex flex-col justify-between ${
          isOverallSavings ? "bg-gradient-to-br from-emerald-600 to-teal-600" : "bg-gradient-to-br from-rose-600 to-red-700"
        }`}>
          <div>
            <span className="text-xs text-white/80 font-semibold block">انحراف التكلفة الكلي (الوفر المالي)</span>
            <h4 className="text-2xl font-extrabold mt-1 font-sans">
              {Math.abs(Math.round(totalSavings)).toLocaleString()} <span className="text-xs font-normal text-white/80">ر.س</span>
            </h4>
          </div>
          <div className="flex items-center gap-1.5 mt-3 text-xs">
            {isOverallSavings ? (
              <span className="bg-white/15 px-2 py-0.5 rounded flex items-center gap-1">
                <CheckCircle className="w-3.5 h-3.5" />
                توفير بنسبة {savingsPct.toFixed(1)}% عن سعر السوق
              </span>
            ) : (
              <span className="bg-white/15 px-2 py-0.5 rounded flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5" />
                هدر وتجاوز بنسبة {Math.abs(savingsPct).toFixed(1)}% فوق السوق
              </span>
            )}
          </div>
        </div>
      </div>

      {/* 3. واجهة طباعة وتحميل التقرير PDF */}
      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden p-6 md:p-8 print:p-0 print:border-none print:shadow-none space-y-6">
        
        {/* هيدر التقرير الطباعي */}
        <div className="border-b-2 border-gray-100 pb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Landmark className="w-5 h-5 text-emerald-600" />
              <span className="text-xs font-extrabold text-gray-500 tracking-wider">تقرير مقارنة التكاليف وتدقيق الأسعار</span>
            </div>
            <h3 className="text-lg font-bold text-gray-900 font-sans">{projectName}</h3>
            <p className="text-xs text-gray-400">إشراف: <span className="text-gray-600 font-semibold">{contractorName}</span></p>
          </div>
          
          <div className="text-right sm:text-left text-xs text-gray-400 space-y-1">
            <p>التاريخ: <span className="font-mono text-gray-700 font-bold">28 يونيو 2026</span></p>
            <p>الفترة: <span className="text-gray-700 font-bold">{reportMonth}</span></p>
            <p className="print:hidden">الحالة: <span className="bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded font-bold">جاهز للطباعة</span></p>
          </div>
        </div>

        {/* جدول المقارنة الفعلي مع إمكانية التعديل السلس */}
        <div>
          <div className="flex justify-between items-center mb-3">
            <h4 className="text-sm font-bold text-gray-800 flex items-center gap-1.5">
              <FileText className="w-4 h-4 text-emerald-600" />
              أداء المشتريات ومقارنة فواتير التوريد بسعر السوق الحالي
            </h4>
            <span className="text-xs text-gray-400 font-semibold print:hidden">تنبيه: يمكنك تغيير "السعر الفعلي" والكمية داخل الجدول مباشرة لإعادة احتساب التقرير تلقائياً!</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-right border-collapse">
              <thead>
                <tr className="bg-gray-50/70 border-b border-gray-100 text-xs font-bold text-gray-500">
                  <th className="px-4 py-3">بند المشتريات</th>
                  <th className="px-4 py-3">الكمية المطلوبة</th>
                  <th className="px-4 py-3">السعر السوقي المحدث</th>
                  <th className="px-4 py-3">سعر التوريد الفعلي (ريال)</th>
                  <th className="px-4 py-3">التكلفة الإجمالية بالسوق</th>
                  <th className="px-4 py-3">التكلفة الكلية الفعلية</th>
                  <th className="px-4 py-3 text-left">معدل الانحراف المالي</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50 text-xs text-gray-700">
                {calculatedItems.map((item) => {
                  const isSavings = item.diffVal >= 0;
                  return (
                    <tr key={item.id} className="hover:bg-gray-50/20">
                      <td className="px-4 py-3.5 font-bold text-gray-900">{item.name}</td>
                      <td className="px-4 py-3.5">
                        <input
                          type="number"
                          value={item.quantity}
                          onChange={(e) => handleQuantityChange(item.id, Number(e.target.value))}
                          className="w-16 px-1.5 py-0.5 text-center bg-gray-50 border border-gray-200 rounded font-bold font-mono focus:ring-1 focus:ring-emerald-500 print:bg-transparent print:border-none"
                        />{" "}
                        <span className="text-gray-400 font-semibold">{item.unit}</span>
                      </td>
                      <td className="px-4 py-3.5 font-mono">{item.marketPrice} ر.س</td>
                      <td className="px-4 py-3.5">
                        <input
                          type="number"
                          value={item.actualPrice}
                          onChange={(e) => handleActualPriceChange(item.id, Number(e.target.value))}
                          className="w-20 px-1.5 py-0.5 text-center bg-gray-50 border border-emerald-300 font-extrabold text-emerald-800 font-mono rounded focus:ring-1 focus:ring-emerald-500 print:bg-transparent print:border-none"
                        />{" "}
                        ريال
                      </td>
                      <td className="px-4 py-3.5 font-mono text-gray-500">{Math.round(item.marketCost).toLocaleString()} ر.س</td>
                      <td className="px-4 py-3.5 font-mono text-gray-900 font-semibold">{Math.round(item.actualCost).toLocaleString()} ر.س</td>
                      <td className="px-4 py-3.5 text-left font-bold font-sans">
                        {isSavings ? (
                          <span className="text-emerald-600 bg-emerald-50/80 px-2 py-0.5 rounded">
                            وفر {Math.round(item.diffVal).toLocaleString()} ر.س ({item.pctDiff.toFixed(1)}%)
                          </span>
                        ) : (
                          <span className="text-rose-600 bg-rose-50/80 px-2 py-0.5 rounded">
                            خسارة {Math.abs(Math.round(item.diffVal)).toLocaleString()} ر.س ({Math.abs(item.pctDiff).toFixed(1)}%)
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* ملخص تقرير مالي وملاحظات التدقيق */}
        <div className="bg-gray-50 p-5 rounded-2xl space-y-2">
          <h4 className="text-sm font-bold text-gray-800">تحليل وتقييم إدارة المشتريات (ذكاء النظام التلقائي)</h4>
          <p className="text-xs text-gray-600 leading-relaxed">
            {isOverallSavings ? (
              <span>
                عمل رائع! يظهر التقرير تفوق إدارة المشتريات لديكم في التفاوض مع الموردين، حيث تم تحقيق وفر كلي قيمته{" "}
                <span className="font-bold text-emerald-700">{Math.round(totalSavings).toLocaleString()} ريال سعودي</span> وهو ما يعادل{" "}
                <span className="font-bold text-emerald-700">{savingsPct.toFixed(1)}%</span> من ميزانية السوق المعيارية المحدثة. يرجع الفضل في هذا التوفير أساساً إلى خفض تكلفة توريد الخرسانة الجاهزة والإسمنت بأسعار أقل من متوسط السوق.
              </span>
            ) : (
              <span>
                ملاحظة تدقيقية: يظهر التقرير تجاوزاً وتضخماً مالياً كلياً في المشتريات بقيمة{" "}
                <span className="font-bold text-rose-700">{Math.abs(Math.round(totalSavings)).toLocaleString()} ريال سعودي</span> فوق السعر المعياري للسوق. ننصح بمراجعة العقود الموقعة مع موردين الإنشائيات والحديد فوراً، وإيقاف عمليات التوريد ذات التكلفة المرتفعة والاستعانة بمؤشرات السوق بالصفحة الرئيسية لتوجيه المشتريات بدقة.
              </span>
            )}
          </p>
        </div>

        {/* خانات الاعتماد والختم للمؤسسات */}
        <div className="pt-12 grid grid-cols-2 sm:grid-cols-3 gap-6 text-center text-xs">
          <div className="space-y-4">
            <p className="text-gray-500 font-semibold">إعداد مهندس الموقع والمشتريات</p>
            <div className="h-10 border-b border-dashed border-gray-300"></div>
            <p className="text-gray-400">التوقيع / التاريخ</p>
          </div>
          <div className="space-y-4">
            <p className="text-gray-500 font-semibold">اعتماد المدير المالي</p>
            <div className="h-10 border-b border-dashed border-gray-300"></div>
            <p className="text-gray-400">الاسم والتوقيع</p>
          </div>
          <div className="col-span-2 sm:col-span-1 flex flex-col items-center justify-center space-y-2 border-r border-gray-100 pr-4">
            <p className="text-gray-400 font-semibold">ختم وتصديق المؤسسة</p>
            <div className="w-20 h-20 border-2 border-emerald-600/30 rounded-full flex items-center justify-center border-dashed text-emerald-600/40 text-[9px] font-extrabold rotate-12">
              أساس الإنشاءات 2026
            </div>
          </div>
        </div>

        {/* زر الطباعة المباشر للمقاول */}
        <div className="pt-4 border-t border-gray-50 flex justify-between items-center print:hidden">
          <div className="flex items-center gap-1.5 text-xs text-gray-400">
            <Calendar className="w-4 h-4" />
            <span>لتحميل التقرير كملف PDF، انقر على زر تصدير الطباعة واختر "حفظ كملف PDF" من خيارات الطابعة بالمتصفح.</span>
          </div>
          <button
            id="btn-print-report"
            onClick={handlePrint}
            className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold text-xs transition-all flex items-center gap-1.5 cursor-pointer shadow-sm shadow-emerald-100"
          >
            <Printer className="w-4 h-4" />
            تصدير وطباعة التقرير PDF الآن
          </button>
        </div>
      </div>
    </div>
  );
}
