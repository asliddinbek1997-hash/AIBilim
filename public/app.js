
const $ = (s, root=document) => root.querySelector(s);
const $$ = (s, root=document) => [...root.querySelectorAll(s)];

const state = {
  page:"home",
  subjects:[],
  profile:JSON.parse(localStorage.getItem("bilimai-profile") || JSON.stringify({name:"O'quvchi",grade:""})),
  history:[],
  activeSubject:null,
  quiz:null,
  results:JSON.parse(localStorage.getItem("bilimai-results") || "[]")
};
let homeTemplate = "";
const colors = {
  violet:["#f0ebff","#7658df"],
  blue:["#eaf2ff","#477bd4"],
  green:["#e7f8ef","#2eaa70"],
  lime:["#eff8df","#78a83a"],
  orange:["#fff1e1","#d78a31"],
  cyan:["#e4f8fb","#299eae"],
  pink:["#ffedf5","#d65f9c"],
  rose:["#fff0ee","#d86c61"],
  indigo:["#eeefff","#6067c9"],
  slate:["#edf0f5","#657287"],
  amber:["#fff6df","#bd8b2f"]
};

const sampleQuestions = [
  {q:"12 × 8 nechaga teng?",o:["86","96","108","92"],a:1,e:"12 × 8 = 96."},
  {q:"Kasrning maxraji nimani bildiradi?",o:["Olingan qismlar sonini","Butun nechta teng qismga bo'linganini","Yig'indini","Ayirmani"],a:1,e:"Maxraj butun nechta teng qismga bo'linganini bildiradi."},
  {q:"Uchburchak ichki burchaklari yig'indisi nechaga teng?",o:["90°","180°","270°","360°"],a:1,e:"Har qanday uchburchak ichki burchaklari yig'indisi 180°."},
  {q:"1 kilometr necha metr?",o:["100","1000","10 000","100"],a:1,e:"1 km = 1000 metr."},
  {q:"200 ning 25 foizi qancha?",o:["25","40","50","75"],a:2,e:"200 × 25 / 100 = 50."}
];

// Tanlangan sinfni raqamga aylantirish
function getGradeNumber(){
  return Number(
    String(state.profile.grade || "").match(/\d+/)?.[0] || 0
  );
}

// Tanlangan sinfga mos mavzularni olish
function getTopicsForGrade(subject, grade){
  const gradeTopics = subject.topicsByGrade?.[grade];

  if(Array.isArray(gradeTopics)){
    return gradeTopics;
  }

  return Array.isArray(subject.topics) ? subject.topics : [];
}

function toast(msg){
  const el=$("#toast");
  el.textContent=msg;
  el.classList.add("show");
  setTimeout(()=>el.classList.remove("show"),2800);
}

function esc(s){
  return String(s).replace(/[&<>"']/g,c=>({
    "&":"&amp;",
    "<":"&lt;",
    ">":"&gt;",
    '"':"&quot;",
    "'":"&#39;"
  }[c]));
}


function updateProfile(){
  const name = $("#profileName");
  const grade = $("#profileGrade");

  if(name) name.textContent = state.profile.name;

  if(grade){
    grade.textContent = state.profile.grade
      ? state.profile.grade + "-sinf"
      : "Sinf tanlanmagan";
  }
}

function getAchievements(){
  const results = state.results || [];
  const totalTests = results.length;
  const perfectTests = results.filter(x=>x.percent===100).length;

  return [
    {
      name:"Boshlovchi",
      icon:"🥉",
      description:"3 ta test ishlash",
      unlocked:totalTests>=3
    },
    {
      name:"Faol o'quvchi",
      icon:"🥈",
      description:"10 ta test ishlash",
      unlocked:totalTests>=10
    },
    {
      name:"Bilimdon",
      icon:"🥇",
      description:"20 ta test ishlash",
      unlocked:totalTests>=20
    },
    {
      name:"Mukammal natija",
      icon:"💯",
      description:"100% natija olish",
      unlocked:perfectTests>=1
    }
  ];
}



function renderAchievements(){
  const list = $("#achievementsList");
  if(!list) return;

  const achievements = getAchievements();

  list.innerHTML = achievements.map(a=>`
    <div style="
      display:flex;
      align-items:center;
      gap:12px;
      padding:12px;
      margin:8px 0;
      border-radius:12px;
      border:1px solid ${a.unlocked?"#249c69":"#88888844"};
      opacity:${a.unlocked?1:0.55};
    ">
      <div style="font-size:30px">${a.icon}</div>
      <div style="flex:1">
        <b>${esc(a.name)}</b>
        <p style="font-size:11px;margin:5px 0;color:#9299a8">
          ${esc(a.description)}
        </p>
      </div>
      <span style="font-size:11px;color:${a.unlocked?"#249c69":"#9299a8"}">
        ${a.unlocked?"✓ Ochildi":"🔒 Yopiq"}
      </span>
    </div>
  `).join("");
}

function openModal(){
  $("#nameInput").value =
    state.profile.name==="O'quvchi" ? "" : state.profile.name;

  $("#gradeInput").value = state.profile.grade;

  $("#modal").classList.add("show");

  renderAchievements();
}


// Fan kartasi
function card(s){
  const c=colors[s.color]||colors.violet;
  const topics=getTopicsForGrade(s,getGradeNumber());

  return `
    <button class="subject-card" data-subject="${s.id}">
      <span class="subject-icon" style="background:${c[0]};color:${c[1]}">${esc(s.icon)}</span>
      <b>${esc(s.name)}</b>
      <small>${topics.length} ta mavzu</small>
    </button>
  `;
}

// Bosh sahifa
function renderHome(){
  const stats=state.results;
  const grade=getGradeNumber();

  $("#statSubjects").textContent=new Set(stats.map(x=>x.subject)).size;
  $("#statTests").textContent=stats.length;

  $("#statScore").textContent=stats.length
    ? Math.round(stats.reduce((a,x)=>a+x.percent,0)/stats.length)+"%"
    : "0%";

  const homeSubjects=grade
    ? state.subjects.filter(s=>getTopicsForGrade(s,grade).length)
    : state.subjects;

  $("#homeSubjects").innerHTML=homeSubjects.slice(0,8).map(card).join("");

  bindSubjects();
}

// Sahifalar orasida o'tish
function navigate(page){
  state.page=page;

  const pageName=$("#pageName");

  if(pageName){
    pageName.textContent=({
      home:"Bosh sahifa",
      tutor:"AI ustoz",
      subjects:"Fanlar va mavzular",
      tests:"Test sinovlari",
      analytics:"Bilim tahlili"
    })[page];
  }

  $$(".nav-item").forEach(b=>
    b.classList.toggle("active",b.dataset.page===page)
  );

  $("#sidebar").classList.remove("open");

  if(page==="home"){
  $("#content").innerHTML = homeTemplate;
  renderHome();
}
  if(page==="subjects")renderSubjects();
  if(page==="tutor")renderTutor();
  if(page==="tests")renderTests();
  if(page==="analytics")renderAnalytics();
}

function bindSubjects(){
  $$("[data-subject]").forEach(b=>{
    b.onclick=()=>{
      state.activeSubject=state.subjects.find(
        s=>s.id===b.dataset.subject
      );

      navigate("tutor");

      $("#chatInput").value=state.activeSubject.name+" fanidan ";
      $("#chatInput").focus();
    };
  });
}

// Fanlar va sinfga mos mavzular
function renderSubjects(){
  const grade=getGradeNumber();

  if(!grade || grade<1 || grade>11){
    $("#content").innerHTML=`
      <h1 class="page-title">Fanlar va mavzular</h1>
      <p class="page-subtitle">
        Fanlarni ko'rish uchun avval profilingizdan sinfni tanlang.
      </p>
    `;
    return;
  }

  const gradeSubjects=state.subjects.filter(
    s=>getTopicsForGrade(s,grade).length>0
  );

  if(!gradeSubjects.length){
    $("#content").innerHTML=`
      <h1 class="page-title">${grade}-sinf fanlari</h1>
      <p class="page-subtitle">
        Bu sinf uchun hozircha fanlar topilmadi.
      </p>
    `;
    return;
  }

  $("#content").innerHTML=`
    <h1 class="page-title">${grade}-sinf fanlari</h1>
    <p class="page-subtitle">
      Sizning sinfingizga mos fanlar va mavzular.
    </p>

    <div class="subject-list">
      ${gradeSubjects.map(s=>{
        const topics=getTopicsForGrade(s,grade);

        return `
          <article class="subject-detail">
            <h3>
              <span style="color:${(colors[s.color]||colors.violet)[1]}">
                ${esc(s.icon)}
              </span>
              &nbsp;${esc(s.name)}
            </h3>

            ${topics.map(t=>`
              <button class="topic-chip"
                data-topic="${esc(t)}"
                data-sid="${s.id}">
                ${esc(t)}
              </button>
            `).join("")}
          </article>
        `;
      }).join("")}
    </div>
  `;

  $$("[data-topic]").forEach(b=>{
    b.onclick=()=>{
      state.activeSubject=state.subjects.find(
        s=>s.id===b.dataset.sid
      );

      navigate("tutor");

      $("#chatInput").value=
        `${state.activeSubject.name}: ${b.dataset.topic} mavzusini ${grade}-sinf darajasida tushuntirib ber`;

      sendChat();
    };
  });
}

// AI ustoz
function renderTutor(){
  $("#content").innerHTML=`
    <h1 class="page-title">AI ustoz bilan suhbat ✦</h1>
    <p class="page-subtitle">
      Savolingizni yozing — ustozingiz sodda va tushunarli qilib izohlaydi.
    </p>

    <div class="chat-layout">
      <section class="panel chat-panel">
        <div class="chat-head">
          <span class="avatar">✦</span>
          <div>
            <b>BilimAI yordamchi ustoz</b>
            <small>Sun'iy intellekt • O'zbek tilida</small>
          </div>
        </div>

        <div class="chat-messages" id="chatMessages">
          <div class="message ai">
            Assalomu alaykum! 😊 Men sening AI ustozingman. Qaysi fan yoki mavzuda yordam kerak?
          </div>
        </div>

        <form class="chat-form" id="chatForm">
          <input id="chatInput" autocomplete="off"
            placeholder="Savolingizni shu yerga yozing..." required>
          <button>Yuborish ➤</button>
        </form>
      </section>

      <aside class="side-tips">
        <h3>💡 Qanday savol berish mumkin?</h3>
        <p>• Kvadrat tenglama qanday yechiladi?</p>
        <p>• Fotosintez jarayonini tushuntir.</p>
        <p>• Ingliz tilida Present Simple nima?</p>
        <p>• Menga shu mavzudan misol ber.</p>

        <hr style="border:0;border-top:1px solid #e5defb">

        <h3>📚 Fan bo'yicha</h3>

        <select id="chatSubject"
          style="width:100%;padding:10px;border:1px solid #e3def5;border-radius:8px;font-size:11px">
          <option value="">Umumiy savol</option>
          ${state.subjects.map(s=>`
            <option value="${esc(s.name)}">${esc(s.name)}</option>
          `).join("")}
        </select>

        <p>Javoblar o'quvchining sinf darajasiga moslashtiriladi.</p>
      </aside>
    </div>
  `;

  $("#chatForm").onsubmit=e=>{
    e.preventDefault();
    sendChat();
  };

  $("#chatInput").focus();
}



function addMessage(text, who, imageUrl = null){
  const box = $("#chatMessages");
  const div = document.createElement("div");

  div.className = "message " + who;

  const messageText = document.createElement("div");
  messageText.textContent = text;
  div.append(messageText);

  if (imageUrl) {
    const urls = Array.isArray(imageUrl) ? imageUrl : [imageUrl];

    urls.forEach(url => {
      const img = document.createElement("img");
      img.src = url;
      img.alt = "BilimAI ta'limiy rasmi";
      img.style.maxWidth = "100%";
      img.style.maxHeight = "300px";
      img.style.borderRadius = "12px";
      img.style.marginTop = "10px";
      img.style.display = "block";
      img.onerror = () => img.remove();
      div.append(img);
    });
  }

  box.append(div);
  box.scrollTop = box.scrollHeight;
}



// AI serverga murojaat
async function callAI(payload){
  const r=await fetch("/api/ai",{
    method:"POST",
    headers:{"Content-Type":"application/json"},
    body:JSON.stringify({
      ...payload,
      grade:state.profile.grade
    })
  });

  const d=await r.json();

  if(!r.ok)throw new Error(d.error||"AI xatoligi");

  return d.text;
}

// AI bilan suhbat

async function sendChat(){
  const input = $("#chatInput");

  if (!input || !input.value.trim()) return;

  const text = input.value.trim();
  const subject = $("#chatSubject")?.value ||
    state.activeSubject?.name || "";

  input.value = "";

  addMessage(text, "user");

  const wait = document.createElement("div");
  wait.className = "loading";
  wait.textContent = "AI ustoz javob tayyorlamoqda...";

  $("#chatMessages").append(wait);

  try {
    const answer = await callAI({
      task: "tutor",
      message: text,
      subject,
      history: state.history
    });

    let imageUrls = [];
    let generatedImage = "";

    try {
      const createResponse = await fetch("/api/generate-image", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: subject + " " + text
        })
      });

      if (createResponse.ok) {
        throw new Error(createData.error || "Rasm yaratishda xatolik.")
      }
    } catch (imageError) {
      console.error("AI rasm yaratish xatosi:", imageError);
    }
    try {
      const imageResponse = await fetch(
        "/api/search-images?q=" +
        encodeURIComponent(subject + " " + text)
      );

      if (imageResponse.ok) {
        const imageData = await imageResponse.json();

        imageUrls = (imageData.images || [])
          .map(item => item.url)
          .filter(Boolean)
          .slice(0, 3);
      }
    } catch (imageError) {
      console.error("Rasm qidirish xatosi:", imageError);
    }

    wait.remove();
    addMessage(answer, "ai", generatedImage || imageUrls);

    state.history.push(
      { role: "user", text },
      { role: "model", text: answer }
    );

  } catch (e) {
    wait.remove();
    addMessage("Kechirasiz: " + e.message, "ai");
  }
}

// Testlar


function renderTests(){
  const grade = getGradeNumber();

  const getSelectedTopics = () => {
    const subject = state.subjects.find(
      s => s.name === $("#testSubject").value
    );
    return subject ? getTopicsForGrade(subject, grade) : [];
  };

  $("#content").innerHTML=`
    <h1 class="page-title">Test sinovlari 📝</h1>
    <p class="page-subtitle">
      Fan, mavzu va savollar sonini tanlang.
    </p>

    <div class="panel">
      <div class="test-controls">
        <select id="testSubject">
          ${state.subjects.map(s=>`
            <option value="${esc(s.name)}">${esc(s.name)}</option>
          `).join("")}
        </select>

        <select id="testTopic">
          <option value="">Barcha mavzular</option>
        </select>

        <select id="testMode">
          <option value="quick">Tezkor test (5 savol)</option>
          <option value="ai">AI yaratgan test</option>
        </select>

        <select id="testCount">
          <option value="5">5 ta savol</option>
          <option value="10">10 ta savol</option>
          <option value="15">15 ta savol</option>
          <option value="20">20 ta savol</option>
        </select>

        <button class="primary-btn" id="startTest">
          Testni boshlash →
        </button>
      </div>

      <div id="testArea">
        <div class="empty">
          Testni boshlash uchun yuqoridagi tugmani bosing.
        </div>
      </div>
    </div>
  `;

  const subjectSelect=$("#testSubject");
  const topicSelect=$("#testTopic");
  const mode=$("#testMode");
  const count=$("#testCount");

  function updateTopics(){
    const topics=getSelectedTopics();

    topicSelect.innerHTML=`
      <option value="">Barcha mavzular</option>
      ${topics.map(t=>`
        <option value="${esc(t)}">${esc(t)}</option>
      `).join("")}
    `;
  }

  subjectSelect.onchange=updateTopics;
  updateTopics();

  count.disabled=mode.value==="quick";

  mode.onchange=()=>{
    count.disabled=mode.value==="quick";
  };

  $("#startTest").onclick=startTest;
}




async function startTest(){
  const subject=$("#testSubject").value;
const topic=$("#testTopic")?.value || "";
const mode=$("#testMode").value;
const area=$("#testArea");

  const count = Number($("#testCount")?.value || 5);

  area.innerHTML='<div class="loading">Savollar tayyorlanmoqda...</div>';

  let questions=sampleQuestions;

  if(mode==="ai"){
    try{
      const raw=await callAI({
        task:"quiz",
  subject,
  topic,
  count
      });

      const parsed=JSON.parse(
        raw.replace(/```json|```/g,"").trim()
      );

      questions=parsed.questions.slice(0,count).map(q=>({
        q:q.question,
        o:q.options,
        a:q.correct,
        e:q.explanation
      }));

      if(questions.length<count){
        throw new Error(`${count} ta savol o‘rniga ${questions.length} ta savol yaratildi`);
      }
    }catch(e){
      area.innerHTML=`
        <div class="empty">
          AI test yaratolmadi: ${esc(e.message)}.
          API kalitini tekshiring yoki qayta urinib ko‘ring.
        </div>
      `;
      return;
    }
  }

  state.quiz={subject,questions};

  area.innerHTML=`
    <form id="quizForm">
      <h3>${esc(subject)} — bilim sinovi</h3>

      ${questions.map((q,i)=>`
        <div class="question">
          <h4>${i+1}. ${esc(q.q)}</h4>

          ${q.o.map((o,j)=>`
            <label class="option">
              <input type="radio" name="q${i}" value="${j}" required>
              ${esc(o)}
            </label>
          `).join("")}
        </div>
      `).join("")}

      <button class="primary-btn" style="margin-top:17px">
        Natijani ko'rish →
      </button>
    </form>
  `;

  $("#quizForm").onsubmit=e=>{
    e.preventDefault();
    finishTest();
  };
}

// Test natijasini hisoblash
async function finishTest(){
  const q = state.quiz.questions;
  let correct = 0;

  const answers = q.map((x, i) => {
    const chosen = Number(
      new FormData($("#quizForm")).get("q" + i)
    );

    const isCorrect = chosen === x.a;

    if(isCorrect) correct++;

    return {
      question: x.q,
      chosen: x.o[chosen],
      correct: x.o[x.a],
      isCorrect,
      explanation: x.e
    };
  });

  const wrong = q.length - correct;
  const percent = Math.round(correct / q.length * 100);

  let status = "";
  let advice = "";

  if(percent >= 90){
    status = "A'lo! 🏆";
    advice = "Siz mavzuni juda yaxshi o'zlashtirgansiz. Murakkabroq savollarni ham sinab ko'ring!";
  }else if(percent >= 80){
    status = "Juda yaxshi! 🌟";
    advice = "Bilimingiz yaxshi. Biroz mashq bilan yanada yuqori natijaga erishasiz.";
  }else if(percent >= 60){
    status = "Yaxshi! 👍";
    advice = "Asosiy bilimlar bor. Xato qilgan savollaringizni qayta o'rganing.";
  }else if(percent >= 40){
    status = "Yana mashq qilish kerak 📚";
    advice = "Mavzularni qayta ko'rib chiqing va testni yana bir bor ishlang.";
  }else{
    status = "Harakatni davom ettiring 💪";
    advice = "Xafa bo'lmang. Mavzuni boshidan o'rganib, yana urinib ko'ring.";
  }

  const result = {
    subject: state.quiz.subject,
    correct,
    total: q.length,
    percent,
    date: new Date().toISOString()
  };

  state.results.push(result);

  localStorage.setItem(
    "bilimai-results",
    JSON.stringify(state.results)
  );

  const area = $("#testArea");

  area.innerHTML = `
    <div class="result-box">
      <div class="eyebrow">TEST NATIJASI</div>

      <h2 style="margin:12px 0">${esc(status)}</h2>

      <div style="font-size:48px;font-weight:800;margin:15px 0">
        ${percent}%
      </div>

      <p>${correct} ta to'g'ri javob / ${q.length} ta savol</p>

      <div class="bar-track">
        <div class="bar-fill" style="width:${percent}%"></div>
      </div>

      <p style="margin-top:15px;line-height:1.7">
        ${esc(advice)}
      </p>
    </div>

    <div class="grid" style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin:15px 0">
      <div class="panel" style="text-align:center">
        <div style="font-size:28px;font-weight:800;color:#249c69">
          ${correct}
        </div>
        <p>To'g'ri javob</p>
      </div>

      <div class="panel" style="text-align:center">
        <div style="font-size:28px;font-weight:800;color:#d36b5c">
          ${wrong}
        </div>
        <p>Noto'g'ri javob</p>
      </div>
    </div>

    <div class="panel">
      <h3>📋 Javoblar tahlili</h3>

      ${answers.map((a,i)=>`
        <div class="question" style="padding:15px;margin:12px 0;border-radius:12px;border:1px solid ${a.isCorrect?"#249c69":"#d36b5c"}">
          <b style="color:${a.isCorrect?"#249c69":"#d36b5c"}">
            ${a.isCorrect?"✓ To'g'ri javob":"✕ Noto'g'ri javob"}
          </b>

          <h4 style="margin:10px 0">
            ${i+1}. ${esc(a.question)}
          </h4>

          <p style="font-size:13px;line-height:1.7">
            <b>Sizning javobingiz:</b>
            ${esc(a.chosen ?? "Javob tanlanmagan")}
          </p>

          ${!a.isCorrect ? `
            <p style="font-size:13px;color:#249c69;line-height:1.7">
              <b>To'g'ri javob:</b> ${esc(a.correct)}
            </p>
          ` : ""}

          <p style="font-size:12px;line-height:1.8;color:#7e8797">
            <b>Izoh:</b> ${esc(a.explanation || "Izoh mavjud emas.")}
          </p>
        </div>
      `).join("")}
    </div>

    <button class="primary-btn" id="analyzeResult">
      ✦ AI bilan chuqur tahlil qilish
    </button>

    <button class="text-btn" id="againTest">
      Yana test ishlash
    </button>

    <div id="aiAnalysis"></div>
  `;

  $("#analyzeResult").onclick = async () => {
    const out = $("#aiAnalysis");

    out.innerHTML = '<p class="loading">AI natijangizni tahlil qilmoqda...</p>';

    try{
      const analysis = await callAI({
        task: "analyze",
        subject: result.subject,
        score: percent,
        answers,
        message: "Natijamni batafsil tahlil qil. Kuchli tomonlarimni, xatolarimni va nimalarni takrorlashim kerakligini tushuntir."
      });

      out.innerHTML = `
        <div class="panel">
          <h3>✦ AI ustoz tavsiyasi</h3>

          <p style="font-size:13px;line-height:1.9;white-space:pre-wrap">
            ${esc(analysis)}
          </p>
        </div>
      `;
    }catch(e){
      out.innerHTML = `
        <p class="loading">${esc(e.message)}</p>
      `;
    }
  };

  $("#againTest").onclick = renderTests;
}


// Bilim tahlili

function renderAnalytics(){
  const r = state.results;

  const avg = r.length
    ? Math.round(r.reduce((a,x)=>a+x.percent,0)/r.length)
    : 0;

  const best = r.length
    ? Math.max(...r.map(x=>x.percent))
    : 0;

  const total = r.reduce((a,x)=>a+x.total,0);
  const correct = r.reduce((a,x)=>a+x.correct,0);
  const wrong = total - correct;

  const subjects = {};

  r.forEach(x=>{
    if(!subjects[x.subject]){
      subjects[x.subject] = {
        total: 0,
        correct: 0,
        tests: 0
      };
    }

    subjects[x.subject].total += x.total;
    subjects[x.subject].correct += x.correct;
    subjects[x.subject].tests++;
  });

  const subjectStats = Object.entries(subjects).map(([name,x])=>({
    name,
    percent: x.total
      ? Math.round(x.correct/x.total*100)
      : 0,
    tests: x.tests
  })).sort((a,b)=>b.percent-a.percent);

  const strongest = subjectStats[0];
  const weakest = subjectStats[subjectStats.length-1];

  const level = avg >= 90
    ? "A'lo 🏆"
    : avg >= 80
      ? "Juda yaxshi 🌟"
      : avg >= 60
        ? "Yaxshi 👍"
        : avg >= 40
          ? "Rivojlanmoqda 📚"
          : "Ko'proq mashq kerak 💪";

  $("#content").innerHTML=`
    <h1 class="page-title">Bilim tahlili 📊</h1>
    <p class="page-subtitle">
      Shaxsiy natijalaringiz va bilim darajangiz.
    </p>

    <div class="analysis-grid">
      <div class="analysis-stat">
        <small>Jami testlar</small>
        <b>${r.length}</b>
        <small>Yakunlangan testlar</small>
      </div>

      <div class="analysis-stat">
        <small>O'rtacha natija</small>
        <b>${avg}%</b>
        <small>Barcha testlar bo'yicha</small>
      </div>

      <div class="analysis-stat">
        <small>Eng yaxshi natija</small>
        <b>${best}%</b>
        <small>Shaxsiy rekord</small>
      </div>

      <div class="analysis-stat">
        <small>Jami savollar</small>
        <b>${total}</b>
        <small>Yechilgan savollar</small>
      </div>
    </div>

    <div class="panel" style="margin-top:17px">
      <h3>🎯 Bilim darajangiz</h3>
      <h2 style="margin:12px 0">${level}</h2>

      <div class="bar-track">
        <div class="bar-fill" style="width:${avg}%"></div>
      </div>

      <p style="font-size:12px;color:#9299a8">
        Umumiy o'rtacha natija: ${avg}%
      </p>
    </div>

    <div class="analysis-grid">
      <div class="analysis-stat">
        <small>To'g'ri javoblar</small>
        <b style="color:#249c69">${correct}</b>
      </div>

      <div class="analysis-stat">
        <small>Noto'g'ri javoblar</small>
        <b style="color:#d36b5c">${wrong}</b>
      </div>
    </div>

    <div class="panel" style="margin-top:17px">
      <h3>📚 Fanlar bo'yicha natijalar</h3>

      ${
        subjectStats.length
          ? subjectStats.map(s=>`
            <div class="question">
              <div style="display:flex;justify-content:space-between;gap:10px">
                <b>${esc(s.name)}</b>
                <b>${s.percent}%</b>
              </div>

              <div class="bar-track" style="margin:10px 0">
                <div class="bar-fill" style="width:${s.percent}%"></div>
              </div>

              <small style="color:#9299a8">
                ${s.tests} ta test
              </small>
            </div>
          `).join("")
          : `<div class="empty">Fanlar bo'yicha ma'lumot hali yo'q.</div>`
      }
    </div>

    <div class="panel">
      <h3>🏆 Kuchli va rivojlantirish kerak bo'lgan fan</h3>

      ${
        strongest
          ? `
            <p>
              <b>Eng kuchli fan:</b>
              ${esc(strongest.name)} — ${strongest.percent}%
            </p>
            <p>
              <b>Ko'proq shug'ullanish kerak:</b>
              ${esc(weakest.name)} — ${weakest.percent}%
            </p>
          `
          : `<p>Hozircha test natijalari yetarli emas.</p>`
      }
    </div>

    <div class="panel">
      <h3>📅 Testlar tarixi</h3>

      ${
        r.length
          ? r.slice().reverse().map(x=>`
            <div class="question" style="display:flex;justify-content:space-between;gap:12px">
              <div>
                <b>${esc(x.subject)}</b>
                <p style="font-size:10px;color:#9299a8;margin:5px 0">
                  ${new Date(x.date).toLocaleDateString("uz-UZ")}
                  • ${x.correct}/${x.total} to'g'ri
                </p>
              </div>

              <b style="color:${x.percent>=70?"#29a36e":"#d18b39"}">
                ${x.percent}%
              </b>
            </div>
          `).join("")
          : `
            <div class="empty">
              Hozircha test natijalari yo'q.
            </div>
          `
      }
    </div>

    <div class="panel">
      <h3>✦ AI ustozdan umumiy maslahat</h3>

      <p style="font-size:12px;color:#7d8697;line-height:1.7">
        AI ustoz barcha test natijalaringizni o'rganib,
        sizga shaxsiy tavsiyalar beradi.
      </p>

      <button class="primary-btn" id="fullAnalysis">
        Natijalarimni AI tahlil qilsin
      </button>

      <div id="fullAnalysisOut"></div>
    </div>
  `;

  $("#fullAnalysis").onclick=async()=>{
    const o=$("#fullAnalysisOut");

    o.innerHTML='<p class="loading">Tahlil tayyorlanmoqda...</p>';

    try{
      const analysis = await callAI({
        task:"analyze",
        score:avg,
        answers:r,
        subject:"Barcha fanlar",
        message:"Barcha test natijalarimni tahlil qil. Kuchli fanlarim, zaif fanlarim va rivojlanish rejamni tushuntir."
      });

      o.innerHTML=`
        <div class="panel">
          <h3>✦ AI ustoz tavsiyasi</h3>
          <p style="font-size:12px;line-height:1.8;white-space:pre-wrap">
            ${esc(analysis)}
          </p>
        </div>
      `;
    }catch(e){
      o.textContent=e.message;
    }
  };
}


// Saytni ishga tushirish
async function init(){
    homeTemplate = $("#content").innerHTML;
  updateProfile();

  const oylar=[
    "yanvar","fevral","mart","aprel",
    "may","iyun","iyul","avgust",
    "sentabr","oktabr","noyabr","dekabr"
  ];

  const bugun=new Date();

  $("#todayDate").textContent=
    `${bugun.getDate()}-${oylar[bugun.getMonth()]}, ${bugun.getFullYear()}`;

  try{
    const [s,h]=await Promise.all([
      fetch("/api/subjects").then(r=>r.json()),
      fetch("/api/health").then(r=>r.json())
    ]);

    state.subjects=s;

    $("#aiStatus").classList.toggle("online",h.aiConfigured);

    $("#aiStatusText").textContent=
      h.aiConfigured?"AI tayyor":"AI kaliti sozlanmagan";

  }catch(e){
    state.subjects=[];
    $("#aiStatusText").textContent="Server bilan aloqa yo'q";
  }

  renderHome();
}

// Menyu tugmalari
$$(".nav-item").forEach(b=>
  b.onclick=()=>navigate(b.dataset.page)
);

$$("[data-go]").forEach(b=>
  b.onclick=()=>navigate(b.dataset.go)
);

$("#settingsBtn")?.addEventListener("click",openModal);
$("#profileBtn")?.addEventListener("click",openModal);

$("#closeModal").onclick=()=>
  $("#modal").classList.remove("show");

$("#modal").onclick=e=>{
  if(e.target.id==="modal"){
    $("#modal").classList.remove("show");
  }
};

$("#saveProfile").onclick=()=>{
  state.profile={
    name:$("#nameInput").value.trim()||"O'quvchi",
    grade:$("#gradeInput").value
  };

  localStorage.setItem(
    "bilimai-profile",
    JSON.stringify(state.profile)
  );

  updateProfile();

  $("#modal").classList.remove("show");

  toast("Profil saqlandi!");

  if(state.page==="home")renderHome();
  if(state.page==="subjects")renderSubjects();
};

$("#menuBtn").onclick=()=>
  $("#sidebar").classList.toggle("open");
console.log("CONTENT:", $("#content"));
console.log("STAT:", $("#statSubjects"));
console.log("PAGE:", state.page);
init();
