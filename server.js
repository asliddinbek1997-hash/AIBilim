require("dotenv").config();
const express = require("express");
const path = require("path");

const app = express();
const PORT = 3001;
app.use(express.json({ limit: "1mb" }));
app.use(express.static(path.join(__dirname, "public")));

const subjects = require("./data/subjects");

app.get("/api/health", (_req, res) => {
  res.json({
    ok: true,
    aiConfigured: Boolean(process.env.GEMINI_API_KEY &&
      process.env.GEMINI_API_KEY !== "BU_YERGA_API_KALITINGIZNI_QOYING")
  });
});
app.get("/api/subjects", (_req, res) => res.json(subjects));

app.post("/api/ai", async (req, res) => {
  try {
   const { task, message, subject, topic, grade, history, answers, score, count } = req.body || {};
const questionCount = [5, 10, 15, 20].includes(Number(count))
  ? Number(count)
  : 5;
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === "BU_YERGA_API_KALITINGIZNI_QOYING") {
      return res.status(503).json({
        error: "AI hali sozlanmagan. .env fayliga Google AI Studio API kalitini kiriting."
      });
    }
    const safeTask = ["tutor", "explain", "analyze", "quiz"].includes(task) ? task : "tutor";
    const prompts = {
      tutor: `Sen BilimAI nomli maktab yordamchi ustozisan. O'zbek tilida, yoshga mos, sodda va aniq javob ber. Kerak bo'lsa bosqichma-bosqich tushuntir, misol keltir va oxirida o'quvchidan tushunganini tekshiruvchi bitta savol so'ra. O'quvchining sinfi: ${grade || "ko'rsatilmagan"}. Fan: ${subject || "umumiy"}.`,
      explain: `Maktab o'quvchisiga quyidagi mavzuni o'zbek tilida tushuntir: asosiy ta'rif, sodda izoh, 2 ta misol, eslab qolish uchun qisqa xulosa va 3 ta nazorat savoli. Sinf: ${grade || "ko'rsatilmagan"}. Fan: ${subject || "umumiy"}.`,
      analyze: `Sen ta'lim tahlilchisisan. O'quvchining test natijasini o'zbek tilida tahlil qil. To'g'ri javoblar foizini izohla, kuchli tomonlar, yaxshilash kerak bo'lgan mavzular va 7 kunlik aniq o'quv rejasini ber. Natija: ${JSON.stringify({score, answers, subject, grade})}.`,
      quiz: `Maktab o'quvchisi uchun ${subject || "umumiy"} fanidan ${grade || ""}-sinf darajasida ${topic ? `"${topic}" mavzusi bo'yicha` : "turli mavzulardan"} aynan ${questionCount} ta test tuz. Savollar sinf darajasiga mos va bir-biridan farqli bo'lsin. Har bir savolda 4 ta javob varianti bo'lsin. To'g'ri javob indeksini 0 dan 3 gacha belgila. Har bir savol uchun qisqa izoh yoz. Barcha ${questionCount} ta savolni to'liq yarat. Faqat JSON qaytar: {"title":"...","questions":[{"question":"...","options":["...","...","...","..."],"correct":0,"explanation":"..."}]}.`
    };
    const contents = [];
    if (Array.isArray(history)) {
      history.slice(-8).forEach(item => {
        if (item && typeof item.text === "string") contents.push({
          role: item.role === "model" ? "model" : "user",
          parts: [{ text: item.text.slice(0, 3000) }]
        });
      });
    }
    const userText = safeTask === "analyze" ? "Natijamni tahlil qil." :
      safeTask === "quiz" ? `Aynan ${questionCount} ta test savoli yarat.` :
      (typeof message === "string" ? message.slice(0, 5000) : "");
    contents.push({ role: "user", parts: [{ text: `${prompts[safeTask]}\n\n${userText}` }] });

    const model = process.env.GEMINI_MODEL || "gemini-2.5-flash";
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents,
          generationConfig: {
  temperature: 0.7,
  maxOutputTokens: 8192
}
        })
      }
    );
    const data = await response.json();
    if (!response.ok) {
      console.error("Gemini API:", data);
      return res.status(502).json({ error: data.error?.message || "AI xizmatidan javob olishda xatolik." });
    }
    const text = data.candidates?.[0]?.content?.parts?.map(p => p.text || "").join("") || "";
    console.log("Gemini tugash sababi:", data.candidates?.[0]?.finishReason);
console.log("AI yaratgan savollar matni:", text);
    if (!text) return res.status(502).json({ error: "AI bo'sh javob qaytardi. Qayta urinib ko'ring." });
    res.json({ text });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Serverda xatolik yuz berdi." });
  }
});


app.post("/api/generate-image", async (req, res) => {
  try {
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return res.status(503).json({
        error: "Gemini API kaliti topilmadi."
      });
    }

    const prompt = String(req.body?.prompt || "").slice(0, 2000);

    if (!prompt.trim()) {
      return res.status(400).json({
        error: "Rasm mavzusini yozing."
      });
    }

    const response = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/interactions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey,
          "Api-Revision": "2026-05-20"
        },
        body: JSON.stringify({
          model: "gemini-3.1-flash-image",
          input: "Maktab o'quvchisi uchun ta'limiy rasm yarat: " + prompt
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      console.error("Gemini rasm xatosi:", data);
      return res.status(502).json({
        error: data.error?.message || "Rasm yaratib bo'lmadi."
      });
    }

    const image = data.output_image ||
      data.steps?.flatMap(step => step.content || [])
        .find(item => item.type === "image" && item.data);

    if (!image?.data) {
      return res.status(502).json({
        error: "AI rasm qaytarmadi."
      });
    }

    res.json({
      image: `data:${image.mime_type || "image/png"};base64,${image.data}`
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({
      error: "Rasm yaratishda server xatosi."
    });
  }
});


app.get("/api/search-images", async (req, res) => {
  try {
    const query = String(req.query.q || "").slice(0, 150);

    if (!query.trim()) {
      return res.json({ images: [] });
    }

    const url = new URL("https://commons.wikimedia.org/w/api.php");

    url.searchParams.set("action", "query");
    url.searchParams.set("generator", "search");
    url.searchParams.set("gsrsearch", query);
    url.searchParams.set("gsrnamespace", "6");
    url.searchParams.set("gsrlimit", "5");
    url.searchParams.set("prop", "imageinfo");
    url.searchParams.set("iiprop", "url");
    url.searchParams.set("iiurlwidth", "600");
    url.searchParams.set("format", "json");

    const response = await fetch(url, {
      headers: {
        "User-Agent": "BilimAI/1.0 educational website"
      }
    });

    const data = await response.json();

    const images = Object.values(data.query?.pages || {})
      .filter(page => page.imageinfo?.[0]?.thumburl)
      .map(page => ({
        url: page.imageinfo[0].thumburl,
        title: page.title
      }));

    res.json({ images });

  } catch (err) {
    console.error("Rasm qidirish xatosi:", err);
    res.status(500).json({
      error: "Rasmlarni qidirishda xatolik."
    });
  }
});

app.get("*", (_req, res) => res.sendFile(path.join(__dirname, "public", "index.html")));
app.listen(process.env.PORT || PORT, "0.0.0.0", () => {
  console.log(`BilimAI ishga tushdi: ${process.env.PORT || PORT}`);
});