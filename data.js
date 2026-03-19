<!DOCTYPE html>
<html lang="ru">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="theme-color" content="#080a10">
<title>🎂 Итоги · LifePlan</title>
<link rel="stylesheet" href="/css/style.css">
<style>
* { -webkit-user-select: none; user-select: none; }

body { overflow: hidden; padding-bottom: 0; background: #080a10; }

.slides {
  width: 100%; height: 100svh;
  position: relative;
  overflow: hidden;
}

.slide {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 40px 28px;
  text-align: center;
  opacity: 0;
  transform: translateX(100%);
  transition: all 0.5s cubic-bezier(.4,0,.2,1);
  pointer-events: none;
}
.slide.active {
  opacity: 1;
  transform: none;
  pointer-events: all;
}
.slide.prev {
  opacity: 0;
  transform: translateX(-100%);
}

/* Slide backgrounds */
.s0  { background: linear-gradient(160deg, #0a0f20 0%, #1a0f30 100%); }
.s1  { background: linear-gradient(160deg, #0a1520 0%, #0f2015 100%); }
.s2  { background: linear-gradient(160deg, #150a20 0%, #200f10 100%); }
.s3  { background: linear-gradient(160deg, #0f1520 0%, #0a1f15 100%); }
.s4  { background: linear-gradient(160deg, #201510 0%, #1a0f05 100%); }
.s5  { background: linear-gradient(160deg, #0a1020 0%, #050a15 100%); }
.s6  { background: linear-gradient(160deg, #150a15 0%, #0a1520 100%); }
.s7  { background: linear-gradient(160deg, #1a0f05 0%, #200a0a 100%); }
.s8  { background: radial-gradient(ellipse at 50% 30%, rgba(240,192,96,.15) 0%, #0a0c12 70%); }

/* particles bg for some slides */
.particles {
  position: absolute;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
}
.particle {
  position: absolute;
  width: 4px; height: 4px;
  border-radius: 50%;
  animation: float linear infinite;
  opacity: 0;
}
@keyframes float {
  0%   { opacity: 0; transform: translateY(100%) scale(0); }
  10%  { opacity: .7; }
  90%  { opacity: .3; }
  100% { opacity: 0; transform: translateY(-100px) scale(1.5); }
}

.wrapped-eyebrow {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: .14em;
  text-transform: uppercase;
  margin-bottom: 16px;
  opacity: .6;
}
.wrapped-h {
  font-family: 'Playfair Display', serif;
  font-size: clamp(30px, 8vw, 58px);
  font-weight: 900;
  line-height: 1.05;
  margin-bottom: 12px;
}
.wrapped-num {
  font-family: 'JetBrains Mono', monospace;
  font-size: clamp(64px, 18vw, 120px);
  font-weight: 500;
  line-height: 1;
  display: block;
  margin: 8px 0 14px;
}
.wrapped-sub {
  font-size: 16px;
  color: rgba(255,255,255,.6);
  line-height: 1.6;
  max-width: 360px;
}
.wrapped-tag {
  display: inline-block;
  background: rgba(255,255,255,.1);
  border-radius: 100px;
  padding: 6px 18px;
  font-size: 13px;
  font-weight: 600;
  margin: 6px 4px;
}

.nav-dots {
  position: fixed;
  bottom: calc(env(safe-area-inset-bottom,0px) + 20px);
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 6px;
  z-index: 200;
}
.dot {
  width: 6px; height: 6px;
  border-radius: 50%;
  background: rgba(255,255,255,.25);
  transition: all .3s;
}
.dot.active { width: 20px; border-radius: 3px; background: white; }

.tap-areas {
  position: fixed;
  inset: 0;
  display: flex;
  z-index: 100;
}
.tap-left  { flex: 1; }
.tap-right { flex: 1; }

.progress-ring {
  width: 140px; height: 140px;
  margin: 16px auto;
  position: relative;
}
.progress-ring svg { transform: rotate(-90deg); }
.ring-track { fill: none; stroke: rgba(255,255,255,.1); stroke-width: 8; }
.ring-fill  { fill: none; stroke-width: 8; stroke-linecap: round; transition: stroke-dashoffset 1s cubic-bezier(.4,0,.2,1); }
.ring-label {
  position: absolute; inset: 0;
  display: flex; flex-direction: column; align-items: center; justify-content: center;
}

.back-btn {
  position: fixed;
  top: calc(env(safe-area-inset-top, 0px) + 16px);
  left: 16px;
  z-index: 300;
  background: rgba(255,255,255,.1);
  border: none;
  color: white;
  font-size: 14px;
  font-weight: 600;
  padding: 8px 16px;
  border-radius: 100px;
  cursor: pointer;
  backdrop-filter: blur(10px);
}
</style>
</head>
<body>

<button class="back-btn" onclick="location.href='/stats.html'">← Назад</button>

<div class="slides" id="slides"></div>

<div class="nav-dots" id="nav-dots"></div>

<div class="tap-areas">
  <div class="tap-left"  onclick="prevSlide()"></div>
  <div class="tap-right" onclick="nextSlide()"></div>
</div>

<script src="/js/api.js"></script>
<script>
let current = 0;
let slides = [];

async function buildWrapped() {
  const stats = await API.get('/api/stats/overview');
  const settings = await API.get('/api/settings');
  const s   = stats;
  const set = settings.settings || {};

  const totalSteps  = s.stepsData?.total || 0;
  const avgSteps    = s.stepsData?.avg   || 0;
  const km          = Math.round(totalSteps * 0.00075);
  const gymSessions = s.catTotals?.gym     || 0;
  const engSessions = s.catTotals?.english || 0;
  const progSessions= s.catTotals?.prog    || 0;
  const cardReviews = s.cardReviews || 0;
  const cardTotal   = s.cardTotal   || 0;
  const activeDays  = s.activeDays  || 0;
  const totalDone   = s.totalDone   || 0;
  const interviews  = set.interviews || 0;
  const bestStreak  = s.bestStreak  || 0;

  const avgMoodNum = s.avgMood || 0;
  const moodEmoji  = avgMoodNum >= 4.5 ? '😄' : avgMoodNum >= 3.5 ? '🙂' : avgMoodNum >= 2.5 ? '😐' : '😕';
  const moodWord   = avgMoodNum >= 4.5 ? 'В основном отличными' : avgMoodNum >= 3.5 ? 'По большей части хорошими' : avgMoodNum >= 2.5 ? 'Нормальными, со своими волнами' : 'Насыщенными и непростыми';

  // Personality based on data
  const personality = (() => {
    if (gymSessions > 30 && engSessions > 50) return { title:'Железный полиглот', emoji:'💪🇬🇧', desc:'Зал + английский каждый день? Ты — машина прогресса.' };
    if (progSessions > 40) return { title:'Код-маньяк', emoji:'🖥⚡', desc:'Больше половины дней — за кодом. Django боится.' };
    if (cardReviews > 200) return { title:'Мастер памяти', emoji:'🧠✨', desc:'Карточки — твой лучший друг. Anki завидует.' };
    if (avgSteps > 8000) return { title:'Вечный ходок', emoji:'👣🌍', desc:'Ты мог бы дойти пешком до... ну, далеко.' };
    if (bestStreak > 14) return { title:'Человек-привычка', emoji:'🔥📅', desc:'Серия в ${bestStreak} дней. Дисциплина не обсуждается.' };
    return { title:'Строитель будущего', emoji:'🏗✨', desc:'Каждый шаг — кирпич в здание новой жизни.' };
  })();

  slides = [
    // 0 — Intro
    {
      cls: 's0',
      color: '#f0c060',
      particles: true,
      html: `
        <div class="wrapped-eyebrow">7 июня 2026 · 20 лет</div>
        <div class="wrapped-h" style="color:#f0c060">Твои<br>80 дней.</div>
        <div class="wrapped-sub">Ты начал. Ты шёл. Вот что получилось.</div>
        <div style="margin-top:24px;font-size:13px;color:rgba(255,255,255,.4)">нажми → чтобы продолжить</div>
      `,
    },
    // 1 — Days active
    {
      cls: 's1',
      color: '#5dd68a',
      html: `
        <div class="wrapped-eyebrow" style="color:#5dd68a">Активные дни</div>
        <span class="wrapped-num" style="color:#5dd68a">${activeDays}</span>
        <div class="wrapped-h">дней ты жил<br>по плану</div>
        <div class="wrapped-sub">Из 80 возможных. ${activeDays === 0 ? 'Главное — что начал.' : activeDays >= 60 ? 'Это называется дисциплина. 🏆' : activeDays >= 30 ? 'Больше месяца — это реально много.' : 'Каждый день — победа.'}
        </div>
      `,
    },
    // 2 — Tasks done
    {
      cls: 's2',
      color: '#5b9cf6',
      html: `
        <div class="wrapped-eyebrow" style="color:#5b9cf6">Задачи</div>
        <span class="wrapped-num" style="color:#5b9cf6">${totalDone}</span>
        <div class="wrapped-h">задач закрыто</div>
        <div class="wrapped-sub">Каждая — маленький победный флаг. ${totalDone > 200 ? '🚀 Монстр продуктивности.' : totalDone > 100 ? '💪 Сотня+. Серьёзно.' : totalDone > 0 ? '🌱 Начало положено.' : '🤍 Завтра начинается счёт.'}</div>
        ${bestStreak > 0 ? `<div class="wrapped-tag" style="color:#f0c060;margin-top:16px">🔥 Лучшая серия: ${bestStreak} дней</div>` : ''}
      `,
    },
    // 3 — Steps
    {
      cls: 's3',
      color: '#fb9f50',
      html: `
        <div class="wrapped-eyebrow" style="color:#fb9f50">Движение</div>
        <span class="wrapped-num" style="color:#fb9f50">${totalSteps > 999 ? Math.round(totalSteps/1000) + 'K' : totalSteps}</span>
        <div class="wrapped-h">шагов пройдено</div>
        <div class="wrapped-sub">
          Это ≈ <strong>${km} км</strong>. ${
            km > 500 ? 'Ты бы дошёл до Берлина. Пешком. Один. 🚶' :
            km > 200 ? 'Достаточно, чтобы пересечь страну вдоль.' :
            km > 50  ? 'Почти марафон — и то каждый день.' :
            totalSteps === 0 ? 'Всё ещё впереди 👣' : 'Хорошее начало!'
          }
        </div>
        ${avgSteps > 0 ? `<div class="wrapped-tag" style="margin-top:16px">в среднем ${avgSteps.toLocaleString('ru-RU')} шаг/день</div>` : ''}
      `,
    },
    // 4 — Gym
    {
      cls: 's4',
      color: '#f47a7a',
      html: `
        <div class="wrapped-eyebrow" style="color:#f47a7a">Зал</div>
        <span class="wrapped-num" style="color:#f47a7a">${gymSessions}</span>
        <div class="wrapped-h">раз ты поднял<br>железо</div>
        <div class="wrapped-sub">${
          gymSessions >= 48 ? '🏆 Цель достигнута! Каждый тренировочный день. Ты — зверь.' :
          gymSessions >= 30 ? '💪 Больше 30 тренировок. Тело уже другое.' :
          gymSessions >= 15 ? '🔥 Уверенный прогресс. Мышцы говорят спасибо.' :
          gymSessions >  0  ? '🌱 Начало положено. Каждый подход — вклад в новое тело.' :
          '💡 Зал ждёт. Первый шаг — самый важный.'
        }</div>
      `,
    },
    // 5 — English
    {
      cls: 's5',
      color: '#34d1c5',
      html: `
        <div class="wrapped-eyebrow" style="color:#34d1c5">Английский</div>
        <span class="wrapped-num" style="color:#34d1c5">${engSessions}</span>
        <div class="wrapped-h">сессий на языке</div>
        <div class="wrapped-sub">${
          cardReviews > 0 ? `+ ${cardReviews} повторений карточек` : ''
        } ${
          engSessions >= 70 ? '🇬🇧 Ты звучишь по-другому. Серьёзно.' :
          engSessions >= 40 ? '📈 Слышишь разницу? Теперь будешь.' :
          engSessions >  0  ? '🌍 Каждый урок — слово, которого раньше не было.' :
          '🎧 Первый подкаст изменит всё.'
        }</div>
      `,
    },
    // 6 — Cards
    {
      cls: 's6',
      color: '#b08eff',
      html: `
        <div class="wrapped-eyebrow" style="color:#b08eff">Карточки</div>
        <span class="wrapped-num" style="color:#b08eff">${cardReviews}</span>
        <div class="wrapped-h">повторений<br>в памяти</div>
        <div class="wrapped-sub">
          Создано карточек: <strong>${cardTotal}</strong><br>
          ${cardReviews > 500 ? '🧠 Дворец памяти построен. Это уже другой мозг.' :
           cardReviews > 100 ? '⚡ Мозг тренируется каждый день.' :
           cardReviews > 0   ? '🌱 Каждая повторённая карточка — нейрон, который стал сильнее.' :
           '🃏 Создай первую карточку — потом не остановишься.'}
        </div>
      `,
    },
    // 7 — Mood
    {
      cls: 's7',
      color: '#f0c060',
      html: `
        <div class="wrapped-eyebrow" style="color:#f0c060">Настроение</div>
        <div style="font-size:80px;line-height:1;margin:16px 0">${moodEmoji}</div>
        <div class="wrapped-h">Твои дни<br>были...</div>
        <div class="wrapped-sub">${moodWord}.</div>
        ${avgMoodNum > 0 ? `<div class="wrapped-tag" style="color:#f0c060;margin-top:16px">средняя оценка: ${avgMoodNum.toFixed(1)} / 5</div>` : ''}
        <div class="wrapped-sub" style="margin-top:14px;font-size:14px">
          ${avgMoodNum >= 4 ? 'Счастливый путь к 20-летию. 🎊' :
            avgMoodNum >= 3 ? 'Ровный путь — тоже путь. Прямо вперёд.' :
            avgMoodNum >  0 ? 'Тяжёлые дни делают нас настоящими.' :
            'Скоро эта страница будет полна эмоций.'}
        </div>
      `,
    },
    // 8 — Personality
    {
      cls: 's0',
      color: '#f0c060',
      html: `
        <div class="wrapped-eyebrow" style="color:#f0c060">Ты — это</div>
        <div style="font-size:60px;margin:12px 0">${personality.emoji}</div>
        <div class="wrapped-h" style="color:#f0c060">${personality.title}</div>
        <div class="wrapped-sub">${personality.desc}</div>
      `,
    },
    // 9 — Interviews
    {
      cls: 's1',
      color: '#5b9cf6',
      html: `
        <div class="wrapped-eyebrow" style="color:#5b9cf6">IT-карьера</div>
        <span class="wrapped-num" style="color:#5b9cf6">${interviews}</span>
        <div class="wrapped-h">собеседований</div>
        <div class="wrapped-sub">${
          interviews >= 5 ? '🎯 Цель выполнена! Ты стучался в двери — и кто-то открыл.' :
          interviews >= 3 ? '💼 Каждое интервью — это опыт, который нельзя купить.' :
          interviews >= 1 ? '🚀 Первый шаг сделан. Следующий — ближе, чем кажется.' :
          '💡 Первое собеседование изменит всё. Просто отправь CV.'
        }</div>
      `,
    },
    // 10 — Final
    {
      cls: 's8',
      color: '#f0c060',
      particles: true,
      html: `
        <div style="font-size:60px;margin-bottom:16px">🎂</div>
        <div class="wrapped-h" style="color:#f0c060;font-size:clamp(34px,9vw,64px)">С 20-летием!</div>
        <div class="wrapped-sub" style="font-size:17px;color:rgba(255,255,255,.8);margin-top:8px">
          Эти 80 дней — твои.<br>Что бы ни случилось —<br>ты <em>начал</em>.
        </div>
        <div style="margin-top:32px;display:flex;flex-wrap:wrap;justify-content:center;gap:8px">
          <div class="wrapped-tag">${gymSessions} тренировок</div>
          <div class="wrapped-tag">${engSessions} сессий EN</div>
          <div class="wrapped-tag">${km} км</div>
          <div class="wrapped-tag">${activeDays} активных дней</div>
          <div class="wrapped-tag">${cardReviews} карточек</div>
        </div>
        <button class="btn btn-ghost" style="margin-top:28px;color:white;border-color:rgba(255,255,255,.2)" onclick="location.href='/'">На главную 🏠</button>
      `,
    },
  ];

  renderSlides();
}

function renderSlides() {
  const container = document.getElementById('slides');
  const dotsEl    = document.getElementById('nav-dots');
  container.innerHTML = slides.map((s, i) => `
    <div class="slide ${s.cls} ${i === 0 ? 'active' : ''}" id="slide-${i}">
      ${s.particles ? makeParticles(s.color) : ''}
      ${s.html}
    </div>
  `).join('');

  dotsEl.innerHTML = slides.map((_, i) =>
    `<div class="dot ${i === 0 ? 'active' : ''}" id="dot-${i}"></div>`
  ).join('');
}

function makeParticles(color) {
  const ps = Array.from({length:20}, (_, i) => {
    const x    = Math.random() * 100;
    const dur  = 4 + Math.random() * 6;
    const del  = Math.random() * 4;
    const size = 2 + Math.random() * 4;
    return `<div class="particle" style="left:${x}%;width:${size}px;height:${size}px;background:${color};animation-duration:${dur}s;animation-delay:${del}s"></div>`;
  }).join('');
  return `<div class="particles">${ps}</div>`;
}

function goTo(idx) {
  if (idx < 0 || idx >= slides.length) return;
  const prevEl = document.getElementById('slide-' + current);
  const nextEl = document.getElementById('slide-' + idx);
  if (prevEl) { prevEl.classList.remove('active'); prevEl.classList.add('prev'); }
  setTimeout(() => { if (prevEl) prevEl.classList.remove('prev'); }, 550);
  if (nextEl)  nextEl.classList.add('active');
  document.querySelectorAll('.dot').forEach((d, i) => d.classList.toggle('active', i === idx));
  current = idx;
}

function nextSlide() { goTo(current + 1); }
function prevSlide() { goTo(current - 1); }

// Swipe support
let touchStartX = 0;
document.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
document.addEventListener('touchend', e => {
  const dx = e.changedTouches[0].clientX - touchStartX;
  if (Math.abs(dx) > 50) dx < 0 ? nextSlide() : prevSlide();
}, { passive: true });

// Keyboard
document.addEventListener('keydown', e => {
  if (e.key === 'ArrowRight') nextSlide();
  if (e.key === 'ArrowLeft')  prevSlide();
});

buildWrapped();
</script>
</body>
</html>
