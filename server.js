<!DOCTYPE html>
<html lang="ru">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<meta name="theme-color" content="#080a10">
<title>LifePlan — Главная</title>
<link rel="stylesheet" href="/css/style.css">
<style>
.hero {
  background: linear-gradient(135deg, rgba(240,192,96,.07) 0%, transparent 65%);
  border: 1px solid rgba(240,192,96,.14);
  border-radius: 24px;
  padding: 24px;
  text-align: center;
  margin: 20px 0 0;
  position: relative;
  overflow: hidden;
}
.hero::after {
  content: '20';
  position: absolute; right:-12px; bottom:-28px;
  font-family:'Playfair Display',serif;
  font-size:130px; font-weight:900;
  color: rgba(240,192,96,.04); line-height:1;
  pointer-events:none; user-select:none;
}
.hero-title {
  font-family:'Playfair Display',serif;
  font-size:30px; font-weight:900; line-height:1.1;
  background: linear-gradient(135deg, #fff 0%, var(--gold) 60%, #f5d27a 100%);
  -webkit-background-clip:text; -webkit-text-fill-color:transparent;
  background-clip:text;
  margin-bottom:4px;
}
.cd-row {
  display: flex; align-items: center; justify-content: center; gap: 6px;
  margin-top: 18px;
}
.cd-box {
  background: var(--surface2); border: 1px solid var(--border);
  border-radius: 12px; padding: 8px 10px; text-align: center; min-width: 58px;
}
.cd-n { font-family:'JetBrains Mono',monospace; font-size:28px; font-weight:500; color:var(--gold); line-height:1; display:block; }
.cd-l { font-size:9px; color:var(--text3); text-transform:uppercase; letter-spacing:.1em; display:block; margin-top:3px; }
.cd-colon { font-size:24px; color:var(--text4); margin-bottom:14px; }

.streak-row {
  display:flex; align-items:center; gap:14px;
  background: var(--surface); border: 1px solid var(--border);
  border-radius: var(--r-lg); padding: 16px;
}
.streak-n { font-family:'JetBrains Mono',monospace; font-size:44px; font-weight:500; color:var(--gold); line-height:1; flex-shrink:0; }
.goal-item { display:flex; gap:12px; align-items:center; padding: 10px 0; border-bottom: 1px solid var(--border); }
.goal-item:last-child { border-bottom:none; }
.goal-emoji { font-size:20px; flex-shrink:0; }
.goal-text { flex:1; font-size:13px; color:var(--text2); }
.goal-pct { font-family:'JetBrains Mono',monospace; font-size:12px; color:var(--text3); white-space:nowrap; }

.today-quick {
  background: var(--surface); border: 1px solid var(--border);
  border-radius: var(--r-lg); overflow:hidden; cursor:pointer;
  transition: border-color .15s;
}
.today-quick:active { border-color: var(--border3); }
</style>
</head>
<body>

<nav class="top-nav">
  <span class="top-brand">🌅 LifePlan</span>
  <a href="/" class="top-nav-item active">Главная</a>
  <a href="/today.html" class="top-nav-item">Сегодня</a>
  <a href="/week.html" class="top-nav-item">Неделя</a>
  <a href="/cards.html" class="top-nav-item">Карточки</a>
  <a href="/stats.html" class="top-nav-item">Статистика</a>
  <div class="top-nav-right">
    <a href="/wrapped.html" class="btn btn-sm btn-ghost">🎂 Итоги</a>
  </div>
</nav>

<div class="page">

  <!-- HERO -->
  <div class="hero animate">
    <div class="hero-title">7 июня 2026</div>
    <div style="font-size:13px;color:var(--text3);margin-top:2px">Твоё 20-летие · До старта новой жизни</div>
    <div class="cd-row">
      <div class="cd-box"><span class="cd-n" id="cd-d">--</span><span class="cd-l">дней</span></div>
      <span class="cd-colon">:</span>
      <div class="cd-box"><span class="cd-n" id="cd-h">--</span><span class="cd-l">часов</span></div>
      <span class="cd-colon">:</span>
      <div class="cd-box"><span class="cd-n" id="cd-m">--</span><span class="cd-l">минут</span></div>
      <span class="cd-colon">:</span>
      <div class="cd-box"><span class="cd-n" id="cd-s">--</span><span class="cd-l">секунд</span></div>
    </div>
  </div>

  <!-- TODAY -->
  <div class="section-h d1 animate">
    <div class="section-title">Сегодня</div>
    <a href="/today.html" class="section-action">открыть →</a>
  </div>
  <div class="today-quick d2 animate" onclick="location.href='/today.html'">
    <div class="card-header">
      <div class="card-title" id="today-dayname">---</div>
      <div id="today-badge" class="badge badge-blue">0 / 0</div>
    </div>
    <div class="card-body" style="padding-top:10px">
      <div class="pbar" style="margin-bottom:10px">
        <div class="pbar-fill" id="today-pbar" style="width:0%;background:var(--green)"></div>
      </div>
      <div id="today-sub" style="font-size:13px;color:var(--text3)">Нажми чтобы открыть расписание</div>
    </div>
  </div>

  <!-- STREAK -->
  <div class="section-h d3 animate"><div class="section-title">Серия</div></div>
  <div class="streak-row d3 animate">
    <div class="streak-n" id="streak">0</div>
    <div>
      <div style="font-size:14px;font-weight:600">дней подряд 🔥</div>
      <div style="font-size:12px;color:var(--text3);margin-top:3px">Лучшая серия: <span id="best-streak">0</span> дней</div>
    </div>
  </div>

  <!-- QUICK STATS -->
  <div class="section-h d4 animate">
    <div class="section-title">За всё время</div>
    <a href="/stats.html" class="section-action">все →</a>
  </div>
  <div class="stat-grid d4 animate" style="grid-template-columns:repeat(3,1fr)">
    <div class="stat-card" style="--c:var(--rose)"><span class="stat-num" id="qs-gym" style="color:var(--rose)">0</span><div class="stat-lbl">💪 тренировок</div></div>
    <div class="stat-card"><span class="stat-num" id="qs-prog" style="color:var(--blue)">0</span><div class="stat-lbl">🖥 прогр.</div></div>
    <div class="stat-card"><span class="stat-num" id="qs-eng" style="color:var(--teal)">0</span><div class="stat-lbl">🇬🇧 англ.</div></div>
  </div>
  <div class="stat-grid d5 animate" style="grid-template-columns:repeat(2,1fr);margin-top:10px">
    <div class="stat-card"><span class="stat-num" id="qs-steps" style="color:var(--orange)">0</span><div class="stat-lbl">👣 шагов</div></div>
    <div class="stat-card"><span class="stat-num" id="qs-cards" style="color:var(--purple)">0</span><div class="stat-lbl">🧠 карточек</div></div>
  </div>

  <!-- GOALS -->
  <div class="section-h animate"><div class="section-title">Цели к 7 июня</div></div>
  <div class="card animate">
    <div class="card-body" id="goals-list" style="padding:0 0 0"></div>
  </div>

</div><!-- /page -->

<nav class="bottom-nav">
  <a href="/" class="nav-item active"><span class="nav-icon">🏠</span><span class="nav-label">Главная</span></a>
  <a href="/today.html" class="nav-item"><span class="nav-icon">📅</span><span class="nav-label">Сегодня</span></a>
  <a href="/week.html" class="nav-item"><span class="nav-icon">🗓</span><span class="nav-label">Неделя</span></a>
  <a href="/cards.html" class="nav-item" id="nav-cards"><span class="nav-icon">🧠</span><span class="nav-label">Карточки</span></a>
  <a href="/stats.html" class="nav-item"><span class="nav-icon">📊</span><span class="nav-label">Статис.</span></a>
</nav>
<div class="toast" id="toast"></div>

<script src="/js/data.js"></script>
<script src="/js/api.js"></script>
<script>
startCountdown({ d:'cd-d', h:'cd-h', m:'cd-m', s:'cd-s' });

async function loadDashboard() {
  const today = todayStr();
  const wd = getWeekday(new Date());

  // Day info
  document.getElementById('today-dayname').textContent = DAY_NAMES[wd] + ' · ' + DAY_THEMES[wd];

  // Today progress
  const dayData = await API.get(`/api/day/${today}`);
  const tasks = getTasksForDate(new Date());
  const custom = dayData.customTasks || [];
  const trackable = [...tasks, ...custom].filter(t => t.track);
  const done = new Set(dayData.completedIds || []);
  const doneCount = trackable.filter(t => done.has(t.id)).length;
  const total = trackable.length;
  const pct = total > 0 ? Math.round(doneCount/total*100) : 0;
  document.getElementById('today-badge').textContent = `${doneCount} / ${total}`;
  document.getElementById('today-pbar').style.width = pct + '%';
  if (dayData.log?.mood) {
    const moods = ['','😞','😕','😐','🙂','😄'];
    document.getElementById('today-sub').textContent = `Настроение: ${moods[dayData.log.mood]} · ${pct}% выполнено`;
  } else {
    document.getElementById('today-sub').textContent = `${pct}% задач выполнено — нажми для деталей`;
  }

  // Stats
  const stats = await API.get('/api/stats/overview');
  document.getElementById('streak').textContent = stats.streak || 0;
  document.getElementById('best-streak').textContent = stats.bestStreak || 0;
  document.getElementById('qs-gym').textContent  = stats.catTotals?.gym || 0;
  document.getElementById('qs-prog').textContent = stats.catTotals?.prog || 0;
  document.getElementById('qs-eng').textContent  = stats.catTotals?.english || 0;
  document.getElementById('qs-steps').textContent = (stats.stepsData?.total || 0).toLocaleString('ru-RU');
  document.getElementById('qs-cards').textContent = stats.cardReviews || 0;

  // Due cards badge
  const { dueCount } = await API.get('/api/cards?due=1');
  if (dueCount > 0) {
    const navCards = document.getElementById('nav-cards');
    navCards.insertAdjacentHTML('beforeend', `<span class="nav-badge">${dueCount > 99 ? '99+' : dueCount}</span>`);
  }

  // Goals
  const GOALS = [
    { e:'🇬🇧', t:'Говорить и писать на EN',    v: stats.catTotals?.english || 0, max: 80,  unit:'сессий' },
    { e:'💪',  t:'Тренировки в зале',           v: stats.catTotals?.gym     || 0, max: 48,  unit:'/48' },
    { e:'🎬',  t:'YouTube-сессии',              v: stats.catTotals?.youtube || 0, max: 6,   unit:'/6' },
    { e:'👣',  t:'Средний шаг/день',            v: stats.stepsData?.avg     || 0, max:10000,unit:`шаг/д` },
    { e:'🧠',  t:'Карточки повторены',          v: stats.cardReviews        || 0, max: 500, unit:'' },
  ];

  document.getElementById('goals-list').innerHTML = GOALS.map(g => {
    const pct = Math.min(100, Math.round(g.v / g.max * 100));
    return `<div class="goal-item" style="padding:12px 16px">
      <span class="goal-emoji">${g.e}</span>
      <div style="flex:1">
        <div style="font-size:13px;color:var(--text2);margin-bottom:5px">${g.t}</div>
        <div class="pbar"><div class="pbar-fill" style="width:${pct}%;background:var(--green)"></div></div>
      </div>
      <span class="goal-pct">${typeof g.v === 'number' && g.v > 999 ? g.v.toLocaleString('ru-RU') : g.v} ${g.unit}</span>
    </div>`;
  }).join('');
}

loadDashboard();
</script>
</body>
</html>
