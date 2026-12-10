# BilimAI — ishga tushirish qo'llanmasi

Bu loyiha Visual Studio Code (VS Code) uchun tayyorlangan Node.js + Express web-ilovadir.

## 1. Kerakli dasturlar
- Node.js 18 yoki undan yangi versiya: https://nodejs.org/
- Visual Studio Code: https://code.visualstudio.com/
- Internet aloqasi (Gemini AI uchun)

## 2. Loyihani ochish
1. ZIP faylni kompyuteringizga yuklab, `BilimAI` papkasiga chiqaring.
2. VS Code dasturini oching.
3. `File` → `Open Folder` orqali `BilimAI` papkasini tanlang.
4. VS Code ichida `Terminal` → `New Terminal` ni bosing.

## 3. Kutubxonalarni o'rnatish
Terminalga quyidagini yozing:
```bash
npm install
```

## 4. AI ustozni ulash
1. https://aistudio.google.com/app/apikey sahifasiga kiring.
2. Google hisobingiz bilan kiring va API key yarating.
3. Loyiha papkasida `.env.example` faylidan nusxa oling va nusxasini `.env` deb nomlang.
4. `.env` faylini ochib, `GEMINI_API_KEY=` dan keyin o'z kalitingizni joylashtiring.
5. Kalitni hech kimga yubormang va GitHub'ga `.env` faylini yuklamang.
6. Model nomi ishlamasa, Google AI Studio'da mavjud model nomiga moslab `GEMINI_MODEL` qiymatini o'zgartiring.

## 5. Saytni ishga tushirish
Terminalda:
```bash
npm start
```
Brauzerda quyidagi manzilni oching:
http://localhost:3000

Ishlab chiqish rejimi:
```bash
npm run dev
```

## 6. Nimalar ishlaydi?
- O'quvchi profili va sinfini saqlash (shu brauzerda).
- 12 ta fan va har bir fan uchun boshlang'ich mavzular ro'yxati.
- Gemini API orqali AI ustoz bilan suhbat.
- Mavzuni AI yordamida tushuntirish uchun savol yuborish.
- Tezkor namunaviy testlar va AI yaratadigan testlar.
- Test natijalari, to'g'ri javoblar va izohlar.
- AI yordamida natijani tahlil qilish va tavsiya olish.
- Brauzerda testlar tarixi va umumiy statistika.

## 7. Muhim eslatmalar
- Bu birinchi ishga tushadigan MVP versiya: maktab uchun asosiy o'quv oqimlari mavjud.
- Profil va test tarixi hozircha joriy brauzerning `localStorage` xotirasida saqlanadi. Bir nechta qurilmadan foydalanish, o'quvchi/o'qituvchi rollari, sinf jurnali va markaziy ma'lumotlar bazasi uchun Firebase yoki boshqa backend ulash kerak.
- AI javoblari Gemini API va internetga bog'liq. Google hisobingizdagi API kvota, mavjud model va xizmat shartlari amal хийнadi.
- AI tomonidan yaratilgan savol va tushuntirishlarda xato bo'lishi mumkin. O'qituvchi yoki darslik bilan tekshirish tavsiya etiladi.
- API kalit serverda `.env` faylida turadi; uni frontend kodiga yozmang.
