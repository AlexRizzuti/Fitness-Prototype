
let DATA = null;
let currentDayIndex = 0;
let guided = { dayIndex: 0, exIndex: 0, inRest: false, restLeft: 0, timerId: null };
let soundOn = true;
const beep = new Audio('assets/beep.wav');

const inlineSVG = {"default": "<svg width='48' height='48' viewBox='0 0 24 24' fill='none' stroke='#2F80ED' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><rect x='3' y='3' width='18' height='18' rx='4'/><path d='M7 12h10'/></svg>", "Back Squat": "<svg width='48' height='48' viewBox='0 0 24 24' fill='none' stroke='#2F80ED' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><circle cx='12' cy='4' r='2'/><path d='M12 6v4M6 11l3 1 3-1 3 1 3-1M6 11l-2 5M18 11l2 5M10 16v4M14 16v4M3 9h5M16 9h5'/></svg>", "Romanian Deadlift": "<svg width='48' height='48' viewBox='0 0 24 24' fill='none' stroke='#2F80ED' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><circle cx='12' cy='4' r='2'/><path d='M12 6v6M9 12h6M5 18h14M4 18a2 2 0 1 0 0-4h16a2 2 0 1 0 0 4'/></svg>", "Bulgarian Split Squat": "<svg width='48' height='48' viewBox='0 0 24 24' fill='none' stroke='#2F80ED' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><circle cx='8' cy='6' r='2'/><path d='M8 8v4l-3 3M8 12h6l3-2M14 10v7M4 15h4'/></svg>", "Box Jump": "<svg width='48' height='48' viewBox='0 0 24 24' fill='none' stroke='#2F80ED' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><rect x='4' y='14' width='16' height='6' rx='1'/><path d='M8 14l4-6 4 6'/></svg>", "Plank": "<svg width='48' height='48' viewBox='0 0 24 24' fill='none' stroke='#2F80ED' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M3 13h18M5 12l4-2h6l4 2'/></svg>", "Bench Press": "<svg width='48' height='48' viewBox='0 0 24 24' fill='none' stroke='#2F80ED' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M3 13h18M7 13l2-5 6 0 2 5'/><path d='M12 8v-2M3 17h18'/></svg>", "Overhead Press": "<svg width='48' height='48' viewBox='0 0 24 24' fill='none' stroke='#2F80ED' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><circle cx='12' cy='5' r='2'/><path d='M12 7v7M6 9h12M6 16h12'/></svg>", "Dumbbell Incline Press": "<svg width='48' height='48' viewBox='0 0 24 24' fill='none' stroke='#2F80ED' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M6 14l4-6 4 2 4 4'/><path d='M4 18h16'/></svg>", "Medicine Ball Slam": "<svg width='48' height='48' viewBox='0 0 24 24' fill='none' stroke='#2F80ED' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><circle cx='12' cy='6' r='2'/><path d='M12 8v6M10 16l2 2 2-2M6 20h12'/></svg>", "Battle Rope Waves": "<svg width='48' height='48' viewBox='0 0 24 24' fill='none' stroke='#2F80ED' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M3 15c3-4 6 4 9 0s6 4 9 0'/><path d='M3 12h2'/></svg>", "Sled Push": "<svg width='48' height='48' viewBox='0 0 24 24' fill='none' stroke='#2F80ED' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M3 19h18M16 18v-6l-6 1-3 3'/><circle cx='8' cy='8' r='2'/></svg>", "Kettlebell Swing": "<svg width='48' height='48' viewBox='0 0 24 24' fill='none' stroke='#2F80ED' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><circle cx='16' cy='8' r='3'/><path d='M5 14l6-2 2-4M5 18h14'/></svg>", "Burpees": "<svg width='48' height='48' viewBox='0 0 24 24' fill='none' stroke='#2F80ED' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M6 18h12M6 12l12 2M10 7l4-2'/></svg>", "Hanging Leg Raise": "<svg width='48' height='48' viewBox='0 0 24 24' fill='none' stroke='#2F80ED' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M4 4h16M8 4v10l4 2 4-2V4'/></svg>", "Side Plank": "<svg width='48' height='48' viewBox='0 0 24 24' fill='none' stroke='#2F80ED' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M4 16h16M7 15l6-6 4 6'/></svg>", "Pull-Ups": "<svg width='48' height='48' viewBox='0 0 24 24' fill='none' stroke='#2F80ED' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M3 4h18M8 4v10l4 2 4-2V4'/></svg>", "Bent-Over Barbell Row": "<svg width='48' height='48' viewBox='0 0 24 24' fill='none' stroke='#2F80ED' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M4 16h16M8 15l6-6 4 6'/><path d='M6 12h12'/></svg>", "Seated Cable Row": "<svg width='48' height='48' viewBox='0 0 24 24' fill='none' stroke='#2F80ED' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M3 19h18M7 18l4-4 6 1'/></svg>", "Face Pull": "<svg width='48' height='48' viewBox='0 0 24 24' fill='none' stroke='#2F80ED' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M3 12h18M9 12l3 3 3-3'/></svg>", "Farmer\u2019s Carry": "<svg width='48' height='48' viewBox='0 0 24 24' fill='none' stroke='#2F80ED' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><rect x='3' y='17' width='6' height='4' rx='1'/><rect x='15' y='17' width='6' height='4' rx='1'/><circle cx='9' cy='8' r='2'/><path d='M9 10v6M7 16h10'/></svg>"};

const $ = (s) => document.querySelector(s);
const ls = {
  get(k, d=null){ try{ return JSON.parse(localStorage.getItem(k)) ?? d } catch{ return d } },
  set(k, v){ localStorage.setItem(k, JSON.stringify(v)); }
};

function showSplash(){
  setTimeout(()=>{
    $("#splash").style.display = "none";
    $("#app").style.display = "flex";
  }, 900);
}

async function loadData(){ const r = await fetch('data.json'); DATA = await r.json(); }

function getWeekKey(){
  const now = new Date();
  const first = new Date(now);
  first.setDate(now.getDate() - now.getDay()); // Sunday start
  return "week-"+first.toISOString().slice(0,10);
}

function renderWeek(){
  const wk = getWeekKey();
  const done = ls.get(wk, {});
  const wrap = $("#weekTracker");
  wrap.innerHTML = "<div class='row-space'><div><strong>This week</strong></div><div class='small'>Tap day to start</div></div>";
  DATA.days.forEach((d,i)=>{
    const mark = done[d.id] ? "✅" : "⬜️";
    const row = document.createElement('div');
    row.className = 'row-space';
    row.style.padding = '6px 0';
    row.innerHTML = "<div>"+mark+" "+d.name+"</div>";
    wrap.appendChild(row);
  });
}

function markDayComplete(dayIndex){
  const wk = getWeekKey();
  const done = ls.get(wk, {});
  done[DATA.days[dayIndex].id] = true;
  ls.set(wk, done);
  renderWeek();
}

function renderDays(){
  const dl = $("#daysList"); dl.innerHTML = "";
  DATA.days.forEach((d,i)=>{
    const b = document.createElement('button');
    b.className = "day-btn"; b.textContent = d.name;
    b.onclick = ()=> openWorkout(i);
    dl.appendChild(b);
  });
}

function openHome(){
  $("#screenHome").style.display = '';
  $("#screenWorkout").style.display = 'none';
  $("#screenMobility").style.display = 'none';
  $("#screenGuided").style.display = 'none';
  renderWeek();
}

function openWorkout(i){
  currentDayIndex = i;
  $("#dayTitle").textContent = DATA.days[i].name;
  $("#exerciseList").innerHTML = "";
  const list = DATA.days[i].exercises;
  const doneKey = "done-"+DATA.days[i].id;
  const done = ls.get(doneKey, {});

  list.forEach((ex, idx)=>{
    const card = document.createElement('div'); card.className='card';
    const head = document.createElement('div'); head.className='row-space';
    head.innerHTML = "<div><strong>"+ex.name+"</strong><div class='meta'>Sets: "+ex.sets+" • Reps: "+ex.reps+" • Rest: "+(ex.rest||0)+"s</div></div>";
    const check = document.createElement('div'); check.className = 'checkbox '+(done[idx]?'done':''); check.textContent = done[idx]?'✓':'';
    check.onclick = ()=>{
      const d = ls.get(doneKey, {}); d[idx] = !d[idx]; ls.set(doneKey,d);
      check.classList.toggle('done'); check.textContent = d[idx]?'✓':'';
    };
    head.appendChild(check);

    const row = document.createElement('div'); row.className='row-space';
    const svg = inlineSVG[ex.name] || inlineSVG['default'];
    row.innerHTML = "<div class='row'>"+svg+"<div class='small' style='margin-left:8px;'>Tap for details & swaps</div></div>";
    const btn = document.createElement('button'); btn.className='btn clear'; btn.textContent='Details';
    btn.onclick = ()=> openModal(ex);
    row.appendChild(btn);

    card.appendChild(head); card.appendChild(row);
    $("#exerciseList").appendChild(card);
  });

  $("#screenHome").style.display = 'none';
  $("#screenWorkout").style.display = '';
}

$("#btnBackHome").onclick = openHome;
$("#btnFinishDay").onclick = ()=>{ markDayComplete(currentDayIndex); openMobility(); };

function openMobility(){
  $("#screenWorkout").style.display = 'none';
  $("#screenMobility").style.display = '';
  const ml = $("#mobilityList"); ml.innerHTML = "";
  DATA.mobility.forEach(m=>{
    const row = document.createElement('div'); row.className='row-space';
    row.innerHTML = "<div>"+m+"</div>";
    ml.appendChild(row);
  });
}
$("#btnDoneMobility").onclick = openHome;

// Modal (exercise details + subs)
function openModal(ex){
  $("#modalTitle").textContent = ex.name;
  $("#modalIllustration").innerHTML = inlineSVG[ex.name] || inlineSVG['default'];
  $("#modalDetails").textContent = "Sets: "+ex.sets+" • Reps: "+ex.reps+" • Rest: "+(ex.rest||0)+"s";
  const sl = $("#subsList"); sl.innerHTML = "";
  ex.subs.forEach(s=>{
    const b = document.createElement('button'); b.className='day-btn'; b.textContent = s;
    b.onclick = ()=>{ ex.name = s; closeModal(); openWorkout(currentDayIndex); };
    sl.appendChild(b);
  });
  $("#modalSheet").classList.add('show');
}
function closeModal(){ $("#modalSheet").classList.remove('show'); }
$("#closeModal").onclick = closeModal;

// Settings
$("#btnSettings").onclick = ()=>{ $("#modalSettings").classList.add('show'); };
$("#closeSettings").onclick = ()=>{ $("#modalSettings").classList.remove('show'); };
$("#toggleSound").onchange = (e)=>{ soundOn = e.target.checked; ls.set('soundOn', soundOn); };
$("#btnResetWeek").onclick = ()=>{ localStorage.removeItem(getWeekKey()); renderWeek(); };

// Guided Mode
$("#btnGuided").onclick = ()=>{
  const mem = ls.get('mem', null);
  guided = mem ? mem : { dayIndex: 0, exIndex: 0, inRest: false, restLeft: 0, timerId: null };
  startGuided();
};

$("#btnExitGuided").onclick = ()=>{
  stopTimer();
  $("#screenGuided").style.display = 'none';
  $("#screenHome").style.display = '';
};

$("#btnNext").onclick = nextExercise;
$("#btnSkip").onclick = ()=> moveExercise(false);
$("#btnMarkDone").onclick = ()=> moveExercise(true);
$("#btnStartRest").onclick = startRest;
$("#btnSwap").onclick = ()=>{
  const d = DATA.days[guided.dayIndex];
  openModal(d.exercises[guided.exIndex]);
};

function startGuided(){
  $("#screenHome").style.display = 'none';
  $("#screenWorkout").style.display = 'none';
  $("#screenMobility").style.display = 'none';
  $("#screenGuided").style.display = '';
  soundOn = ls.get('soundOn', true);
  $("#toggleSound").checked = soundOn;
  renderGuided();
}

function renderGuided(){
  const d = DATA.days[guided.dayIndex]; if (!d){ return; }
  $("#guidedDayName").textContent = d.name;
  $("#guidedProgress").textContent = (guided.exIndex+1)+"/"+d.exercises.length;
  const ex = d.exercises[guided.exIndex];
  $("#guidedIllustration").innerHTML = inlineSVG[ex.name] || inlineSVG['default'];
  $("#guidedExerciseName").textContent = ex.name;
  $("#guidedMeta").textContent = "Sets: "+ex.sets+" • Reps: "+ex.reps+" • Rest: "+(ex.rest||0)+"s";
  saveMem();
}

function nextExercise(){ moveExercise(true); }

function moveExercise(markDone){
  const d = DATA.days[guided.dayIndex];
  if (!d) return;
  if (markDone){
    const doneKey = "done-"+d.id;
    const done = ls.get(doneKey, {});
    done[guided.exIndex] = true;
    ls.set(doneKey, done);
  }
  stopTimer();
  guided.exIndex += 1;
  if (guided.exIndex >= d.exercises.length){
    markDayComplete(guided.dayIndex);
    if (guided.dayIndex === DATA.days.length-1){
      openMobility();
      $("#screenGuided").style.display = 'none';
      return;
    } else {
      guided.dayIndex += 1;
      guided.exIndex = 0;
    }
  }
  if (soundOn) { try{ beep.play(); } catch(e){} }
  renderGuided();
}

function startRest(){
  const d = DATA.days[guided.dayIndex];
  const ex = d.exercises[guided.exIndex];
  const dur = (ex.rest || 0);
  guided.inRest = true; guided.restLeft = dur;
  $("#timer").textContent = formatTime(dur);
  if (guided.timerId) clearInterval(guided.timerId);
  guided.timerId = setInterval(()=>{
    guided.restLeft -= 1;
    $("#timer").textContent = formatTime(Math.max(0, guided.restLeft));
    if (guided.restLeft <= 0){
      stopTimer();
      if (soundOn) { try{ beep.play(); } catch(e){} }
    }
    saveMem();
  }, 1000);
}

function stopTimer(){
  guided.inRest = false;
  if (guided.timerId){ clearInterval(guided.timerId); guided.timerId = null; }
  $("#timer").textContent = "00:00";
}

function formatTime(s){ const m = String(Math.floor(s/60)).padStart(2,'0'); const ss = String(Math.floor(s%60)).padStart(2,'0'); return m+":"+ss; }

function saveMem(){ const mem = { dayIndex: guided.dayIndex, exIndex: guided.exIndex, inRest: guided.inRest, restLeft: guided.restLeft }; ls.set('mem', mem); }

window.addEventListener('load', async ()=>{
  await loadData();
  renderDays();
  renderWeek();
  showSplash();
  openHome();
  const mem = ls.get('mem', null);
  if (mem){ guided.dayIndex = mem.dayIndex || 0; guided.exIndex = mem.exIndex || 0; guided.inRest = false; guided.restLeft = 0; }
});
