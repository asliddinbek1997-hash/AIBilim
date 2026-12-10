
const fan = (id, name, icon, color, topicsByGrade) => ({
  id,
  name,
  icon,
  color,
  topicsByGrade,
  topics: [...new Set(Object.values(topicsByGrade).flat())]
});

module.exports = [

  // 1. FILOLOGIYA FANLARI
  fan("language", "Ona tili", "A", "pink", {
    1: ["Alifbo", "Unli va undosh tovushlar", "Bo‘g‘in", "So‘z va gap"],
    2: ["So‘z tarkibi", "So‘z turkumlari bilan tanishuv", "Gap", "Imlo"],
    3: ["Ot", "Sifat", "Fe’l", "Gap bo‘laklari"],
    4: ["So‘z turkumlari", "Kelishiklar", "Fe’l zamonlari", "Matn tuzish"],
    5: ["Fonetika", "Leksikologiya", "Morfologiya", "Sintaksis"],
    6: ["So‘z yasalishi", "Mustaqil so‘z turkumlari", "Olmosh", "Ravish"],
    7: ["Fe’l", "Sifatdosh", "Ravishdosh", "Yordamchi so‘zlar"],
    8: ["Gap bo‘laklari", "Sodda gap", "Uyushiq bo‘laklar", "Undalma"],
    9: ["Qo‘shma gap", "Bog‘langan qo‘shma gap", "Ergashgan qo‘shma gap"],
    10: ["Nutq uslublari", "Matn sintaksisi", "Til birliklari"],
    11: ["Nutq madaniyati", "Uslubiyat", "Murakkab sintaktik qurilmalar"]
  }),

  fan("reading", "O‘qish savodxonligi", "📖", "orange", {
    1: ["Harf va tovush", "Bo‘g‘inlab o‘qish", "So‘zlarni o‘qish", "Qisqa matn"],
    2: ["Matnni ifodali o‘qish", "Hikoya mazmuni", "She’r o‘qish"],
    3: ["Matn tahlili", "Asosiy fikr", "Qahramonlar tavsifi"],
    4: ["Badiiy matn", "Axborot matni", "Mustaqil mutolaa"]
  }),

  fan("literature", "Adabiyot", "✎", "rose", {
    5: ["Xalq og‘zaki ijodi", "Ertaklar", "Maqollar", "She’r"],
    6: ["Afsona va rivoyatlar", "Mumtoz adabiyot", "Hikoya"],
    7: ["Adabiy janrlar", "G‘azal", "Doston", "Badiiy tasvir"],
    8: ["O‘zbek mumtoz adabiyoti", "Jahon adabiyoti", "Roman"],
    9: ["Adabiy jarayon", "She’riy san’atlar", "Dramatik asarlar"],
    10: ["XX asr adabiyoti", "Nasriy asarlar", "Adabiy tahlil"],
    11: ["Mustaqillik davri adabiyoti", "Jahon adabiyoti", "Badiiy tahlil"]
  }),

  fan("russian", "Rus tili", "Я", "blue", {
    2: ["Rus alifbosi", "Salomlashish", "Oddiy so‘zlar"],
    3: ["Otlar", "Sifatlar", "Sonlar", "Sodda gaplar"],
    4: ["Fe’llar", "Olmoshlar", "Gap tuzish"],
    5: ["Otlarning jinsi", "Kelishiklar", "Fe’l zamonlari"],
    6: ["So‘z turkumlari", "Gap bo‘laklari", "Matn tuzish"],
    7: ["Fe’l turlari", "Sifat va ravish", "Murakkab gap"],
    8: ["Sintaksis", "Qo‘shma gaplar", "Imlo"],
    9: ["Nutq uslublari", "Matn tahlili", "Insho"],
    10: ["Grammatika", "Rasmiy uslub", "Nutq madaniyati"],
    11: ["Murakkab sintaksis", "Adabiy nutq", "Mustaqil matn"]
  }),

  fan("english", "Chet tili", "EN", "indigo", {
    1: ["Alphabet", "Greetings", "Numbers", "Colors"],
    2: ["Family", "Animals", "School", "Simple words"],
    3: ["Daily routine", "Present Simple", "Food", "Time"],
    4: ["Present Continuous", "There is / There are", "My house"],
    5: ["Past Simple", "Present Simple", "Vocabulary", "Reading"],
    6: ["Future Simple", "Comparatives", "Countable nouns"],
    7: ["Present Perfect", "Modal verbs", "Adverbs"],
    8: ["Past Continuous", "Passive Voice", "Conditionals"],
    9: ["Reported Speech", "Relative clauses", "Writing"],
    10: ["Advanced Grammar", "Essay Writing", "Listening"],
    11: ["Academic English", "Complex Grammar", "Speaking"]
  }),

  // 2. IJTIMOIY FANLAR
  fan("history_stories", "Tarixdan hikoyalar", "⌛", "orange", {
    5: ["Tarix nima?", "Qadimgi odamlar", "Ilk davlatlar", "Tarixiy manbalar"]
  }),

  fan("ancient_history", "Qadimgi dunyo tarixi", "🏛", "amber", {
    6: ["Qadimgi Misr", "Mesopotamiya", "Qadimgi Hindiston", "Qadimgi Xitoy", "Yunoniston", "Rim"]
  }),

  fan("uz_history", "O‘zbekiston tarixi", "🇺🇿", "green", {
    7: ["Qadimgi O‘zbekiston", "Qadimgi davlatlar", "Buyuk ipak yo‘li"],
    8: ["O‘rta asrlar", "Amir Temur davri", "Xonliklar"],
    9: ["Rossiya imperiyasi davri", "Jadidchilik", "Mustaqillik"],
    10: ["Mustaqil O‘zbekiston", "Davlat qurilishi", "Islohotlar"],
    11: ["Zamonaviy O‘zbekiston", "Tarixiy jarayonlar", "Mustaqillik taraqqiyoti"]
  }),

  fan("world_history", "Jahon tarixi", "🌍", "cyan", {
    7: ["O‘rta asrlar dunyosi", "Yevropa davlatlari", "Sharq mamlakatlari"],
    8: ["Buyuk geografik kashfiyotlar", "Sanoat inqilobi", "Yangi davr"],
    9: ["Birinchi jahon urushi", "Ikkinchi jahon urushi", "XX asr"],
    10: ["Zamonaviy dunyo", "Xalqaro munosabatlar", "Jahon iqtisodiyoti"],
    11: ["XXI asr tarixi", "Globallashuv", "Xalqaro tashkilotlar"]
  }),

  fan("law", "Davlat va huquq asoslari", "⚖", "slate", {
    8: ["Davlat tushunchasi", "Konstitutsiya", "Inson huquqlari"],
    9: ["Huquq normalari", "Fuqarolik huquqi", "Mehnat huquqi"],
    10: ["Davlat boshqaruvi", "Saylov huquqi", "Qonun ustuvorligi"],
    11: ["Huquqiy davlat", "Fuqarolik jamiyati", "Xalqaro huquq"]
  }),

  fan("civics", "Tarbiya", "♡", "amber", {
    1: ["Odob", "Salomlashish", "Do‘stlik"],
    2: ["Hurmat", "Oila", "Tozalik"],
    3: ["Vatanparvarlik", "Mehr-oqibat", "Mas’uliyat"],
    4: ["Yaxshi xulq", "Tabiatni asrash", "Jamoada ishlash"],
    5: ["Odob-axloq", "Muloqot", "Vatan tuyg‘usi"],
    6: ["Mas’uliyat", "Huquq va burch", "Do‘stlik"],
    7: ["Insoniy fazilatlar", "Bag‘rikenglik", "Oila qadriyatlari"],
    8: ["Fuqarolik mas’uliyati", "Internet odobi", "Sog‘lom turmush"],
    9: ["Kasb tanlash", "Huquqiy madaniyat", "Yetakchilik"],
    10: ["Jamiyat va shaxs", "Ijtimoiy mas’uliyat", "Ma’naviyat"],
    11: ["Hayotiy maqsadlar", "Fuqarolik pozitsiyasi", "Oilaviy mas’uliyat"]
  }),

  // 3. ANIQ FANLAR
  fan("math", "Matematika", "∑", "violet", {
    1: ["1 dan 10 gacha sonlar", "Sonlarni taqqoslash", "Qo‘shish", "Ayirish", "Geometrik shakllar"],
    2: ["Ikki xonali sonlar", "Qo‘shish va ayirish", "Ko‘paytirish", "Bo‘lish", "Uzunlik"],
    3: ["Uch xonali sonlar", "Ko‘paytirish va bo‘lish", "Amallar tartibi", "Kasrlar", "Perimetr"],
    4: ["Ko‘p xonali sonlar", "Oddiy kasrlar", "O‘lchov birliklari", "Tenglamalar"],
    5: ["Natural sonlar", "Bo‘linish belgilari", "Oddiy kasrlar", "O‘nli kasrlar", "Foizlar"],
    6: ["Butun sonlar", "Ratsional sonlar", "Nisbat", "Proporsiya", "Foizga doir masalalar"]
  }),

  fan("algebra", "Algebra", "x²", "violet", {
    7: ["Birhad va ko‘phadlar", "Chiziqli tenglamalar", "Funksiya", "Tengsizliklar"],
    8: ["Kvadrat ildizlar", "Kvadrat tenglamalar", "Algebraik kasrlar"],
    9: ["Kvadrat funksiya", "Tenglamalar sistemasi", "Progressiyalar"],
    10: ["Darajali funksiya", "Logarifmlar", "Trigonometrik funksiyalar", "Hosila"],
    11: ["Limit", "Hosila tatbiqlari", "Integral", "Logarifmik tenglamalar"]
  }),

  fan("geometry", "Geometriya", "△", "cyan", {
    7: ["Nuqta va to‘g‘ri chiziq", "Burchaklar", "Uchburchaklar"],
    8: ["To‘rtburchaklar", "Pifagor teoremasi", "Aylana"],
    9: ["Uchburchaklar o‘xshashligi", "Aylana va doira", "Trigonometrik munosabatlar"],
    10: ["Fazoviy jismlar", "Ko‘pyoqlar", "Koordinatalar"],
    11: ["Prizma va piramida", "Silindr va konus", "Shar", "Fazoviy geometriya"]
  }),

  fan("informatics", "Informatika va axborot texnologiyalari", "⌘", "slate", {
    4: ["Kompyuter bilan tanishuv", "Axborot", "Klaviatura va sichqoncha"],
    5: ["Kompyuter qurilmalari", "Fayl va papkalar", "Internet"],
    6: ["Matn muharriri", "Taqdimot", "Algoritmlar"],
    7: ["Dasturlash asoslari", "Scratch", "Ma’lumotlar"],
    8: ["Python asoslari", "O‘zgaruvchilar", "Shart operatorlari"],
    9: ["Sikllar", "Ro‘yxatlar", "Funksiyalar"],
    10: ["Ma’lumotlar bazasi", "Veb dasturlash", "Tarmoqlar"],
    11: ["Algoritmlarni tahlil qilish", "Dastur yaratish", "Kiberxavfsizlik"]
  }),

  // 4. TABIIY VA IQTISODIY FANLAR
  fan("science", "Tabiiy fan (Science)", "🔬", "green", {
    1: ["Atrofimizdagi olam", "O‘simliklar", "Hayvonlar"],
    2: ["Tabiat va fasllar", "Suv va havo", "Inson tanasi"],
    3: ["Moddalar", "Yer va osmon", "Tabiat hodisalari"],
    4: ["Ekotizim", "Energiya", "Tabiiy resurslar"],
    5: ["Modda va uning xossalari", "Kuch va energiya", "Tirik organizmlar"],
    6: ["Hujayra", "Moddalar aylanishi", "Fizik va kimyoviy hodisalar"]
  }),

  fan("physics", "Fizika", "⚛", "blue", {
    7: ["Fizik kattaliklar", "Mexanik harakat", "Tezlik", "Zichlik", "Kuch"],
    8: ["Elektr zaryadi", "Elektr toki", "Elektr zanjiri", "Kuchlanish", "Magnit hodisalar"],
    9: ["Mexanik tebranishlar", "To‘lqinlar", "Tovush", "Yorug‘lik", "Optika"],
    10: ["Kinematika", "Dinamika", "Impuls", "Ish va energiya", "Termodinamika"],
    11: ["Elektrostatika", "Elektr toki", "Elektromagnit induksiya", "Atom fizikasi"]
  }),

  fan("astronomy", "Astronomiya", "🌌", "indigo", {
    11: ["Quyosh sistemasi", "Yulduzlar", "Galaktikalar", "Koinotning tuzilishi"]
  }),

  fan("chemistry", "Kimyo", "⚗", "green", {
    7: ["Moddalar", "Atom va molekula", "Kimyoviy elementlar"],
    8: ["Davriy jadval", "Kimyoviy bog‘lanish", "Kimyoviy formulalar"],
    9: ["Kimyoviy reaksiyalar", "Kislotalar", "Asoslar", "Tuzlar"],
    10: ["Organik kimyo", "Uglevodorodlar", "Spirtlar"],
    11: ["Polimerlar", "Kimyoviy muvozanat", "Elektroliz"]
  }),

  fan("biology", "Biologiya", "♧", "lime", {
    7: ["Hujayra", "O‘simliklar", "Zamburug‘lar", "Bakteriyalar"],
    8: ["Hayvonlar", "Umurtqali hayvonlar", "Ekologiya"],
    9: ["Inson organizmi", "Organlar sistemasi", "Genetika"],
    10: ["Evolyutsiya", "Irsiyat", "O‘zgaruvchanlik"],
    11: ["Molekulyar biologiya", "Genetika", "Ekosistemalar"]
  }),

  fan("geography", "Geografiya", "◎", "cyan", {
    5: ["Yer va xarita", "Globus", "Tabiat hodisalari"],
    6: ["Materiklar", "Okeanlar", "Yerning ichki tuzilishi"],
    7: ["Dunyo tabiiy geografiyasi", "Iqlim", "Tabiiy zonalar"],
    8: ["O‘zbekiston geografiyasi", "Tabiiy resurslar", "Aholi"],
    9: ["Jahon iqtisodiy geografiyasi", "Davlatlar", "Sanoat"],
    10: ["Jahon xo‘jaligi", "Demografiya", "Transport"],
    11: ["Global muammolar", "Mintaqaviy rivojlanish", "Geosiyosat"]
  }),

  fan("economics", "Iqtisodiy bilim asoslari", "💰", "green", {
    10: ["Iqtisodiyot nima?", "Talab va taklif", "Bozor", "Pul"],
    11: ["Tadbirkorlik", "Soliq", "Bank tizimi", "Shaxsiy moliya"]
  }),

  fan("business", "Tadbirkorlik asoslari", "📈", "orange", {
    11: ["Biznes g‘oya", "Biznes reja", "Marketing", "Moliyaviy rejalashtirish"]
  }),

  // 5. AMALIY FANLAR
  fan("music", "Musiqa madaniyati", "♫", "rose", {
    1: ["Musiqa tovushlari", "Qo‘shiqlar", "Ritm"],
    2: ["Musiqa asboblari", "Xalq qo‘shiqlari"],
    3: ["Nota bilan tanishuv", "Musiqa janrlari"],
    4: ["Musiqa tarixi", "Ansambl"],
    5: ["Musiqa san’ati", "Maqom"],
    6: ["Jahon musiqasi", "Musiqiy janrlar"],
    7: ["O‘zbek musiqa merosi", "Bastakorlar"]
  }),

  fan("art", "Tasviriy san’at", "🎨", "rose", {
    1: ["Ranglar", "Chiziqlar", "Oddiy rasmlar"],
    2: ["Shakllar", "Ranglar uyg‘unligi"],
    3: ["Manzara", "Natyurmort"],
    4: ["Tasviriy san’at turlari", "Kompozitsiya"],
    5: ["Rangtasvir", "Grafika"],
    6: ["Amaliy bezak san’ati", "Naqsh"],
    7: ["San’at tarixi", "Ijodiy loyiha"]
  }),

  fan("drawing", "Chizmachilik", "📐", "blue", {
    8: ["Chizma geometriya", "Chiziq turlari", "Masshtab"],
    9: ["Proyeksiyalar", "Kesim va qirqim", "Texnik chizma"]
  }),

  fan("technology", "Texnologiya", "🔧", "orange", {
    1: ["Qog‘oz bilan ishlash", "Oddiy buyumlar yasash"],
    2: ["Tabiiy materiallar", "Mehnat xavfsizligi"],
    3: ["Buyum tayyorlash", "Asboblar"],
    4: ["Loyiha yaratish", "Materiallar"],
    5: ["Texnik modellashtirish", "Tikuvchilik asoslari"],
    6: ["Yog‘och va metall", "Maishiy texnika"],
    7: ["Dizayn", "Konstruktorlik", "Amaliy loyiha"],
    8: ["Kasb-hunar", "Texnologik jarayon"],
    9: ["Loyihalash", "Ishlab chiqarish", "Tadbirkorlik"]
  }),

  fan("pe", "Jismoniy tarbiya", "⚽", "green", {
    1: ["Saf mashqlari", "Yugurish", "Sakrash", "Harakatli o‘yinlar"],
    2: ["Gimnastika", "Yugurish", "To‘p bilan o‘yinlar"],
    3: ["Yengil atletika", "Harakatli o‘yinlar", "Chidamlilik"],
    4: ["Sport o‘yinlari", "Gimnastika", "Jismoniy sifatlar"],
    5: ["Futbol", "Voleybol", "Basketbol", "Yengil atletika"],
    6: ["Sport texnikasi", "Kuch va tezlik", "Gimnastika"],
    7: ["Jamoaviy sport", "Chidamlilik", "Sog‘lom turmush"],
    8: ["Sport qoidalari", "Jismoniy tayyorgarlik"],
    9: ["Sport taktikasi", "Jismoniy rivojlanish"],
    10: ["Sport mashg‘ulotlari", "Sog‘lom turmush tarzi"],
    11: ["Jismoniy tayyorgarlik", "Sport madaniyati"]
  }),

  fan("preparation", "Chaqiruvga qadar boshlang‘ich tayyorgarlik", "🎖", "slate", {
    10: ["Harbiy xizmat asoslari", "Saf tayyorgarligi", "Fuqarolik muhofazasi"],
    11: ["Harbiy nizomlar", "Vatan himoyasi", "Favqulodda vaziyatlar"]
  })

];
