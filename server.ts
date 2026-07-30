import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// API Routes
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// AI Model Matchmaker endpoint
app.post("/api/ai-recommend", async (req, res) => {
  try {
    const { businessDescription, targetAudience, budgetRange } = req.body;

    if (!businessDescription) {
      res.status(400).json({ error: "يرجى كتابة وصف للنشاط التجاري" });
      return;
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      // Fallback response if API key is not configured yet
      res.json({
        recommendedModelIds: ["rest-01", "med-01", "real-01", "auto-01", "ecom-01"],
        explanationAr: "بناءً على نشاطك التجاري، ننصحك بالاختيار من النماذج الاحترافية الأكثر مبيعاً التي تضمن لك إبراز الخدمات وزيادة طلبات العملاء.",
        suggestedHeroHeadline: "موقعك الاحترافي الجديد جاهز للانطلاق",
        suggestedTagline: "جودة عالية، سرعة في التنفيذ، وتجربة مستخدم ممتازة",
        keyFeaturesTips: [
          "إضافة زر حجز أو طلب سريع عبر الواتساب",
          "توضيح عناوين وأسعار الخدمات بشفافية",
          "ربط خريطة جوجل ماب لسهولة الوصول"
        ]
      });
      return;
    }

    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
    
    const prompt = `أنت مستشار تقني واحترافي لإنشاء المواقع الإلكترونية بشركة WebCrea.
قام العميل بالوصف التالي لنشاطه التجاري أو مشروعه:
"${businessDescription}"
الفئة المستهدفة: ${targetAudience || 'العملاء في المغرب والوطن العربي'}
الميزانية التقديرية: ${budgetRange || 'متوسطة'}

لدينا النماذج التالية برؤوس المعرفات التالية:
- المطاعم والكافيهات: rest-01 (مطعم فاخر), rest-02 (مقهى وعصائر), rest-03 (وجبات سريعة وبرجر), rest-04 (مطعم تقليدي)
- الطب والعيادات: med-01 (عيادة أسنان), med-02 (مركز تخصصي), med-03 (استشارات نفسية), med-04 (مختبر تحاليل)
- العقارات والبناء: real-01 (وكالة عقارات فخمة), real-02 (كراء الشقق), real-03 (شركة مقاولات), real-04 (هندسة معمارية)
- السيارات والتأجير: auto-01 (تأجير سيارات فخمة), auto-02 (معرض سيارات), auto-03 (غسيل وتلميع), auto-04 (ديباناج وإغاثة)
- التجارة الإلكترونية: ecom-01 (ملابس وموضة), ecom-02 (إلكترونيات), ecom-03 (منتجات طبيعية), ecom-05 (صفحة منتج فريد COD)
- الرياضة واللياقة: fit-01 (نادي رياضي)
- التجميل والسبا: beauty-01 (مركز سبا وتجميل)
- الخدمات: serv-01 (مكتب محاماة)

يرجى إرجاع إجابة بملف JSON فقط بالتنسيق التالي:
{
  "recommendedModelIds": ["id1", "id2", "id3"],
  "explanationAr": "شرح مشجع وواضح باللغة العربية/الدارجة المغربية المفهومة للسبب في اختيار هذه النماذج",
  "suggestedHeroHeadline": "عنوان رئيسي جذاب مقترح لموقع العميل",
  "suggestedTagline": "شعارات فرعية مقترحة لموقعه",
  "keyFeaturesTips": ["نصيحة 1", "نصيحة 2", "نصيحة 3"]
}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json"
      }
    });

    const responseText = response.text || "{}";
    const data = JSON.parse(responseText);
    res.json(data);
  } catch (error) {
    console.error("AI Recommendation Error:", error);
    res.json({
      recommendedModelIds: ["rest-01", "med-01", "ecom-01"],
      explanationAr: "تم اختيار أفضل المواقع الأكثر ملاءمة لنشاطك التجاري.",
      suggestedHeroHeadline: "موقعك الاحترافي الجديد مع WebCrea",
      suggestedTagline: "صمم موقعك بطريقتك مع دعم متواصل",
      keyFeaturesTips: [
        "اختر التصميم المفضل لديك وقم بالمعاينة المباشرة",
        "تواصل معنا عبر الواتساب لتخصيص الألوان والمحتوى"
      ]
    });
  }
});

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
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
