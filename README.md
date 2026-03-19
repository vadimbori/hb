// ════════════════════════════════════════════════
// API — lightweight fetch wrapper
// ════════════════════════════════════════════════

const API = {
  async get(url) {
    const r = await fetch(url);
    return r.json();
  },
  async post(url, body) {
    const r = await fetch(url, { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(body) });
    return r.json();
  },
  async put(url, body) {
    const r = await fetch(url, { method:'PUT', headers:{'Content-Type':'application/json'}, body: JSON.stringify(body) });
    return r.json();
  },
  async delete(url) {
    const r = await fetch(url, { method:'DELETE' });
    return r.json();
  },
};

// ════════════════════════════════════════════════
// DATE HELPERS
// ════════════════════════════════════════════════

function todayStr() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
}

function dateToStr(d) {
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
}

function strToDate(s) {
  return new Date(s + 'T12:00:00');
}

function getWeekday(date) {
  const d = date.getDay(); // 0=Sun
  return d === 0 ? 6 : d - 1; // 0=Mon
}

// ════════════════════════════════════════════════
// TOAST
// ════════════════════════════════════════════════

let _toastTimer;
function toast(msg, dur = 2200) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(_toastTimer);
  _toastTimer = setTimeout(() => el.classList.remove('show'), dur);
}

// ════════════════════════════════════════════════
// COUNTDOWN (to June 7, 2026 00:00 MSK = June 6 21:00 UTC)
// ════════════════════════════════════════════════

const BIRTHDAY = new Date('2026-06-06T21:00:00Z'); // = June 7 00:00 MSK

function startCountdown(ids) {
  function update() {
    const diff = BIRTHDAY - new Date();
    if (diff <= 0) {
      ['d','h','m','s'].forEach(k => {
        const el = document.getElementById(ids[k]);
        if (el) el.textContent = '00';
      });
      return;
    }
    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff % 86400000) / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);
    const fmt = n => String(n).padStart(2,'0');
    if (ids.d && document.getElementById(ids.d)) document.getElementById(ids.d).textContent = fmt(d);
    if (ids.h && document.getElementById(ids.h)) document.getElementById(ids.h).textContent = fmt(h);
    if (ids.m && document.getElementById(ids.m)) document.getElementById(ids.m).textContent = fmt(m);
    if (ids.s && document.getElementById(ids.s)) document.getElementById(ids.s).textContent = fmt(s);
  }
  update();
  setInterval(update, 1000);
}

// ════════════════════════════════════════════════
// ACTIVE NAV ITEM
// ════════════════════════════════════════════════

function setActiveNav(href) {
  document.querySelectorAll('.nav-item, .top-nav-item').forEach(el => {
    el.classList.toggle('active', el.getAttribute('href') === href);
  });
}

// ════════════════════════════════════════════════
// CATEGORY COLORS
// ════════════════════════════════════════════════

const CAT_COLOR = {
  prog:'#5b9cf6', gym:'#f47a7a', cardio:'#fb9f50',
  english:'#34d1c5', voice:'#b08eff', memory:'#f0c060',
  youtube:'#f96060', book:'#5dd68a', plan:'#8890ab', rest:'#525870',
};
const CAT_EMOJI = {
  prog:'🖥', gym:'💪', cardio:'🏃', english:'🇬🇧', voice:'🎙',
  memory:'🧠', youtube:'🎬', book:'📚', plan:'📋', rest:'😴',
};
const CAT_LABEL = {
  prog:'Программирование', gym:'Зал', cardio:'Кардио',
  english:'Английский', voice:'Голос', memory:'Память',
  youtube:'YouTube', book:'Чтение', plan:'Планирование', rest:'Отдых',
};
