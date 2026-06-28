import React from "react";
import { Building2, TrendingUp, Cpu, Sparkles, FileSpreadsheet, FileText } from "lucide-react";

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onSimulateScrape: () => void;
  isScraping: boolean;
}

export default function Header({ activeTab, setActiveTab, onSimulateScrape, isScraping }: HeaderProps) {
  const navItems = [
    { id: "dashboard", label: "لوحة التحكم اللحظية", icon: TrendingUp },
    { id: "boq", label: "التسعير التلقائي (BOQ)", icon: FileSpreadsheet },
    { id: "reports", label: "التقارير الذكية (الفعلي ضد السوق)", icon: FileText },
    { id: "ai", label: "المستشار الذكي (Gemini AI)", icon: Sparkles },
    { id: "scraper", label: "هيكلية النظام ومحرك السحب", icon: Cpu },
  ];

  return (
    <header className="bg-white border-b border-gray-100 shadow-xs sticky top-0 z-40 w-full" dir="rtl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo & Title */}
          <div className="flex items-center gap-3">
            <div className="bg-emerald-600 text-white p-2.5 rounded-xl shadow-md shadow-emerald-100 flex items-center justify-center">
              <Building2 className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="bg-emerald-50 text-emerald-700 text-xs font-semibold px-2.5 py-0.5 rounded-full">رؤية 2030</span>
                <span className="text-xs text-gray-400 font-mono">V2.6</span>
              </div>
              <h1 className="text-xl font-bold text-gray-900 tracking-tight font-sans">
                مركز المقاول الذكي <span className="text-emerald-600 font-extrabold">2026</span>
              </h1>
            </div>
          </div>

          {/* Scrape Simulation Action */}
          <div className="hidden md:flex items-center gap-3">
            <span className="flex items-center gap-1.5 text-xs text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full font-medium">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              تحديث مباشر للأسعار
            </span>
            <button
              id="btn-simulate-scrape"
              onClick={onSimulateScrape}
              disabled={isScraping}
              className={`px-4 py-2 text-sm font-semibold rounded-xl transition-all duration-200 cursor-pointer ${
                isScraping
                  ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                  : "bg-gray-900 hover:bg-gray-800 text-white shadow-sm hover:shadow-md"
              }`}
            >
              {isScraping ? "جاري سحب البيانات..." : "تشغيل محرك السحب الآن"}
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex overflow-x-auto no-scrollbar border-t border-gray-50 py-1">
          <nav className="flex space-x-reverse space-x-2 min-w-max pb-1">
            {navItems.map((item) => {
              const IconComponent = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  id={`tab-${item.id}`}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center gap-2 px-4 py-3 text-sm font-medium rounded-lg transition-all duration-150 cursor-pointer whitespace-nowrap ${
                    isActive
                      ? "bg-emerald-50 text-emerald-800 font-semibold border-b-2 border-emerald-600"
                      : "text-gray-500 hover:text-gray-900 hover:bg-gray-50"
                  }`}
                >
                  <IconComponent className={`w-4 h-4 ${isActive ? "text-emerald-700" : "text-gray-400"}`} />
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>
      </div>
    </header>
  );
}
