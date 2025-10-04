const yt = (q) => `https://www.youtube.com/results?search_query=${encodeURIComponent(q + " exercise machine form")}`;
const V = (mEN,mHE,fEN,fHE)=>[
  {label:"Machine", en:mEN, he:mHE, video: yt(mEN)},
  {label:"Free Weights", en:fEN, he:fHE, video: yt(fEN)},
];

// ---------- DATA (condensed) ----------
const PLAN = {
  beginner: [
    { title: "Day 1 — Chest + Biceps", accent: "accent-beginner",
      warmup: [ { en:"Incline Chest Press warm-up", he:"חימום לחיצת חזה שיפוע", sets:"2", reps:"15" } ],
      blocks: [
        { heading:"Chest", exercises:[
          { base:"Incline Press", sets:"4", reps:"10–12", rest:"90–120s", technique:"Drop last", he:"לחיצת חזה שיפוע",
            variants: V("Incline Chest Press Machine","מכונת לחיצת חזה בשיפוע","Incline Dumbbell Press","לחיצת חזה שיפוע דאמבלים") },
          { base:"Flat Press", sets:"3", reps:"10–12", rest:"90s", he:"לחיצת חזה שטוחה",
            variants: V("Flat Chest Press Machine","מכונת לחיצת חזה שטוחה","Flat Barbell Press","לחיצת חזה שטוחה מוט") },
          { base:"Pec Deck / Fly", sets:"3", reps:"15–20", rest:"60s", he:"פאק דק / פליי",
            variants: V("Pec Deck (Machine Fly)","פאק דק (מכונה)","Dumbbell Fly (Flat/Incline)","פליי דאמבלים (שטוח/שיפוע)") },
        ]},
        { heading:"Biceps / Brachialis", exercises:[
          { base:"Preacher Curl", sets:"3", reps:"10–12", rest:"75s", he:"פריצ׳ר קארל",
            variants: V("Preacher Curl Machine","מכונת פריצ׳ר","EZ-Bar Preacher (Bench)","פריצ׳ר EZ על ספסל") },
          { base:"Hammer Curl", sets:"3", reps:"12–15", rest:"60–75s", technique:"Brachialis", he:"האמר קארל",
            variants: V("Cable Rope Hammer Curl","האמר חבל","Dumbbell Hammer Curl","האמר דאמבלים") },
        ]},
      ]
    },
    { title: "Day 2 — Back + Triceps", accent: "accent-beginner",
      warmup: [],
      blocks: [
        { heading:"Back (Width)", exercises:[
          { base:"Lat Pulldown — Wide", sets:"4", reps:"10–12", rest:"90s", technique:"Drop last", he:"משיכת עליון רחבה",
            variants: V("Lat Pulldown Machine","פולי עליון","Assisted Pull-up","מתח בסיוע") },
          { base:"Seated Row", sets:"3", reps:"12–15", rest:"90s", he:"חתירה בישיבה",
            variants: V("Seated Row Machine","חתירה מכונה","One-Arm Dumbbell Row","חתירת דאמבל יד אחת") },
        ]},
        { heading:"Triceps", exercises:[
          { base:"Rope Pushdown", sets:"3", reps:"12–15", rest:"75s", he:"פושדאון חבל",
            variants: V("Cable Rope Pushdown","פושדאון כבל","EZ-Bar Skull Crushers","סקאל קרשרס EZ") },
        ]},
      ]
    },
    { title: "Day 3 — Legs + Shoulders", accent: "accent-beginner",
      warmup: [{ en:"Leg Extension — warm-up", he:"פשיטת רגליים — חימום", sets:"1", reps:"20" }],
      blocks: [
        { heading:"Legs", exercises:[
          { base:"Leg Press", sets:"4", reps:"10–12", rest:"120s", he:"לחיצת רגליים",
            variants: V("Leg Press Machine","לחיצת רגליים","Back Squat (controlled)","סקוואט גב") },
          { base:"Hack Squat", sets:"3", reps:"10–12", rest:"120s", he:"האקסקוואט",
            variants: V("Hack Squat Machine","האקסקוואט במכונה","Front Squat","סקוואט קדמי") },
          { base:"Leg Extension", sets:"3", reps:"15–20", rest:"75s", he:"פשיטת רגליים",
            variants: V("Leg Extension Machine","פשיטת רגליים במכונה","Sissy Squat (supported)","סיסי סקוואט נתמך") },
          { base:"Seated Leg Curl", sets:"3", reps:"15–20", rest:"75s", he:"כפיפת רגליים בישיבה",
            variants: V("Seated Leg Curl Machine","כפיפת רגליים במכונה","DB Leg Curl (between feet)","כפיפת רגליים דאמבל בין כפות הרגליים") },
        ]},
        { heading:"Shoulders", exercises:[
          { base:"Shoulder Press", sets:"3", reps:"10–12", rest:"90s", he:"לחיצת כתפיים",
            variants: V("Shoulder Press Machine","לחיצת כתפיים — מכונה","Seated DB Shoulder Press","לחיצת כתפיים דאמבלים בישיבה") },
          { base:"Lateral Raise", sets:"3", reps:"12–15", rest:"75s", he:"הרחקות לצד",
            variants: V("Lateral Raise Machine","הרחקות לצד — מכונה","DB Lateral Raise","הרחקות דאמבלים לצד") },
        ]},
      ]
    },
    { title: "Day 4 — Chest + Arms Pump", accent: "accent-beginner",
      warmup:[ { en:"Pec Deck — light", he:"פאק דק — קל", sets:"1", reps:"20" }],
      blocks: [
        { heading:"Chest Pump", exercises:[
          { base:"Incline Press", sets:"4", reps:"10–12", rest:"90s", technique:"Rest-pause last", he:"לחיצת שיפוע",
            variants: V("Incline Press Machine","לחיצת שיפוע — מכונה","Incline DB Press","לחיצת שיפוע דאמבלים") },
          { base:"Flat DB Press", sets:"3", reps:"10–12", rest:"90s", he:"לחיצת דאמבלים שטוחה",
            variants: V("Flat Chest Press Machine","מכונת לחיצת חזה שטוחה","Flat DB Press","לחיצת דאמבלים שטוחה") },
          { base:"Cable Crossovers", sets:"3", reps:"15–20", rest:"75s", he:"קרוס כבלים",
            variants: V("Cable Crossovers (Mid)","קרוס כבלים — אמצע","DB Fly","פליי דאמבלים") },
        ]},
        { heading:"Arms Pump", exercises:[
          { base:"Preacher Curl", sets:"3", reps:"12–15", rest:"75s", he:"פריצ׳ר",
            variants: V("Preacher Curl Machine","מכונת פריצ׳ר","EZ-Bar Curl","כפיפת EZ") },
          { base:"Hammer Curl", sets:"3", reps:"12–15", rest:"75s", he:"האמר קארל",
            variants: V("Cable Hammer Curl","האמר כבל","DB Hammer Curl","האמר דאמבלים") },
          { base:"Skull Crushers", sets:"3", reps:"12–15", rest:"75s", he:"סקאל קרשרס",
            variants: V("Close Grip Press Machine","לחיצה צרה — מכונה","EZ Skull Crushers","סקאל קרשרס EZ") },
        ]},
      ]
    },
  ],
  advanced: [],
  pro: [],
};

const NUTRITION = {
  beginner: { kcal:"~1900–2000", protein:"~210 g", carbs:"~155–160 g", fat:"~35–40 g",
    meals:[
      { title:"Meal 1 (Lunch — around workout)", items:[
        "250g Chicken/Turkey/Lean steak (~55g protein)",
        "200g Rice/Quinoa/Wholewheat Pasta (~45g carbs)",
        "Green vegetables (free)",
        "1 tbsp Tahini/Olive oil (~100 kcal)",
      ]},
      { title:"Meal 2 (Dinner)", items:[
        "250g Lean Beef (~55g protein)",
        "250g Sweet potato/Rice/Potato (~55g carbs)",
        "Salad (tomato/cucumber/pepper/lettuce)",
        "1 tbsp Tahini/Olive oil",
      ]},
      { title:"Supplements", items:[ "Whey (2 scoops ~50g)", "Creatine 5g", "Optional: EAA/BCAA" ]},
    ]},
  advanced: { kcal:"~2100–2200", protein:"~210–220 g", carbs:"~120–130 g", fat:"~35–40 g", meals:[] },
  pro: { kcal:"~2400–2500", protein:"~220–230 g", carbs:"~140–150 g", fat:"~40–45 g", meals:[] },
};

function exRow(ex){
  const row=document.createElement("div"); row.className="row";
  const left=document.createElement("div");
  const mid=document.createElement("div"); mid.className="small";
  const right=document.createElement("div");
  const vars = ex.variants || [{label:"Machine", en:ex.base, he:ex.he, video: `https://www.youtube.com/results?search_query=${encodeURIComponent(ex.base)}`}];
  let choice = vars[0];
  const title=document.createElement("div"); title.innerHTML = "<b>"+choice.en+"</b>"; left.appendChild(title);
  const sub=document.createElement("div"); sub.className="small"; sub.textContent = choice.he; left.appendChild(sub);
  const tools=document.createElement("div"); tools.className="small";
  const sel=document.createElement("select"); sel.className="select";
  vars.forEach(v=>{ const o=document.createElement("option"); o.value=v.label; o.textContent=v.label; sel.appendChild(o); });
  sel.value = choice.label;
  sel.onchange = ()=>{
    const nx = vars.find(v=>v.label===sel.value) || vars[0];
    choice = nx;
    title.innerHTML = "<b>"+choice.en+"</b>";
    sub.textContent = choice.he;
    link.href = choice.video;
  };
  const link=document.createElement("a"); link.className="link"; link.textContent="▶ Video"; link.href=choice.video; link.target="_blank";
  tools.appendChild(sel); tools.appendChild(document.createTextNode(" ")); tools.appendChild(link);
  left.appendChild(tools);
  mid.innerHTML = "Sets: <b>"+(ex.sets||"")+"</b><br>Reps: <b>"+(ex.reps||"")+"</b>"+(ex.rest?("<br>Rest: <b>"+ex.rest+"</b>"):"")+(ex.technique?("<br><span class='small'>"+ex.technique+"</span>"):"");
  const input=document.createElement("input"); input.className="input"; input.placeholder="kg";
  right.appendChild(input);
  row.appendChild(left); row.appendChild(mid); row.appendChild(right);
  return row;
}

function dayCard(day){
  const card=document.createElement("div"); card.className="card "+(day.accent||"");
  const h=document.createElement("h3"); h.textContent=day.title; card.appendChild(h);
  const sec=document.createElement("div"); sec.className="section";
  if(day.warmup && day.warmup.length){
    const badge=document.createElement("div"); badge.className="badge"; badge.textContent="Warm-up (חימום)"; sec.appendChild(badge);
    day.warmup.forEach(ex=>sec.appendChild(exRow(ex)));
  }
  (day.blocks||[]).forEach(b=>{
    const det=document.createElement("details");
    const sum=document.createElement("summary"); sum.textContent=b.heading; det.appendChild(sum);
    const wrap=document.createElement("div"); wrap.className="wrap";
    b.exercises.forEach(ex=>wrap.appendChild(exRow(ex)));
    det.appendChild(wrap);
    sec.appendChild(det);
  });
  card.appendChild(sec);
  return card;
}

function renderStage(stage){
  const holder=document.getElementById("stage-holder");
  holder.innerHTML="";
  PLAN[stage].forEach(d=> holder.appendChild(dayCard(d)));
}

function renderNutrition(stage){
  const holder=document.getElementById("nutri-holder");
  holder.innerHTML="";
  const d=NUTRITION[stage];
  const card=document.createElement("div"); card.className="card";
  const h=document.createElement("h3"); h.textContent=`Nutrition — ${stage.toUpperCase()}`; card.appendChild(h);
  const sec=document.createElement("div"); sec.className="section";
  const macro=document.createElement("div"); macro.className="small"; macro.innerHTML = `Calories: <b>${d.kcal}</b> · Protein: <b>${d.protein}</b> · Carbs: <b>${d.carbs}</b> · Fat: <b>${d.fat}</b>`; sec.appendChild(macro);
  d.meals.forEach(m=>{
    const box=document.createElement("div"); box.className="card"; 
    const hh=document.createElement("h3"); hh.textContent=m.title; box.appendChild(hh);
    const s2=document.createElement("div"); s2.className="section";
    const ul=document.createElement("ul"); ul.style.margin="4px 0 0 18px"; ul.style.padding="0";
    m.items.forEach(it=>{ const li=document.createElement("li"); li.textContent=it; ul.appendChild(li); });
    s2.appendChild(ul); box.appendChild(s2); sec.appendChild(box);
  });
  card.appendChild(sec);
  holder.appendChild(card);
}

// Main tabs
const tabW = document.getElementById("tab-workouts");
const tabN = document.getElementById("tab-nutrition");
function setMain(which){
  const w = which==="workouts";
  document.getElementById("workouts").style.display = w? "" : "none";
  document.getElementById("nutrition").style.display = w? "none" : "";
  tabW.classList.toggle("inactive", !w);
  tabN.classList.toggle("inactive", w);
}
tabW.onclick = ()=> setMain("workouts");
tabN.onclick = ()=> setMain("nutrition");
setMain("workouts");

// Stage tabs (workouts)
document.querySelectorAll("[data-stage]").forEach(btn=>{
  btn.addEventListener("click", ()=>{
    document.querySelectorAll("[data-stage]").forEach(b=>b.classList.add("inactive"));
    btn.classList.remove("inactive");
    renderStage(btn.getAttribute("data-stage"));
  });
});

// Nutrition stage tabs
document.querySelectorAll("[data-nstage]").forEach(btn=>{
  btn.addEventListener("click", ()=>{
    document.querySelectorAll("[data-nstage]").forEach(b=>b.classList.add("inactive"));
    btn.classList.remove("inactive");
    renderNutrition(btn.getAttribute("data-nstage"));
  });
});

// Initial render
renderStage("beginner");
renderNutrition("beginner");
