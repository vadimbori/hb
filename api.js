<!DOCTYPE html>
<html lang="ru">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="theme-color" content="#080a10">
<title>Сегодня · LifePlan</title>
<link rel="stylesheet" href="/css/style.css">
<style>
.day-summary {
  background: var(--surface); border: 1px solid var(--border);
  border-radius: var(--r-lg); padding: 16px; margin-bottom: 4px;
}
.tabs { display:flex; gap:6px; border-bottom:1px solid var(--border); padding: 0 0 0; margin-bottom:16px; overflow-x:auto; scrollbar-width:none; }
.tabs::-webkit-scrollbar { display:none; }
.tab { flex-shrink:0; padding:10px 16px; font-size:13.5px; font-weight:500; color:var(--text3); border-bottom:2px solid transparent; cursor:pointer; transition:all .15s; white-space:nowrap; }
.tab.active { color:var(--gold); border-bottom-color:var(--gold); }
.tab-panel { display:none; }
.tab-panel.active { display:block; }

.kbju-summary {
  display:grid; grid-template-columns:repeat(4,1fr); gap:8px; margin-bottom:14px;
}
.kbju-stat {
  background: var(--surface2); border-radius: 12px; padding:10px 8px; text-align:center;
  border: 1px solid var(--border);
}
.kbju-stat-num { font-family:'JetBrains Mono',monospace; font-size:22px; font-weight:500; line-height:1; display:block; }
.kbju-stat-lbl { font-size:10px; color:var(--text3); margin-top:4px; font-weight:600; text-transform:uppercase; letter-spacing:.05em; }

.add-btn {
  display:flex; align-items:center; justify-content:center; gap:7px;
  width:100%; padding:12px;
  background:var(--surface2); border:1.5px dashed var(--border2);
  border-radius:12px; color:var(--text3); font-size:13.5px; font-weight:500;
  cursor:pointer; transition:all .15s; margin-top:10px;
}
.add-btn:active { background:var(--surface3); }
</style>
</head>
<body>

<nav class="top-nav">
  <span class="top-brand">🌅 LifePlan</span>
  <a href="/" class="top-nav-item">Главная</a>
  <a href="/today.html" class="top-nav-item active">Сегодня</a>
  <a href="/week.html" class="top-nav-item">Неделя</a>
  <a href="/cards.html" class="top-nav-item">Карточки</a>
  <a href="/stats.html" class="top-nav-item">Статистика</a>
</nav>

<!-- Date nav -->
<div class="date-scroll" id="date-nav"></div>

<!-- Page header -->
<div style="padding:16px 16px 0">
  <div style="font-family:'Playfair Display',serif;font-size:22px;font-weight:700" id="ph-title">Сегодня</div>
  <div style="font-size:13px;color:var(--text3);margin-top:2px" id="ph-sub"></div>
</div>

<div class="page">

  <!-- Summary card -->
  <div class="day-summary animate">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
      <div style="font-size:15px;font-weight:600" id="s-day">---</div>
      <div id="s-badge" class="badge badge-blue">0/0</div>
    </div>
    <div class="pbar"><div class="pbar-fill" id="s-pbar" style="width:0%;background:var(--green)"></div></div>
    <div style="display:flex;gap:16px;margin-top:10px;flex-wrap:wrap">
      <div style="font-size:12px;color:var(--text3)">Сделано: <strong id="s-done" style="color:var(--text)">0</strong></div>
      <div style="font-size:12px;color:var(--text3)">Осталось: <strong id="s-left" style="color:var(--text)">0</strong></div>
    </div>
  </div>

  <!-- Tabs -->
  <div class="tabs animate d1">
    <div class="tab active" data-tab="tasks">📋 Задачи</div>
    <div class="tab" data-tab="nutrition">🥗 КБЖУ</div>
    <div class="tab" data-tab="steps">👣 Шаги</div>
    <div class="tab" data-tab="mood">😊 День</div>
  </div>

  <!-- ── TASKS TAB ── -->
  <div class="tab-panel active" id="tab-tasks">
    <div class="filter-row" id="cat-filters" style="margin-bottom:12px"></div>
    <div class="card" id="tasks-card">
      <div id="tasks-list"><div class="empty"><span class="empty-icon">⏳</span>Загрузка...</div></div>
    </div>
    <button class="add-btn" onclick="openAddSheet()">+ Добавить свою задачу</button>
  </div>

  <!-- ── NUTRITION TAB ── -->
  <div class="tab-panel" id="tab-nutrition">
    <div class="ribbon animate" style="margin-bottom:16px">
      <strong>Цель:</strong> ~2200 ккал · белок 170+ г · жир 70 г · углеводы 200 г · вода 2.5 л
    </div>
    <div class="kbju-summary" id="kbju-summary">
      <div class="kbju-stat"><span class="kbju-stat-num" id="ks-cal" style="color:var(--orange)">0</span><div class="kbju-stat-lbl">ккал</div></div>
      <div class="kbju-stat"><span class="kbju-stat-num" id="ks-prot" style="color:var(--blue)">0</span><div class="kbju-stat-lbl">белок г</div></div>
      <div class="kbju-stat"><span class="kbju-stat-num" id="ks-fat" style="color:var(--gold)">0</span><div class="kbju-stat-lbl">жир г</div></div>
      <div class="kbju-stat"><span class="kbju-stat-num" id="ks-carb" style="color:var(--green)">0</span><div class="kbju-stat-lbl">углев г</div></div>
    </div>

    <div class="card animate">
      <div class="card-header"><div class="card-title">Внести данные</div></div>
      <div class="card-body">
        <div class="kbju-grid">
          <div class="kbju-box" style="border-top:2px solid var(--orange)">
            <span class="kbju-label">Калории</span>
            <input type="number" class="kbju-input" id="n-cal" placeholder="0" min="0" max="9999">
            <div class="kbju-unit">ккал</div>
          </div>
          <div class="kbju-box" style="border-top:2px solid var(--blue)">
            <span class="kbju-label">Белок</span>
            <input type="number" class="kbju-input" id="n-prot" placeholder="0" min="0" max="999">
            <div class="kbju-unit">г</div>
          </div>
          <div class="kbju-box" style="border-top:2px solid var(--gold)">
            <span class="kbju-label">Жиры</span>
            <input type="number" class="kbju-input" id="n-fat" placeholder="0" min="0" max="999">
            <div class="kbju-unit">г</div>
          </div>
          <div class="kbju-box" style="border-top:2px solid var(--green)">
            <span class="kbju-label">Углев.</span>
            <input type="number" class="kbju-input" id="n-carb" placeholder="0" min="0" max="999">
            <div class="kbju-unit">г</div>
          </div>
        </div>
        <div class="kbju-grid" style="margin-top:10px;grid-template-columns:1fr 1fr">
          <div class="kbju-box" style="border-top:2px solid var(--teal)">
            <span class="kbju-label">Вода</span>
            <input type="number" class="kbju-input" id="n-water" placeholder="0.0" step="0.1" min="0" max="10" style="font-size:20px">
            <div class="kbju-unit">литров</div>
          </div>
          <div class="kbju-box" style="border-top:2px solid var(--border)">
            <span class="kbju-label">Заметка</span>
            <input type="text" id="n-note" placeholder="что ел..." style="width:100%;background:none;font-size:13px;color:var(--text);text-align:center">
          </div>
        </div>
        <button class="btn btn-primary btn-full" style="margin-top:14px" onclick="saveNutrition()">💾 Сохранить КБЖУ</button>
      </div>
    </div>

    <!-- Targets analysis -->
    <div class="card animate d1" id="nutrition-analysis" style="margin-top:12px;display:none">
      <div class="card-body" id="nutrition-analysis-body"></div>
    </div>
  </div>

  <!-- ── STEPS TAB ── -->
  <div class="tab-panel" id="tab-steps">
    <div class="card animate">
      <div class="steps-big">
        <span class="steps-num" id="steps-display">0</span>
        <div class="steps-sub">шагов сегодня</div>
        <div style="margin-top:6px;font-size:12px;color:var(--text3)" id="steps-km"></div>
      </div>
      <div style="padding:0 20px 20px">
        <div class="pbar" style="margin-bottom:8px">
          <div class="pbar-fill" id="steps-pbar" style="width:0%;background:var(--orange)"></div>
        </div>
        <div style="font-size:12px;color:var(--text3);text-align:center" id="steps-goal-label">Цель: 10 000 шагов</div>
      </div>
    </div>
    <div class="card animate d1" style="margin-top:12px">
      <div class="card-body">
        <div class="field">
          <label>Шаги за день</label>
          <input type="number" id="steps-input" placeholder="7500" min="0" max="99999" style="font-size:20px;text-align:center;font-family:'JetBrains Mono',monospace">
        </div>
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:14px">
          <button class="btn btn-ghost btn-sm" onclick="setSteps(5000)">5 000</button>
          <button class="btn btn-ghost btn-sm" onclick="setSteps(8000)">8 000</button>
          <button class="btn btn-ghost btn-sm" onclick="setSteps(10000)">10 000</button>
        </div>
        <button class="btn btn-primary btn-full" onclick="saveSteps()">👣 Сохранить шаги</button>
      </div>
    </div>
  </div>

  <!-- ── MOOD TAB ── -->
  <div class="tab-panel" id="tab-mood">
    <div class="card animate" style="margin-bottom:12px">
      <div class="card-header"><div class="card-title">Как прошёл день?</div><div id="mood-label" style="font-size:13px;color:var(--text3)">не оценён</div></div>
      <div class="card-body">
        <div class="mood-row" id="mood-picker">
          <button class="mood-btn" data-v="1">😞</button>
          <button class="mood-btn" data-v="2">😕</button>
          <button class="mood-btn" data-v="3">😐</button>
          <button class="mood-btn" data-v="4">🙂</button>
          <button class="mood-btn" data-v="5">😄</button>
        </div>
        <div id="mood-analysis" style="margin-top:14px;font-size:13.5px;color:var(--text2);line-height:1.6;display:none;background:var(--surface2);border-radius:12px;padding:12px 14px"></div>
      </div>
    </div>
    <div class="card animate d1">
      <div class="card-header"><div class="card-title">Заметки дня</div><div style="font-size:11px;color:var(--text4)">автосохр.</div></div>
      <div class="card-body" style="padding-top:10px">
        <textarea id="day-note" class="input" style="min-height:100px" placeholder="Что было сложным? Что получилось? Инсайты дня..."></textarea>
      </div>
    </div>
  </div>

</div><!-- /page -->

<!-- ════════════ ADD TASK SHEET ════════════ -->
<div class="overlay" id="add-overlay" style="display:none" onclick="if(event.target===this)closeSheet('add-overlay')">
  <div class="sheet">
    <div class="sheet-handle"></div>
    <div class="sheet-title">Добавить задачу</div>
    <div class="field"><label>Название *</label><input type="text" id="a-name" placeholder="Название задачи"></div>
    <div class="field"><label>Время</label><input type="text" id="a-time" placeholder="20:00–21:00"></div>
    <div class="field"><label>Описание</label><input type="text" id="a-detail" placeholder="Детали..."></div>
    <div class="field"><label>Категория</label>
      <select id="a-type">
        <option value="plan">📋 Планирование</option><option value="prog">🖥 Программирование</option>
        <option value="gym">💪 Зал</option><option value="cardio">🏃 Кардио</option>
        <option value="english">🇬🇧 Английский</option><option value="voice">🎙 Голос</option>
        <option value="memory">🧠 Память</option><option value="youtube">🎬 YouTube</option>
        <option value="book">📚 Чтение</option><option value="rest">😴 Отдых</option>
      </select>
    </div>
    <div style="display:flex;align-items:center;gap:10px;margin-bottom:18px">
      <input type="checkbox" id="a-track" checked style="width:18px;height:18px;accent-color:var(--gold)">
      <label for="a-track" style="font-size:14px;color:var(--text)">Учитывать в статистике</label>
    </div>
    <div style="display:flex;gap:10px">
      <button class="btn btn-primary" style="flex:1" onclick="saveAddTask()">Добавить</button>
      <button class="btn btn-ghost" onclick="closeSheet('add-overlay')">Отмена</button>
    </div>
  </div>
</div>

<!-- ════════════ EDIT TASK SHEET ════════════ -->
<div class="overlay" id="edit-overlay" style="display:none" onclick="if(event.target===this)closeSheet('edit-overlay')">
  <div class="sheet">
    <div class="sheet-handle"></div>
    <div class="sheet-title">Редактировать задачу</div>
    <div class="field"><label>Время</label><input type="text" id="e-time"></div>
    <div class="field"><label>Название</label><input type="text" id="e-name"></div>
    <div class="field"><label>Описание</label><input type="text" id="e-detail"></div>
    <div style="display:flex;gap:10px">
      <button class="btn btn-primary" style="flex:1" onclick="saveEditTask()">Сохранить</button>
      <button class="btn btn-ghost" onclick="closeSheet('edit-overlay')">Отмена</button>
    </div>
  </div>
</div>

<!-- Delete confirm -->
<div class="overlay" id="del-overlay" style="display:none" onclick="if(event.target===this)closeSheet('del-overlay')">
  <div class="sheet">
    <div class="sheet-handle"></div>
    <div class="sheet-title">Удалить задачу?</div>
    <p style="font-size:14px;color:var(--text2);margin-bottom:20px">«<span id="del-name"></span>» — задача будет удалена из этого дня.</p>
    <div style="display:flex;gap:10px">
      <button class="btn btn-danger" style="flex:1" onclick="confirmDelete()">Удалить</button>
      <button class="btn btn-ghost" onclick="closeSheet('del-overlay')">Отмена</button>
    </div>
  </div>
</div>

<nav class="bottom-nav">
  <a href="/" class="nav-item"><span class="nav-icon">🏠</span><span class="nav-label">Главная</span></a>
  <a href="/today.html" class="nav-item active"><span class="nav-icon">📅</span><span class="nav-label">Сегодня</span></a>
  <a href="/week.html" class="nav-item"><span class="nav-icon">🗓</span><span class="nav-label">Неделя</span></a>
  <a href="/cards.html" class="nav-item"><span class="nav-icon">🧠</span><span class="nav-label">Карточки</span></a>
  <a href="/stats.html" class="nav-item"><span class="nav-icon">📊</span><span class="nav-label">Статис.</span></a>
</nav>
<div class="toast" id="toast"></div>

<script src="/js/data.js"></script>
<script src="/js/api.js"></script>
<script>
let currentDate = new Date();
let currentStr  = todayStr();
let editingId   = null;
let deletingId  = null;
let activeFilter = 'all';
let dayData = null;

// ── DATE NAV ──────────────────────────────
function buildDateNav() {
  const nav = document.getElementById('date-nav');
  nav.innerHTML = '';
  for (let i = -4; i <= 1; i++) {
    const d = new Date(); d.setDate(d.getDate() + i);
    const ds = dateToStr(d);
    const isTod = ds === todayStr();
    const label = isTod ? 'Сегодня' : d.toLocaleDateString('ru-RU',{weekday:'short',day:'numeric',month:'short'});
    const pill = document.createElement('button');
    pill.className = 'date-pill' + (ds === currentStr ? ' active' : '');
    pill.textContent = label;
    pill.onclick = () => { currentStr = ds; currentDate = strToDate(ds); buildDateNav(); renderAll(); };
    nav.appendChild(pill);
    if (isTod) setTimeout(() => pill.scrollIntoView({behavior:'smooth',inline:'center'}), 50);
  }
}

// ── TABS ─────────────────────────────────
document.querySelectorAll('.tab').forEach(t => {
  t.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach(x => x.classList.remove('active'));
    document.querySelectorAll('.tab-panel').forEach(x => x.classList.remove('active'));
    t.classList.add('active');
    document.getElementById('tab-' + t.dataset.tab).classList.add('active');
  });
});

// ── RENDER ALL ────────────────────────────
async function renderAll() {
  const wd = getWeekday(currentDate);
  const isTod = currentStr === todayStr();
  document.getElementById('ph-title').textContent = isTod ? 'Сегодня' : DAY_NAMES[wd];
  document.getElementById('ph-sub').textContent = currentDate.toLocaleDateString('ru-RU',{weekday:'long',year:'numeric',month:'long',day:'numeric'});

  dayData = await API.get(`/api/day/${currentStr}`);
  renderSummary();
  renderTasks();
  buildFilters();

  // Nutrition
  const nutData = await API.get(`/api/nutrition/${currentStr}`);
  renderNutrition(nutData.nutrition);

  // Steps
  const stepsData = await API.get(`/api/steps/${currentStr}`);
  renderSteps(stepsData.steps || 0);

  // Mood
  renderMood();
  if (dayData.log?.note) document.getElementById('day-note').value = dayData.log.note;
  else document.getElementById('day-note').value = '';
}

// ── SUMMARY ──────────────────────────────
function getFullTasks() {
  return [...(getTasksForDate(currentDate) || []), ...(dayData?.customTasks || [])];
}

function renderSummary() {
  const wd = getWeekday(currentDate);
  document.getElementById('s-day').textContent = DAY_NAMES[wd] + ' · ' + DAY_THEMES[wd];
  const tasks = getFullTasks().filter(t => t.track);
  const done  = new Set(dayData?.completedIds || []);
  const n     = tasks.filter(t => done.has(t.id)).length;
  const tot   = tasks.length;
  const pct   = tot > 0 ? Math.round(n / tot * 100) : 0;
  document.getElementById('s-badge').textContent = `${n}/${tot}`;
  document.getElementById('s-pbar').style.width  = pct + '%';
  document.getElementById('s-done').textContent  = n;
  document.getElementById('s-left').textContent  = tot - n;
}

// ── TASKS ────────────────────────────────
function buildFilters() {
  const types = new Set(getFullTasks().map(t => t.type));
  const row = document.getElementById('cat-filters');
  row.innerHTML = `<button class="filter-chip active" data-c="all">Все</button>`;
  types.forEach(c => {
    if (!CAT_EMOJI[c]) return;
    const btn = document.createElement('button');
    btn.className = 'filter-chip';
    btn.dataset.c = c;
    btn.style.color = CAT_COLOR[c] || '';
    btn.textContent = (CAT_EMOJI[c]||'') + ' ' + (CAT_LABEL[c]||c).split(' ')[0];
    row.appendChild(btn);
  });
  row.querySelectorAll('.filter-chip').forEach(b => {
    b.onclick = () => {
      activeFilter = b.dataset.c;
      row.querySelectorAll('.filter-chip').forEach(x => x.classList.toggle('active', x.dataset.c === activeFilter));
      renderTasks();
    };
  });
}

function renderTasks() {
  let tasks = getFullTasks();
  if (activeFilter !== 'all') tasks = tasks.filter(t => t.type === activeFilter);
  const done  = new Set(dayData?.completedIds || []);
  const overs = dayData?.overrides || {};

  if (!tasks.length) {
    document.getElementById('tasks-list').innerHTML =
      `<div class="empty"><span class="empty-icon">✅</span>Нет задач</div>`;
    return;
  }

  document.getElementById('tasks-list').innerHTML = tasks.map(t => {
    const ov      = overs[t.id] || {};
    const name    = ov.name   !== undefined ? ov.name   : t.name;
    const detail  = ov.detail !== undefined ? ov.detail : (t.detail || '');
    const time    = ov.time   !== undefined ? ov.time   : t.time;
    const isDone  = done.has(t.id);
    const isCustom = t.id.startsWith('ct_');
    const color   = CAT_COLOR[t.type] || '#9099b5';
    const trackBadge = t.track ? `<span style="font-size:9px;color:var(--text4);font-family:JetBrains Mono,monospace;flex-shrink:0">●</span>` : '';
    return `<div class="task-item ${isDone?'done':''}" id="ti-${t.id}">
      <div class="task-check ${isDone?'done':''}" onclick="toggleTask('${t.id}')"></div>
      <div class="task-line" style="background:${color}"></div>
      <div class="task-body" onclick="toggleTask('${t.id}')">
        <div class="task-time">${time}</div>
        <div class="task-name">${name}</div>
        ${detail ? `<div class="task-detail">${detail}</div>` : ''}
      </div>
      ${trackBadge}
      <div class="task-actions">
        <button class="task-action-btn" onclick="openEditSheet('${t.id}')" title="Редактировать">✏️</button>
        ${isCustom ? `<button class="task-action-btn" onclick="openDelSheet('${t.id}','${name.replace(/'/g,"\\'")}')">🗑</button>` : ''}
      </div>
    </div>`;
  }).join('');
}

// ── TASK ACTIONS ──────────────────────────
async function toggleTask(id) {
  const done = new Set(dayData.completedIds || []);
  const nowDone = !done.has(id);
  await API.post(`/api/day/${currentStr}/task/${id}/toggle`, { done: nowDone });
  if (nowDone) done.add(id); else done.delete(id);
  dayData.completedIds = [...done];
  renderSummary();
  renderTasks();
  if (nowDone) toast('✅ Выполнено!');
}

function openEditSheet(id) {
  editingId = id;
  const tasks = getFullTasks();
  const t = tasks.find(x => x.id === id);
  if (!t) return;
  const ov = (dayData.overrides || {})[id] || {};
  document.getElementById('e-time').value   = ov.time   !== undefined ? ov.time   : t.time;
  document.getElementById('e-name').value   = ov.name   !== undefined ? ov.name   : t.name;
  document.getElementById('e-detail').value = ov.detail !== undefined ? ov.detail : (t.detail || '');
  document.getElementById('edit-overlay').style.display = 'flex';
}
async function saveEditTask() {
  await API.post(`/api/day/${currentStr}/task/${editingId}/edit`, {
    time: document.getElementById('e-time').value.trim(),
    name: document.getElementById('e-name').value.trim(),
    detail: document.getElementById('e-detail').value.trim(),
  });
  closeSheet('edit-overlay');
  dayData = await API.get(`/api/day/${currentStr}`);
  renderTasks(); toast('✏️ Обновлено');
}

function openAddSheet() {
  ['a-name','a-time','a-detail'].forEach(id => document.getElementById(id).value = '');
  document.getElementById('add-overlay').style.display = 'flex';
  setTimeout(() => document.getElementById('a-name').focus(), 200);
}
async function saveAddTask() {
  const name = document.getElementById('a-name').value.trim();
  if (!name) { toast('⚠️ Введи название'); return; }
  await API.post(`/api/day/${currentStr}/custom`, {
    name, time: document.getElementById('a-time').value.trim(),
    detail: document.getElementById('a-detail').value.trim(),
    type: document.getElementById('a-type').value,
    track: document.getElementById('a-track').checked,
  });
  closeSheet('add-overlay');
  dayData = await API.get(`/api/day/${currentStr}`);
  buildFilters(); renderSummary(); renderTasks(); toast('➕ Задача добавлена');
}

function openDelSheet(id, name) { deletingId = id; document.getElementById('del-name').textContent = name; document.getElementById('del-overlay').style.display = 'flex'; }
async function confirmDelete() {
  await API.delete(`/api/day/${currentStr}/custom/${deletingId}`);
  closeSheet('del-overlay');
  dayData = await API.get(`/api/day/${currentStr}`);
  buildFilters(); renderSummary(); renderTasks(); toast('🗑 Удалено');
}

function closeSheet(id) { document.getElementById(id).style.display = 'none'; }

// ── NUTRITION ────────────────────────────
function renderNutrition(n) {
  const ks = { cal: n?.calories||0, prot: n?.protein||0, fat: n?.fat||0, carb: n?.carbs||0 };
  ['cal','prot','fat','carb'].forEach(k => {
    const el = document.getElementById('ks-'+k);
    if (el) el.textContent = Math.round(ks[k]) || 0;
  });
  if (n) {
    ['cal','prot','fat','carb','water','note'].forEach(k => {
      const map = {cal:'n-cal',prot:'n-prot',fat:'n-fat',carb:'n-carb',water:'n-water',note:'n-note'};
      const el = document.getElementById(map[k]);
      if (el && n[k === 'cal' ? 'calories' : k === 'prot' ? 'protein' : k === 'carb' ? 'carbs' : k] !== undefined)
        el.value = n[k === 'cal' ? 'calories' : k === 'prot' ? 'protein' : k === 'carb' ? 'carbs' : k] || '';
    });
    // Analysis
    const cal = n.calories || 0;
    const prot = n.protein || 0;
    if (cal > 0) {
      const analysis = document.getElementById('nutrition-analysis');
      const body = document.getElementById('nutrition-analysis-body');
      analysis.style.display = 'block';
      const msgs = [];
      if (cal < 1500) msgs.push('⚠️ Калорий слишком мало — тело будет разрушать мышцы. Минимум 1800 ккал.');
      else if (cal > 3000) msgs.push('🔥 Калорий многовато для дефицита. Цель: 2000–2400 ккал.');
      else msgs.push('✅ Калорийность в норме.');
      if (prot < 140) msgs.push('⚠️ Белка недостаточно! Нужно 160–180 г. Добавь курицу, творог, яйца.');
      else msgs.push(`💪 Белок ${prot}г — отлично! Мышцы говорят спасибо.`);
      if (n.water < 2) msgs.push('💧 Воды маловато. Цель — 2.5 л в день.');
      body.innerHTML = msgs.map(m => `<div style="margin-bottom:6px">${m}</div>`).join('');
    }
  }
}

async function saveNutrition() {
  await API.post(`/api/nutrition/${currentStr}`, {
    calories: parseFloat(document.getElementById('n-cal').value)   || 0,
    protein:  parseFloat(document.getElementById('n-prot').value)  || 0,
    fat:      parseFloat(document.getElementById('n-fat').value)   || 0,
    carbs:    parseFloat(document.getElementById('n-carb').value)  || 0,
    water:    parseFloat(document.getElementById('n-water').value) || 0,
    note:     document.getElementById('n-note').value,
  });
  const data = await API.get(`/api/nutrition/${currentStr}`);
  renderNutrition(data.nutrition);
  toast('🥗 КБЖУ сохранено!');
}

// ── STEPS ────────────────────────────────
function renderSteps(steps) {
  document.getElementById('steps-display').textContent = steps.toLocaleString('ru-RU');
  document.getElementById('steps-input').value = steps || '';
  const km = (steps * 0.00075).toFixed(2);
  document.getElementById('steps-km').textContent = steps > 0 ? `≈ ${km} км` : '';
  const pct = Math.min(100, Math.round(steps / 10000 * 100));
  document.getElementById('steps-pbar').style.width = pct + '%';
  document.getElementById('steps-goal-label').textContent = `${pct}% от цели · 10 000 шагов`;
}

function setSteps(n) { document.getElementById('steps-input').value = n; }

async function saveSteps() {
  const steps = parseInt(document.getElementById('steps-input').value) || 0;
  await API.post(`/api/steps/${currentStr}`, { steps });
  renderSteps(steps);
  toast('👣 Шаги сохранены!');
}

// ── MOOD ─────────────────────────────────
function renderMood() {
  const mood = dayData?.log?.mood || null;
  const labels = ['','😞','😕','😐','🙂','😄'];
  const words  = ['','Очень плохо','Плохо','Нормально','Хорошо','Отлично'];
  document.querySelectorAll('.mood-btn').forEach(b => b.classList.toggle('active', parseInt(b.dataset.v) === mood));
  document.getElementById('mood-label').textContent = mood ? `${labels[mood]} ${words[mood]}` : 'не оценён';
  const analysis = document.getElementById('mood-analysis');
  if (mood) {
    const tasks = getFullTasks().filter(t => t.track);
    const done = new Set(dayData.completedIds || []);
    const pct = tasks.length > 0 ? Math.round(done.size / tasks.length * 100) : 0;
    const msgs = {
      '5_hi': '🔥 Огонь! Настроение отличное, продуктивность высокая. Именно такие дни меняют жизнь.',
      '5_lo': '😊 Настроение прекрасное! Завтра конвертируй этот заряд в результат.',
      '4_hi': '💪 Хороший день — и по настроению, и по делам. Серия продолжается!',
      '4_lo': '🙂 Настрой есть — теперь добавь действия.',
      '3_hi': `📊 Средний день, но ${pct}% задач — это реальная работа. Respect.`,
      '3_lo': '🌱 Ничего страшного. Не каждый день идеальный.',
      '2_hi': '💡 Тяжело — но ты всё равно делал. Это и есть настоящая дисциплина.',
      '2_lo': '🌊 Трудный день. Поспи, завтра начнём заново.',
      '1_hi': '🦾 Худший день? А ты всё равно выполнил задачи. Это легенда.',
      '1_lo': '🌱 Совсем тяжело. Выпей воды, ляг спать. Завтра — новая возможность.',
    };
    const k = mood + '_' + (pct >= 50 ? 'hi' : 'lo');
    analysis.textContent = msgs[k] || `Продуктивность: ${pct}%`;
    analysis.style.display = 'block';
  } else {
    analysis.style.display = 'none';
  }
}

document.getElementById('mood-picker').addEventListener('click', async e => {
  const btn = e.target.closest('.mood-btn');
  if (!btn) return;
  const v = parseInt(btn.dataset.v);
  await API.post(`/api/day/${currentStr}/mood`, { mood: v });
  if (!dayData.log) dayData.log = {};
  dayData.log.mood = v;
  renderMood();
  toast(['','😞 Записано','😕 Записано','😐 Ок!','🙂 Хорошо!','😄 Огонь!'][v]);
});

let noteTimer;
document.getElementById('day-note').addEventListener('input', e => {
  clearTimeout(noteTimer);
  noteTimer = setTimeout(async () => {
    await API.post(`/api/day/${currentStr}/note`, { note: e.target.value });
    toast('💾 Заметка сохранена');
  }, 900);
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') ['add-overlay','edit-overlay','del-overlay'].forEach(id => {
    document.getElementById(id).style.display = 'none';
  });
});

// ── INIT ─────────────────────────────────
buildDateNav();
renderAll();
</script>
</body>
</html>
