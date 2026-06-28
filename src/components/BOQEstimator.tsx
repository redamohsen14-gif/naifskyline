import React, { useState, useEffect } from "react";
import { MaterialItem } from "../data.js";
import { Plus, Trash2, FileSpreadsheet, Calculator, Printer, CheckCircle, RefreshCw } from "lucide-react";
import { motion } from "motion/react";

interface BOQEstimatorProps {
  materials: MaterialItem[];
}

interface BOQItem {
  id: string;
  name: string;
  materialId: string; // للمزامنة مع السعر اللحظي
  category: string;
  quantity: number;
  unit: string;
  unitPrice: number;
  totalPrice: number;
}

export default function BOQEstimator({ materials }: BOQEstimatorProps) {
  const [boqItems, setBoqItems] = useState<BOQItem[]>([]);
  const [selectedPreset, setSelectedPreset] = useState<string>("villa");
  const [customItemName, setCustomItemName] = useState<string>("");
  const [customItemQty, setCustomItemQty] = useState<number>(0);
  const [customMaterialId, setCustomMaterialId] = useState<string>(materials[0]?.id || "");

  // النماذج الجاهزة للمشاريع في السعودية لملء جدول الكميات بسرعة
  const presets: { [key: string]: { name: string; items: { materialId: string; qty: number }[] } } = {
    villa: {
      name: "فيلا سكنية دورين وملحق (مساحة بناء 450 م²)",
      items: [
        { materialId: "steel-reinforcement", qty: 45 }, // طن حديد
        { materialId: "concrete-resistant", qty: 320 }, // م٣ خرسانة
        { materialId: "cement-portland", qty: 850 }, // كيس إسمنت
        { materialId: "black-block", qty: 12 }, // ألف حبة بلوك
        { materialId: "red-sand", qty: 15 }, // تريلة رمل
        { materialId: "cable-copper-4mm", qty: 25 }, // لفة سلك نحاس
        { materialId: "pvc-pipe-3inch", qty: 60 }, // حبة أنبوب سباكة
        { materialId: "labor-plastering", qty: 1400 }, // متر م² لياسة
        { materialId: "labor-tiling", qty: 800 }, // متر م² بلاط
        { materialId: "labor-steel-fixing", qty: 450 }, // متر م² حدادة مسلحة للأسقف
      ],
    },
    building: {
      name: "عمارة تجارية سكنية 4 أدوار",
      items: [
        { materialId: "steel-reinforcement", qty: 110 },
        { materialId: "concrete-resistant", qty: 850 },
        { materialId: "cement-portland", qty: 2200 },
        { materialId: "black-block", qty: 35 },
        { materialId: "red-sand", qty: 40 },
        { materialId: "cable-copper-4mm", qty: 80 },
        { materialId: "pvc-pipe-3inch", qty: 180 },
        { materialId: "labor-plastering", qty: 3200 },
        { materialId: "labor-tiling", qty: 1900 },
        { materialId: "labor-steel-fixing", qty: 1200 },
      ],
    },
    extension: {
      name: "ملحق خارجي (مجلس ورأس خدمات - 60 م²)",
      items: [
        { materialId: "steel-reinforcement", qty: 4.5 },
        { materialId: "concrete-resistant", qty: 35 },
        { materialId: "cement-portland", qty: 110 },
        { materialId: "black-block", qty: 2.2 },
        { materialId: "red-sand", qty: 3 },
        { materialId: "cable-copper-4mm", qty: 4 },
        { materialId: "pvc-pipe-3inch", qty: 8 },
        { materialId: "labor-plastering", qty: 180 },
        { materialId: "labor-tiling", qty: 60 },
        { materialId: "labor-steel-fixing", qty: 60 },
      ],
    },
  };

  // تحميل المشروع الجاهز المختار
  useEffect(() => {
    loadPreset(selectedPreset);
  }, [selectedPreset, materials]);

  const loadPreset = (presetKey: string) => {
    const selected = presets[presetKey];
    if (!selected) return;

    const items: BOQItem[] = selected.items.map((pi, idx) => {
      const matched = materials.find((m) => m.id === pi.materialId);
      const unitPrice = matched ? matched.currentPrice : 100;
      const name = matched ? matched.name : "مادة مجهولة";
      const unit = matched ? matched.unit : "وحدة";
      const category = matched ? matched.category : "structural";

      return {
        id: `boq-item-${presetKey}-${idx}`,
        name,
        materialId: pi.materialId,
        category,
        quantity: pi.qty,
        unit,
        unitPrice,
        totalPrice: pi.qty * unitPrice,
      };
    });

    setBoqItems(items);
  };

  // تحديث كمية عنصر داخل الـ BOQ وإعادة حساب المجموع
  const handleQtyChange = (id: string, qty: number) => {
    const updated = boqItems.map((item) => {
      if (item.id === id) {
        const validatedQty = qty < 0 ? 0 : qty;
        return {
          ...item,
          quantity: validatedQty,
          totalPrice: validatedQty * item.unitPrice,
        };
      }
      return item;
    });
    setBoqItems(updated);
  };

  // تحديث سعر الوحدة (ربط حي وتحديث أسعار)
  const syncWithLivePrices = () => {
    const updated = boqItems.map((item) => {
      const matched = materials.find((m) => m.id === item.materialId);
      if (matched) {
        return {
          ...item,
          unitPrice: matched.currentPrice,
          totalPrice: item.quantity * matched.currentPrice,
        };
      }
      return item;
    });
    setBoqItems(updated);
  };

  // إضافة عنصر مخصص يدوياً للـ BOQ
  const handleAddCustomItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customItemName.trim() || customItemQty <= 0) return;

    const matchedMat = materials.find((m) => m.id === customMaterialId);
    const unitPrice = matchedMat ? matchedMat.currentPrice : 0;
    const unit = matchedMat ? matchedMat.unit : "وحدة";
    const category = matchedMat ? matchedMat.category : "structural";

    const newItem: BOQItem = {
      id: `boq-custom-${Date.now()}`,
      name: customItemName,
      materialId: customMaterialId,
      category,
      quantity: customItemQty,
      unit,
      unitPrice,
      totalPrice: customItemQty * unitPrice,
    };

    setBoqItems([...boqItems, newItem]);
    setCustomItemName("");
    setCustomItemQty(0);
  };

  // حذف عنصر من الـ BOQ
  const handleDeleteItem = (id: string) => {
    setBoqItems(boqItems.filter((item) => item.id !== id));
  };

  // حساب الحسابات الكلية للـ BOQ
  const totalCost = boqItems.reduce((acc, item) => acc + item.totalPrice, 0);

  const structuralCost = boqItems.filter((i) => i.category === "structural").reduce((acc, i) => acc + i.totalPrice, 0);
  const finishingCost = boqItems.filter((i) => i.category === "finishing").reduce((acc, i) => acc + i.totalPrice, 0);
  const electricalCost = boqItems.filter((i) => i.category === "electrical").reduce((acc, i) => acc + i.totalPrice, 0);
  const plumbingCost = boqItems.filter((i) => i.category === "plumbing").reduce((acc, i) => acc + i.totalPrice, 0);
  const laborCost = boqItems.filter((i) => i.category === "labor").reduce((acc, i) => acc + i.totalPrice, 0);

  // دالة لطاعة الجدول كمستند رسمي أو تسيير PDF
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-8" dir="rtl">
      {/* رأس صفحة جدول الكميات والخيارات الجاهزة */}
      <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-xs">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full">
              محرك التسعير الآلي والتقديري للمخططات
            </span>
            <h2 className="text-xl font-bold text-gray-900 mt-2">
              جدول الكميات والتسعير الفوري (BOQ Integration)
            </h2>
            <p className="text-xs text-gray-400 mt-1">
              اختر نموذج مشروع جاهز، أو قم ببناء جدول كميات مخصص، وسيتم ربطه تلقائياً بالأسعار الرسمية المحدثة اليوم.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <label className="text-sm font-semibold text-gray-700">المشروع المستهدف:</label>
            <select
              value={selectedPreset}
              onChange={(e) => setSelectedPreset(e.target.value)}
              className="px-4 py-2 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 cursor-pointer"
            >
              <option value="villa">فيلا سكنية دورين وملحق (450م²)</option>
              <option value="building">عمارة تجارية 4 أدوار</option>
              <option value="extension">ملحق خارجي (مجلس)</option>
            </select>

            <button
              id="btn-sync-prices"
              onClick={syncWithLivePrices}
              className="p-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1 text-xs font-semibold"
              title="مزامنة الأسعار باللوحة اللحظية الآن"
            >
              <RefreshCw className="w-4 h-4" />
              مزامنة الأسعار اللحظية
            </button>
          </div>
        </div>
      </div>

      {/* لوحة توزيع التكاليف في شكل تقدمي عصري */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* التكلفة الإجمالية التقديرية */}
        <div className="bg-gradient-to-br from-emerald-600 to-teal-700 text-white p-6 rounded-2xl shadow-xs flex flex-col justify-between">
          <div>
            <span className="text-xs text-emerald-100">إجمالي التكلفة التقديرية للمشروع</span>
            <h3 className="text-3xl font-extrabold mt-2 font-sans leading-none">
              {Math.round(totalCost).toLocaleString()} <span className="text-sm font-normal text-emerald-100">ريال سعودي</span>
            </h3>
            <p className="text-[11px] text-emerald-100/80 mt-2">
              شاملة المواد الأساسية والمصنعية للأيدي العاملة وفق تسعير اليوم.
            </p>
          </div>
          <div className="mt-6 flex justify-between items-center text-xs text-emerald-100 border-t border-white/10 pt-4">
            <span>عدد العناصر المسعرة: {boqItems.length}</span>
            <span className="bg-emerald-500/30 px-2 py-0.5 rounded">تقدير فوري دقيق</span>
          </div>
        </div>

        {/* توزيع التكلفة كنسب مئوية */}
        <div className="md:col-span-2 bg-white p-6 rounded-2xl border border-gray-100 shadow-xs space-y-4">
          <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2">
            <Calculator className="w-4 h-4 text-emerald-600" />
            توزيع التكاليف التقريبي للمشروع
          </h3>

          <div className="space-y-3">
            {/* المواد الإنشائية */}
            <div>
              <div className="flex justify-between text-xs font-semibold text-gray-700 mb-1">
                <span>الهيكل الإنشائي والخرسانات ({((structuralCost / (totalCost || 1)) * 100).toFixed(0)}%)</span>
                <span>{Math.round(structuralCost).toLocaleString()} ر.س</span>
              </div>
              <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
                <div
                  className="bg-amber-500 h-2 rounded-full transition-all duration-500"
                  style={{ width: `${(structuralCost / (totalCost || 1)) * 100}%` }}
                ></div>
              </div>
            </div>

            {/* أجور اليد العاملة والمصنعيات */}
            <div>
              <div className="flex justify-between text-xs font-semibold text-gray-700 mb-1">
                <span>أجور العمالة والتركيبات والمصنعية ({((laborCost / (totalCost || 1)) * 100).toFixed(0)}%)</span>
                <span>{Math.round(laborCost).toLocaleString()} ر.س</span>
              </div>
              <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
                <div
                  className="bg-emerald-600 h-2 rounded-full transition-all duration-500"
                  style={{ width: `${(laborCost / (totalCost || 1)) * 100}%` }}
                ></div>
              </div>
            </div>

            {/* الكهرباء والسباكة والتشطيب */}
            <div>
              <div className="flex justify-between text-xs font-semibold text-gray-700 mb-1">
                <span>أعمال التشطيب والتمديدات والمواد المساندة ({(((finishingCost + electricalCost + plumbingCost) / (totalCost || 1)) * 100).toFixed(0)}%)</span>
                <span>{Math.round(finishingCost + electricalCost + plumbingCost).toLocaleString()} ر.س</span>
              </div>
              <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
                <div
                  className="bg-blue-500 h-2 rounded-full transition-all duration-500"
                  style={{ width: `${((finishingCost + electricalCost + plumbingCost) / (totalCost || 1)) * 100}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* إضافة عنصر مخصص للبناء والمقاولات */}
      <form onSubmit={handleAddCustomItem} className="bg-white p-5 rounded-2xl border border-gray-100 shadow-xs">
        <h3 className="text-sm font-bold text-gray-900 mb-4 flex items-center gap-2">
          <Plus className="w-4 h-4 text-emerald-600" />
          إدراج مادة أو مصنعية إضافية لجدول الكميات
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3.5 items-end">
          <div className="sm:col-span-4">
            <label className="text-xs text-gray-500 block mb-1">اسم المادة أو البند الإضافي</label>
            <input
              type="text"
              required
              value={customItemName}
              onChange={(e) => setCustomItemName(e.target.value)}
              placeholder="مثال: توريد بلاط بورسلان إسباني"
              className="w-full px-3 py-2 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
            />
          </div>

          <div className="sm:col-span-4">
            <label className="text-xs text-gray-500 block mb-1">ربط السعر بمادة أساسية متوفرة باللوحة</label>
            <select
              value={customMaterialId}
              onChange={(e) => setCustomMaterialId(e.target.value)}
              className="w-full px-3 py-2 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 cursor-pointer"
            >
              {materials.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.name} ({m.currentPrice} ريال / {m.unit})
                </option>
              ))}
            </select>
          </div>

          <div className="sm:col-span-2">
            <label className="text-xs text-gray-500 block mb-1">الكمية المطلوبة</label>
            <input
              type="number"
              required
              min="1"
              value={customItemQty || ""}
              onChange={(e) => setCustomItemQty(Number(e.target.value))}
              placeholder="العدد/المتر"
              className="w-full px-3 py-2 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          <div className="sm:col-span-2">
            <button
              id="btn-add-item"
              type="submit"
              className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-semibold text-xs transition-all cursor-pointer flex items-center justify-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              إضافة البند
            </button>
          </div>
        </div>
      </form>

      {/* جدول التسعير الفعلي التفاعلي للـ BOQ */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-xs overflow-hidden print:border-none">
        <div className="flex justify-between items-center px-6 py-4 border-b border-gray-50">
          <h3 className="text-base font-bold text-gray-900 flex items-center gap-2">
            <FileSpreadsheet className="w-5 h-5 text-emerald-600" />
            تفاصيل بنود جدول الكميات والتسعير اللحظي للمخطط
          </h3>
          <button
            id="btn-print-boq"
            onClick={handlePrint}
            className="px-4 py-1.5 border border-gray-200 hover:bg-gray-50 text-gray-700 text-xs font-semibold rounded-lg flex items-center gap-1.5 cursor-pointer transition-all"
          >
            <Printer className="w-4 h-4" />
            تصدير كملف للطباعة (PDF)
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-right border-collapse">
            <thead>
              <tr className="bg-gray-50/75 border-b border-gray-100 text-xs font-bold text-gray-500">
                <th className="px-6 py-3.5">بند المخطط</th>
                <th className="px-6 py-3.5">الفئة</th>
                <th className="px-6 py-3.5">الكمية</th>
                <th className="px-6 py-3.5">الوحدة</th>
                <th className="px-6 py-3.5">سعر الوحدة الحالي (ريال)</th>
                <th className="px-6 py-3.5 text-left">التكلفة الكلية (ريال)</th>
                <th className="px-6 py-3.5 text-center print:hidden">إجراء</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 text-sm text-gray-800">
              {boqItems.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-6 py-4 font-bold text-gray-900">{item.name}</td>
                  <td className="px-6 py-4">
                    <span className="text-xs bg-gray-100 text-gray-600 px-2.5 py-0.5 rounded-full font-semibold">
                      {item.category === "structural"
                        ? "إنشائي"
                        : item.category === "electrical"
                        ? "كهرباء"
                        : item.category === "plumbing"
                        ? "سباكة"
                        : item.category === "labor"
                        ? "أيدي عاملة"
                        : "تشطيب"}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <input
                      type="number"
                      min="0.1"
                      step="any"
                      value={item.quantity}
                      onChange={(e) => handleQtyChange(item.id, Number(e.target.value))}
                      className="w-20 px-2 py-1 text-center bg-gray-50 border border-gray-200 rounded-lg focus:ring-1 focus:ring-emerald-500 focus:outline-none font-semibold font-mono print:border-none print:bg-transparent"
                    />
                  </td>
                  <td className="px-6 py-4 text-gray-500 font-semibold">{item.unit}</td>
                  <td className="px-6 py-4 font-mono font-semibold text-gray-600">{item.unitPrice.toLocaleString()} ر.س</td>
                  <td className="px-6 py-4 text-left font-bold text-emerald-800 font-mono">
                    {Math.round(item.totalPrice).toLocaleString()} ر.س
                  </td>
                  <td className="px-6 py-4 text-center print:hidden">
                    <button
                      onClick={() => handleDeleteItem(item.id)}
                      className="p-1.5 text-rose-500 hover:text-rose-700 hover:bg-rose-50 rounded-lg cursor-pointer transition-colors"
                      title="حذف البند"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}

              {boqItems.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-6 py-8 text-center text-gray-400">
                    جدول الكميات فارغ حالياً. يرجى اختيار نموذج جاهز أو إضافة بنود إضافية.
                  </td>
                </tr>
              )}
            </tbody>
            <tfoot>
              <tr className="bg-emerald-50/30 border-t-2 border-emerald-100 text-base font-bold text-gray-900">
                <td colSpan={5} className="px-6 py-4 text-right">الإجمالي الكلي التقديري:</td>
                <td className="px-6 py-4 text-left text-emerald-800 font-extrabold font-sans text-lg">
                  {Math.round(totalCost).toLocaleString()} ريال سعودي
                </td>
                <td className="print:hidden"></td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </div>
  );
}
