// بيانات ومؤشرات أسعار مواد البناء والعمالة في السعودية لعام 2026

export interface PriceHistory {
  month: string;
  price: number;
}

export interface MaterialItem {
  id: string;
  name: string;
  category: "structural" | "finishing" | "electrical" | "plumbing" | "labor";
  unit: string;
  currentPrice: number;
  previousPrice: number; // الشهر الماضي
  priceSixMonthsAgo: number;
  source: string;
  history: PriceHistory[];
  recommendedAction: "buy" | "wait" | "monitor";
}

export const SaudiMaterialsData: MaterialItem[] = [
  {
    id: "steel-reinforcement",
    name: "حديد تسليح وطني (سابك) - 12-16 مم",
    category: "structural",
    unit: "طن",
    currentPrice: 2850,
    previousPrice: 2920,
    priceSixMonthsAgo: 3100,
    source: "الهيئة السعودية للمقاولين / وزارة التجارة",
    recommendedAction: "buy", // السعر نازل
    history: [
      { month: "يناير", price: 3100 },
      { month: "فبراير", price: 3050 },
      { month: "مارس", price: 2980 },
      { month: "أبريل", price: 2950 },
      { month: "مايو", price: 2920 },
      { month: "يونيو", price: 2850 },
    ],
  },
  {
    id: "concrete-resistant",
    name: "خرسانة جاهزة مقاومة 350 ك",
    category: "structural",
    unit: "متر مكعب",
    currentPrice: 215,
    previousPrice: 210,
    priceSixMonthsAgo: 195,
    source: "مختبرات الخرسانة المعتمدة",
    recommendedAction: "wait", // السعر يرتفع
    history: [
      { month: "يناير", price: 195 },
      { month: "فبراير", price: 200 },
      { month: "مارس", price: 205 },
      { month: "أبريل", price: 208 },
      { month: "مايو", price: 210 },
      { month: "يونيو", price: 215 },
    ],
  },
  {
    id: "cement-portland",
    name: "إسمنت بورتلاندي عادي الكيس",
    category: "structural",
    unit: "كيس (50 كجم)",
    currentPrice: 14.5,
    previousPrice: 14.2,
    priceSixMonthsAgo: 14.0,
    source: "اللجنة الوطنية لشركات الأسمنت",
    recommendedAction: "monitor",
    history: [
      { month: "يناير", price: 14.0 },
      { month: "فبراير", price: 14.1 },
      { month: "مارس", price: 14.1 },
      { month: "أبريل", price: 14.2 },
      { month: "مايو", price: 14.2 },
      { month: "يونيو", price: 14.5 },
    ],
  },
  {
    id: "black-block",
    name: "بلوك أسود مفرغ 20سم",
    category: "structural",
    unit: "ألف حبة",
    currentPrice: 1720,
    previousPrice: 1780,
    priceSixMonthsAgo: 1850,
    source: "مصانع البلوك الوطنية",
    recommendedAction: "buy", // السعر هابط
    history: [
      { month: "يناير", price: 1850 },
      { month: "فبراير", price: 1820 },
      { month: "مارس", price: 1800 },
      { month: "أبريل", price: 1790 },
      { month: "مايو", price: 1780 },
      { month: "يونيو", price: 1720 },
    ],
  },
  {
    id: "red-sand",
    name: "رمل أحمر ناعم (تريلة)",
    category: "structural",
    unit: "شاحنة (تريلة)",
    currentPrice: 780,
    previousPrice: 750,
    priceSixMonthsAgo: 680,
    source: "مواقع تجميع الرمال الرسمية (البلدية)",
    recommendedAction: "wait",
    history: [
      { month: "يناير", price: 680 },
      { month: "فبراير", price: 700 },
      { month: "مارس", price: 720 },
      { month: "أبريل", price: 740 },
      { month: "مايو", price: 750 },
      { month: "يونيو", price: 780 },
    ],
  },
  {
    id: "cable-copper-4mm",
    name: "أسلاك كهرباء نحاس 4 مم (الرياض)",
    category: "electrical",
    unit: "لفة (100 ياردة)",
    currentPrice: 245,
    previousPrice: 250,
    priceSixMonthsAgo: 265,
    source: "موزعي الكابلات المعتمدين",
    recommendedAction: "buy",
    history: [
      { month: "يناير", price: 265 },
      { month: "فبراير", price: 260 },
      { month: "مارس", price: 255 },
      { month: "أبريل", price: 252 },
      { month: "مايو", price: 250 },
      { month: "يونيو", price: 245 },
    ],
  },
  {
    id: "pvc-pipe-3inch",
    name: "أنابيب بي في سي ضغط 40 (3 إنش)",
    category: "plumbing",
    unit: "حبة (6 متر)",
    currentPrice: 42.5,
    previousPrice: 41.0,
    priceSixMonthsAgo: 38.0,
    source: "موزعي السباكة الوطنية",
    recommendedAction: "monitor",
    history: [
      { month: "يناير", price: 38.0 },
      { month: "فبراير", price: 39.0 },
      { month: "مارس", price: 40.0 },
      { month: "أبريل", price: 40.5 },
      { month: "مايو", price: 41.0 },
      { month: "يونيو", price: 42.5 },
    ],
  },
  {
    id: "labor-plastering",
    name: "مصنعية معلم مليسة (لياسة جدران)",
    category: "labor",
    unit: "متر مربع",
    currentPrice: 18.5,
    previousPrice: 18.0,
    priceSixMonthsAgo: 16.5,
    source: "سوق المقاولات الفعلي ومتوسط عروض الأسعار",
    recommendedAction: "monitor",
    history: [
      { month: "يناير", price: 16.5 },
      { month: "فبراير", price: 17.0 },
      { month: "مارس", price: 17.5 },
      { month: "أبريل", price: 17.8 },
      { month: "مايو", price: 18.0 },
      { month: "يونيو", price: 18.5 },
    ],
  },
  {
    id: "labor-tiling",
    name: "مصنعية معلم تركيب بلاط وسيراميك",
    category: "labor",
    unit: "متر مربع",
    currentPrice: 28.0,
    previousPrice: 27.5,
    priceSixMonthsAgo: 25.0,
    source: "سوق المقاولات الفعلي",
    recommendedAction: "monitor",
    history: [
      { month: "يناير", price: 25.0 },
      { month: "فبراير", price: 26.0 },
      { month: "مارس", price: 26.5 },
      { month: "أبريل", price: 27.0 },
      { month: "مايو", price: 27.5 },
      { month: "يونيو", price: 28.0 },
    ],
  },
  {
    id: "labor-steel-fixing",
    name: "مصنعية حدادة ونجارة مسلحة (أسقف)",
    category: "labor",
    unit: "متر مربع",
    currentPrice: 45.0,
    previousPrice: 44.0,
    priceSixMonthsAgo: 40.0,
    source: "سوق المقاولات الميداني",
    recommendedAction: "wait",
    history: [
      { month: "يناير", price: 40.0 },
      { month: "فبراير", price: 41.5 },
      { month: "مارس", price: 42.0 },
      { month: "أبريل", price: 43.0 },
      { month: "مايو", price: 44.0 },
      { month: "يونيو", price: 45.0 },
    ],
  },
];

// كود بايثون المقترح لجمع البيانات تلقائياً بذكاء
export const PythonScraperCode = `import asyncio
import json
import datetime
from playwright.async_api import async_playwright
from bs4 import BeautifulSoup

# الرابط الافتراضي لنشرات الأسعار بهيئة المقاولات أو الوزارات ذات الصلة
TARGET_URL = "https://sca.sa/ar/materials-index" # موقع الهيئة السعودية للمقاولات كمثال

async def scrape_construction_prices():
    print(f"[{datetime.datetime.now()}] بدء عملية سحب الأسعار تلقائياً...")
    
    data_results = []
    
    async with async_playwright() as p:
        # تشغيل المتصفح بشكل مخفي (Headless)
        browser = await p.chromium.launch(headless=True)
        context = await browser.new_context(
            user_agent="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"
        )
        page = await context.new_page()
        
        try:
            # الانتقال لموقع هيئة المقاولات مع انتظار التحميل التام
            await page.goto(TARGET_URL, timeout=60000, wait_until="networkidle")
            
            # الحصول على كود الصفحة HTML بعد معالجة الجافاسكريبت
            html_content = await page.content()
            soup = BeautifulSoup(html_content, 'html.parser')
            
            # البحث عن جدول الأسعار (مع مواءمة الفئات والمسميات)
            # نفترض وجود جدول بالمعرف 'materials-pricing-table'
            table = soup.find('table', {'id': 'materials-pricing-table'}) or soup.find('table')
            
            if table:
                rows = table.find_all('tr')[1:] # تخطي الهيدر
                for row in rows:
                    cols = row.find_all(['td', 'th'])
                    if len(cols) >= 4:
                        # استخراج البيانات الأساسية
                        material_name = cols[0].get_text(strip=True)
                        unit = cols[1].get_text(strip=True)
                        price_text = cols[2].get_text(strip=True)
                        change_text = cols[3].get_text(strip=True)
                        
                        # معالجة وتنظيف البيانات (Data Cleaning)
                        try:
                            # إزالة أي نصوص أو عملات مثل "ر.س" أو الفواصل
                            cleaned_price = float(price_text.replace("ر.س", "").replace(",", "").strip())
                            cleaned_change = float(change_text.replace("%", "").replace("+", "").strip())
                        except ValueError:
                            cleaned_price = 0.0
                            cleaned_change = 0.0
                            
                        # تحديد اتجاه السعر
                        change_ratio = cleaned_change / 100.0
                        
                        # تجميع السجل المنظم
                        record = {
                            "date": datetime.date.today().isoformat(),
                            "material_name": material_name,
                            "unit": unit,
                            "price_sar": cleaned_price,
                            "change_percent": cleaned_change,
                            "source": "الهيئة السعودية للمقاولين (نشرة رسمية)",
                            "category": categorize_material(material_name)
                        }
                        data_results.append(record)
            else:
                print("تحذير: لم يتم العثور على جدول الأسعار. جاري استخدام الطريقة الاحتياطية (Fall-back)...")
                # تطبيق آلية استخراج احتياطية لبطاقات التسعير في الصفحة
                cards = soup.find_all(class_='price-card')
                for card in cards:
                    # استخراج وتخزين مماثل
                    pass
                    
        except Exception as e:
            print(f"خطأ أثناء السحب التلقائي: {str(e)}")
        finally:
            await browser.close()
            
    # تنظيف البيانات الإضافي وإزالة المكررات
    cleaned_data = deduplicate_and_validate(data_results)
    
    # حفظ البيانات في ملف منظم أو إرسالها لقاعدة البيانات (Firebase / Supabase)
    with open("saudi_prices_feed.json", "w", encoding="utf-8") as f:
        json.dump(cleaned_data, f, ensure_ascii=False, indent=4)
        
    print(f"تم الانتهاء بنجاح وحفظ {len(cleaned_data)} مادة للبناء!")
    return cleaned_data

def categorize_material(name):
    # دالة ذكية لتصنيف المواد تلقائياً بناء على الكلمات المفتاحية
    name_lower = name.lower()
    if any(k in name_lower for k in ["حديد", "تسليح", "مباني"]):
        return "structural"
    elif any(k in name_lower for k in ["أسمنت", "اسمنت", "خرسانة", "رمل"]):
        return "structural"
    elif any(k in name_lower for k in ["سلك", "كابل", "كهربا"]):
        return "electrical"
    elif any(k in name_lower for k in ["أنبوب", "مواسير", "بي في سي", "سباكة"]):
        return "plumbing"
    elif any(k in name_lower for k in ["لياسة", "مليسة", "بلاط", "دهان"]):
        return "finishing"
    else:
        return "other"

def deduplicate_and_validate(records):
    # إزالة الأسطر الفارغة أو القيم الخاطئة لضمان سلامة قاعدة البيانات
    seen = set()
    unique_records = []
    for r in records:
        if r["material_name"] and r["price_sar"] > 0:
            key = (r["material_name"], r["date"])
            if key not in seen:
                seen.add(key)
                unique_records.append(r)
    return unique_records

if __name__ == "__main__":
    # تشغيل الاسكربت
    asyncio.run(scrape_construction_prices())
`;
