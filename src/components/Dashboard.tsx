import React, { useState } from "react";
import { MaterialItem } from "../data.js";
import { TrendingUp, TrendingDown, Minus, Info, Calendar, DollarSign, Activity } from "lucide-react";
import { motion } from "motion/react";

interface DashboardProps {
  materials: MaterialItem[];
}

export default function Dashboard({ materials }: DashboardProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedMaterial, setSelectedMaterial] = useState<MaterialItem>(materials[0]);

  // تصنيف الفئات بالعربية
  const categoryLabels: { [key: string]: string } = {
    all: "جميع المواد والمصنعيات",
    structural: "المواد الإنشائية",
    finishing: "التشطيبات والمليسة",
    electrical: "الكهرباء والإنارة",
    plumbing: "السباكة والأنابيب",
    labor: "أجور الأيدي العاملة",
  };

  // تصفية المواد حسب الفئة المختارة
  const filteredMaterials = selectedCategory === "all"
    ? materials
    : materials.filter((m) => m.category === selectedCategory);

  // حساب مؤشرات KPI
  const structuralItems = materials.filter((m) => m.category === "structural");
  const avgStructuralPrice = structuralItems.reduce((acc, m) => acc + m.currentPrice, 0) / (structuralItems.length || 1);

  const laborItems = materials.filter((m) => m.category === "labor");
  const avgLaborPrice = laborItems.reduce((acc, m) => acc + m.currentPrice, 0) / (laborItems.length || 1);

  const activeBuyOpportunities = materials.filter((m) => m.recommendedAction === "buy").length;

  // نسبة التغير بين الشهر الحالي والماضي لبطاقة الأداء العام
  const overallPreviousSum = materials.reduce((acc, m) => acc + m.previousPrice, 0);
  const overallCurrentSum = materials.reduce((acc, m) => acc + m.currentPrice, 0);
  const marketChangePercent = ((overallCurrentSum - overallPreviousSum) / overallPreviousSum) * 100;

  // دالة لحساب نسبة التغير الفردية للمادة
  const getChangeInfo = (m: MaterialItem) => {
    const diff = m.currentPrice - m.previousPrice;
    const pct = (diff / m.previousPrice) * 100;
    return {
      diff: parseFloat(diff.toFixed(2)),
      pct: parseFloat(pct.toFixed(1)),
      isUp: diff > 0,
      isDown: diff < 0,
    };
  };

  // رسم بياني مخصص ومتجاوب بالكامل باستخدام SVG
  const renderTrendChart = (item: MaterialItem) => {
    const history = item.history;
    const padding = 40;
    const width = 600;
    const height = 240;

    const prices = history.map((h) => h.price);
    const maxPrice = Math.max(...prices) * 1.05;
    const minPrice = Math.min(...prices) * 0.95;
    const priceRange = maxPrice - minPrice || 1;

    // حساب إحداثيات النقاط في الـ SVG
    const points = history.map((h, i) => {
      const x = padding + (i * (width - 2 * padding)) / (history.length - 1);
      const y = height - padding - ((h.price - minPrice) / priceRange) * (height - 2 * padding);
      return { x, y, month: h.month, price: h.price };
    });

    // إنشاء مسار الخط المائل (Smooth Bezier)
    let linePath = `M ${points[0].x} ${points[0].y}`;
    for (let i = 1; i < points.length; i++) {
      const cpX1 = points[i - 1].x + (points[i].x - points[i - 1].x) / 2;
      const cpY1 = points[i - 1].y;
      const cpX2 = points[i - 1].x + (points[i].x - points[i - 1].x) / 2;
      const cpY2 = points[i].y;
      linePath += ` C ${cpX1} ${cpY1}, ${cpX2} ${cpY2}, ${points[i].x} ${points[i].y}`;
    }

    // إنشاء مسار المساحة المظللة تحت الخط لتعطي مظهراً عصرياً
    const areaPath = `${linePath} L ${points[points.length - 1].x} ${height - padding} L ${points[0].x} ${height - padding} Z`;

    return (
      <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-xs relative" dir="rtl">
        <div className="flex justify-between items-center mb-6">
          <div>
            <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full">
              مؤشر الاتجاه اللحظي
            </span>
            <h3 className="text-lg font-bold text-gray-900 mt-1.5">
              منحنى الأسعار التاريخي لـ: <span className="text-emerald-700">{item.name}</span>
            </h3>
          </div>
          <div className="text-left">
            <span className="text-xs text-gray-400">الوحدة</span>
            <p className="text-sm font-bold text-gray-800 font-sans">{item.unit}</p>
          </div>
        </div>

        {/* الـ SVG للرسم البياني */}
        <div className="w-full overflow-x-auto">
          <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto min-w-[500px]" style={{ direction: "ltr" }}>
            <defs>
              {/* تدرج لوني للمساحة المظللة */}
              <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#10b981" stopOpacity="0.25" />
                <stop offset="100%" stopColor="#10b981" stopOpacity="0.0" />
              </linearGradient>
            </defs>

            {/* خطوط الشبكة الأفقية */}
            {[0, 0.25, 0.5, 0.75, 1].map((ratio, index) => {
              const y = padding + ratio * (height - 2 * padding);
              const val = Math.round(maxPrice - ratio * priceRange);
              return (
                <g key={index}>
                  <line
                    x1={padding}
                    y1={y}
                    x2={width - padding}
                    y2={y}
                    stroke="#f3f4f6"
                    strokeDasharray="4 4"
                  />
                  <text
                    x={padding - 8}
                    y={y + 4}
                    fill="#9ca3af"
                    fontSize="10"
                    textAnchor="end"
                    fontFamily="sans-serif"
                  >
                    {val}
                  </text>
                </g>
              );
            })}

            {/* تعبئة المساحة المظللة */}
            <path d={areaPath} fill="url(#areaGrad)" />

            {/* رسم الخط الأساسي للأسعار */}
            <path
              d={linePath}
              fill="none"
              stroke="#10b981"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* رسم النقاط ونصوص الأسعار والأشهر */}
            {points.map((pt, i) => (
              <g key={i} className="group cursor-pointer">
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r="5"
                  fill="#10b981"
                  stroke="#ffffff"
                  strokeWidth="2"
                  className="transition-all duration-150 group-hover:r-7"
                />
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r="12"
                  fill="#10b981"
                  fillOpacity="0"
                  className="hover:fill-opacity-10 transition-all duration-150"
                />
                {/* قيمة السعر فوق النقطة عند التمرير أو كعرض افتراضي */}
                <text
                  x={pt.x}
                  y={pt.y - 12}
                  fill="#111827"
                  fontSize="11"
                  fontWeight="bold"
                  textAnchor="middle"
                  fontFamily="sans-serif"
                >
                  {pt.price}
                </text>
                {/* اسم الشهر على محور X */}
                <text
                  x={pt.x}
                  y={height - padding + 18}
                  fill="#4b5563"
                  fontSize="11"
                  fontWeight="medium"
                  textAnchor="middle"
                  fontFamily="sans-serif"
                >
                  {pt.month}
                </text>
              </g>
            ))}
          </svg>
        </div>

        {/* تفاصيل التغير اللحظي */}
        <div className="mt-4 pt-4 border-t border-gray-100 flex flex-wrap gap-4 justify-between items-center">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-gray-400" />
            <span className="text-xs text-gray-500">آخر تحديث للرسم البياني: يونيو 2026</span>
          </div>
          <div className="flex items-center gap-4 text-sm font-medium">
            <span className="text-gray-500">التغير هذا الشهر:</span>
            {getChangeInfo(item).isDown ? (
              <span className="text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-md flex items-center gap-1">
                <TrendingDown className="w-4 h-4" />
                {getChangeInfo(item).pct}%-
              </span>
            ) : getChangeInfo(item).isUp ? (
              <span className="text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-md flex items-center gap-1">
                <TrendingUp className="w-4 h-4" />
                {getChangeInfo(item).pct}%+
              </span>
            ) : (
              <span className="text-gray-500 bg-gray-50 px-2.5 py-0.5 rounded-md flex items-center gap-1">
                <Minus className="w-4 h-4" />
                مستقر
              </span>
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-8" dir="rtl">
      {/* 1. قسم بطاقات الأداء KPI */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {/* بطاقة الاتجاه العام */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white p-5 rounded-2xl border border-gray-100 shadow-xs flex flex-col justify-between"
        >
          <div className="flex justify-between items-start">
            <div>
              <span className="text-xs font-semibold text-gray-400">مؤشر السوق العام</span>
              <h3 className="text-2xl font-bold text-gray-900 mt-1 font-mono">
                {marketChangePercent > 0 ? "+" : ""}
                {marketChangePercent.toFixed(2)}%
              </h3>
            </div>
            <div className={`p-2 rounded-xl ${marketChangePercent < 0 ? "bg-emerald-50 text-emerald-600" : "bg-rose-50 text-rose-600"}`}>
              {marketChangePercent < 0 ? <TrendingDown className="w-5 h-5" /> : <TrendingUp className="w-5 h-5" />}
            </div>
          </div>
          <p className="text-xs text-gray-500 mt-4 leading-relaxed">
            التغير العام لمتوسط أسعار المواد والمصنعيات مقارنة بالشهر السابق.
          </p>
        </motion.div>

        {/* بطاقة متوسط المواد الإنشائية */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="bg-white p-5 rounded-2xl border border-gray-100 shadow-xs flex flex-col justify-between"
        >
          <div className="flex justify-between items-start">
            <div>
              <span className="text-xs font-semibold text-gray-400">متوسط المواد الإنشائية</span>
              <h3 className="text-2xl font-bold text-gray-900 mt-1 font-sans">
                {Math.round(avgStructuralPrice).toLocaleString()} <span className="text-xs text-gray-500 font-normal">ريال</span>
              </h3>
            </div>
            <div className="p-2 bg-amber-50 text-amber-600 rounded-xl">
              <DollarSign className="w-5 h-5" />
            </div>
          </div>
          <p className="text-xs text-gray-500 mt-4 leading-relaxed">
            يشمل حديد التسليح الوطني، الخرسانة الجاهزة المقاومة، الإسمنت، الرمل والبلوك.
          </p>
        </motion.div>

        {/* بطاقة متوسط أجور الأيدي العاملة */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white p-5 rounded-2xl border border-gray-100 shadow-xs flex flex-col justify-between"
        >
          <div className="flex justify-between items-start">
            <div>
              <span className="text-xs font-semibold text-gray-400">متوسط أجور المصنعيات</span>
              <h3 className="text-2xl font-bold text-gray-900 mt-1 font-sans">
                {avgLaborPrice.toFixed(1)} <span className="text-xs text-gray-500 font-normal">ريال/م²</span>
              </h3>
            </div>
            <div className="p-2 bg-blue-50 text-blue-600 rounded-xl">
              <Activity className="w-5 h-5" />
            </div>
          </div>
          <p className="text-xs text-gray-500 mt-4 leading-relaxed">
            متوسط تكلفة مصنعية المليسة والبلاط والحدادة والنجارة المسلحة للأسقف في السوق.
          </p>
        </motion.div>

        {/* بطاقة فرص الشراء الذهبية */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="bg-gradient-to-br from-emerald-600 to-teal-700 p-5 rounded-2xl text-white shadow-xs flex flex-col justify-between"
        >
          <div className="flex justify-between items-start">
            <div>
              <span className="text-xs font-semibold text-emerald-100">فرص الشراء الذهبية</span>
              <h3 className="text-3xl font-extrabold mt-1 font-mono">
                {activeBuyOpportunities} <span className="text-xs font-normal text-emerald-100">مواد</span>
              </h3>
            </div>
            <div className="p-2 bg-white/10 text-white rounded-xl">
              <TrendingDown className="w-5 h-5" />
            </div>
          </div>
          <p className="text-xs text-emerald-100 mt-4 leading-relaxed">
            مواد انخفضت أسعارها بنسبة ممتازة وتوفر فرصة تعاقد أو شراء اقتصادي الآن وتفادي الارتفاع.
          </p>
        </motion.div>
      </div>

      {/* 2. فلترة المواد وقائمة الأسعار */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* قائمة المواد في العمود الأيمن */}
        <div className="lg:col-span-5 bg-white p-5 rounded-2xl border border-gray-100 shadow-xs space-y-4">
          <div className="flex justify-between items-center border-b border-gray-50 pb-3">
            <h3 className="text-base font-bold text-gray-900">مراقبة وتحديث الأسعار</h3>
            <span className="text-xs text-gray-400 font-mono">العدد: {filteredMaterials.length}</span>
          </div>

          {/* فلاتر الفئات */}
          <div className="flex flex-wrap gap-1.5">
            {Object.keys(categoryLabels).map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all duration-150 cursor-pointer ${
                  selectedCategory === cat
                    ? "bg-gray-900 text-white"
                    : "bg-gray-50 text-gray-600 hover:bg-gray-100"
                }`}
              >
                {categoryLabels[cat]}
              </button>
            ))}
          </div>

          {/* قائمة كروت المواد */}
          <div className="space-y-2.5 max-h-[420px] overflow-y-auto pr-1">
            {filteredMaterials.map((m) => {
              const change = getChangeInfo(m);
              const isSelected = selectedMaterial.id === m.id;

              return (
                <div
                  key={m.id}
                  onClick={() => setSelectedMaterial(m)}
                  className={`p-3.5 rounded-xl border transition-all duration-200 cursor-pointer flex justify-between items-center ${
                    isSelected
                      ? "border-emerald-500 bg-emerald-50/40 shadow-xs"
                      : "border-gray-100 hover:border-gray-200 bg-white"
                  }`}
                >
                  <div>
                    <h4 className="text-sm font-bold text-gray-900 leading-snug">{m.name}</h4>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs text-gray-400 font-mono">
                        {m.currentPrice} ريال / {m.unit}
                      </span>
                      <span
                        className={`text-[10px] font-bold px-1.5 py-0.5 rounded-sm ${
                          m.recommendedAction === "buy"
                            ? "bg-emerald-50 text-emerald-700"
                            : m.recommendedAction === "wait"
                            ? "bg-rose-50 text-rose-700"
                            : "bg-gray-100 text-gray-700"
                        }`}
                      >
                        {m.recommendedAction === "buy"
                          ? "شراء الآن"
                          : m.recommendedAction === "wait"
                          ? "تريث وانتظر"
                          : "مراقبة السوق"}
                      </span>
                    </div>
                  </div>

                  <div className="text-left">
                    {change.isDown ? (
                      <span className="text-xs text-emerald-600 font-semibold flex items-center gap-0.5 justify-end">
                        <TrendingDown className="w-3.5 h-3.5" />
                        {change.pct}%-
                      </span>
                    ) : change.isUp ? (
                      <span className="text-xs text-rose-600 font-semibold flex items-center gap-0.5 justify-end">
                        <TrendingUp className="w-3.5 h-3.5" />
                        {change.pct}%+
                      </span>
                    ) : (
                      <span className="text-xs text-gray-500 font-semibold flex items-center gap-0.5 justify-end">
                        <Minus className="w-3.5 h-3.5" />
                        {change.pct}%
                      </span>
                    )}
                    <span className="text-[10px] text-gray-400 font-mono block mt-0.5">السابق {m.previousPrice}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* رسم المنحنى في العمود الأيسر */}
        <div className="lg:col-span-7">
          {selectedMaterial && renderTrendChart(selectedMaterial)}

          {/* نصيحة استرشادية مخصصة للعميل */}
          <div className="bg-emerald-50/50 border border-emerald-100 p-4 rounded-2xl mt-4 flex gap-3">
            <Info className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
            <div>
              <h4 className="text-sm font-bold text-emerald-900">توصية مركز المقاول الذكي للمادة المحددة</h4>
              <p className="text-xs text-emerald-800 leading-relaxed mt-1">
                {selectedMaterial.recommendedAction === "buy" && (
                  <span>
                    ننصح بالتعاقد الفوري والشراء لهذه المادة ({selectedMaterial.name}) نظراً لوجود هبوط متوالي في أسعارها وتوفر كميات جيدة في الأسواق. الشراء الآن يقلل من المخاطر المالية للمشروع بمعدل {( (selectedMaterial.priceSixMonthsAgo - selectedMaterial.currentPrice) / selectedMaterial.priceSixMonthsAgo * 100 ).toFixed(0)}% مقارنة بأسعار بداية العام.
                  </span>
                )}
                {selectedMaterial.recommendedAction === "wait" && (
                  <span>
                    المادة ({selectedMaterial.name}) تشهد ارتفاعاً مضطرداً وتضخماً مدفوعاً بطلب محلي قوي. ننصح المقاولين بالتريث وتأجيل عمليات التوريد غير الضرورية لشهر يوليو القادم، أو استخدام المواد البديلة المعتمدة في المخططات لتجنب تجاوز الميزانية.
                  </span>
                )}
                {selectedMaterial.recommendedAction === "monitor" && (
                  <span>
                    تتمتع مادة ({selectedMaterial.name}) باستقرار نسبي في الأسعار المحلية مع تذبذب طفيف جداً لا يتعدى 1.5%. ننصح بطلب التوريد المباشر حسب احتياج الموقع يوماً بيوم دون الحاجة لتخزين كميات ضخمة تجنباً لهدر السيولة النقدية (Working Capital).
                  </span>
                )}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
