/* =============================================
   WebCraft — app.js
   All JavaScript for the WebCraft Learning Hub
   ============================================= */

/* ---------- Custom Cursor ---------- */
const cursor     = document.getElementById('cursor');
const cursorRing = document.getElementById('cursorRing');

document.addEventListener('mousemove', (e) => {
  cursor.style.transform     = `translate(${e.clientX - 4}px, ${e.clientY - 4}px)`;
  cursorRing.style.transform = `translate(${e.clientX - 16}px, ${e.clientY - 16}px)`;
});

/* ---------- Reveal on Scroll ---------- */
const revealEls = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.1 });
revealEls.forEach(el => revealObserver.observe(el));

/* ---------- Concept Tabs ---------- */
document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.concept-panel').forEach(p => p.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById('panel-' + btn.dataset.tab).classList.add('active');
  });
});

/* ---------- Code Editor Tabs ---------- */
document.querySelectorAll('.editor-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.editor-tab').forEach(t => t.classList.remove('active-tab'));
    document.querySelectorAll('.code-pane').forEach(p => p.classList.remove('visible'));
    tab.classList.add('active-tab');
    document.getElementById('code-' + tab.dataset.code).classList.add('visible');
  });
});

/* ---------- Live Preview Counter ---------- */
let lpCount = 0;
const lpCounter = document.getElementById('lp-counter');
const lpBtn     = document.getElementById('lp-btn');

if (lpBtn) {
  lpBtn.addEventListener('click', () => {
    lpCount++;
    lpCounter.textContent = lpCount;
  });
}

/* ---------- RGB Color Mixer ---------- */
const rSlider      = document.getElementById('r-slider');
const gSlider      = document.getElementById('g-slider');
const bSlider      = document.getElementById('b-slider');
const colorPreview = document.getElementById('color-preview');
const colorHex     = document.getElementById('color-hex');
const rvEl         = document.getElementById('rv');
const gvEl         = document.getElementById('gv');
const bvEl         = document.getElementById('bv');

function toHex(n) {
  return Number(n).toString(16).padStart(2, '0').toUpperCase();
}

function mixColor() {
  const r = rSlider.value;
  const g = gSlider.value;
  const b = bSlider.value;
  rvEl.textContent = r;
  gvEl.textContent = g;
  bvEl.textContent = b;
  colorPreview.style.background = `rgb(${r},${g},${b})`;
  colorHex.textContent = `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

// Set initial state
mixColor();

if (rSlider) rSlider.addEventListener('input', mixColor);
if (gSlider) gSlider.addEventListener('input', mixColor);
if (bSlider) bSlider.addEventListener('input', mixColor);

/* ---------- Flexbox Builder ---------- */
const flexDemo = document.getElementById('flex-demo');
const jcVal    = document.getElementById('jc-val');

document.querySelectorAll('.flex-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.flex-btn').forEach(b => b.classList.remove('on'));
    btn.classList.add('on');
    const jc = btn.dataset.jc;
    flexDemo.style.justifyContent = jc;
    jcVal.textContent = jc;
  });
});

/* ---------- DOM Event Listener ---------- */
const eventBox = document.getElementById('event-box');
const eventLog = document.getElementById('event-log');

function logEvent(type) {
  const colors = {
    click:        '#7c5cfc',
    mouseover:    '#3ecfcf',
    mouseout:     '#666680',
    dblclick:     '#f857a6',
    contextmenu:  '#f5d020'
  };
  const color = colors[type] || '#e8e8f0';
  eventLog.innerHTML = `<span style="color:${color}">event</span>('${type}') fired ✓`;
}

if (eventBox) {
  eventBox.addEventListener('click',       () => logEvent('click'));
  eventBox.addEventListener('mouseover',   () => logEvent('mouseover'));
  eventBox.addEventListener('mouseout',    () => logEvent('mouseout'));
  eventBox.addEventListener('dblclick',    () => logEvent('dblclick'));
  eventBox.addEventListener('contextmenu', (e) => { e.preventDefault(); logEvent('contextmenu'); });
}

/* ---------- Quiz ---------- */
const quizData = [
  {
    category: 'HTML',
    question: 'Which HTML element is used for the largest heading?',
    options: ['<h6>', '<heading>', '<h1>', '<head>'],
    answer: 2,
    explanation: '<h1> defines the most important heading. Headings go from <h1> (largest) to <h6> (smallest).'
  },
  {
    category: 'HTML',
    question: 'What does the "alt" attribute in an <img> tag provide?',
    options: ['Image alignment', 'Alternative text for accessibility', 'Image animation', 'Alt color for backgrounds'],
    answer: 1,
    explanation: 'The alt attribute provides descriptive text shown if the image fails to load, and is read by screen readers.'
  },
  {
    category: 'CSS',
    question: 'Which CSS property controls the space between an element\'s border and its content?',
    options: ['margin', 'spacing', 'padding', 'gap'],
    answer: 2,
    explanation: 'Padding is the space inside the element between its content and its border.'
  },
  {
    category: 'CSS',
    question: 'Which value of "display" turns an element into a flex container?',
    options: ['display: block', 'display: inline', 'display: grid', 'display: flex'],
    answer: 3,
    explanation: 'Setting display: flex enables the Flexbox layout model on the container.'
  },
  {
    category: 'JavaScript',
    question: 'Which method adds an event handler to a DOM element?',
    options: ['element.on()', 'element.addEvent()', 'element.addEventListener()', 'element.attachHandler()'],
    answer: 2,
    explanation: 'addEventListener() is the standard way to attach events in modern JavaScript.'
  }
];

let currentQ   = 0;
let score      = 0;
let answered   = false;

const qText     = document.getElementById('q-text');
const qOptions  = document.getElementById('q-options');
const qFeedback = document.getElementById('q-feedback');
const qLabel    = document.getElementById('q-label');
const qCategory = document.getElementById('q-category');
const qScore    = document.getElementById('q-score');
const quizBar   = document.getElementById('quiz-bar');
const btnNext   = document.getElementById('btn-next');

function loadQuestion() {
  if (currentQ >= quizData.length) return showResult();
  const q = quizData[currentQ];
  answered = false;
  qLabel.textContent    = `Question ${currentQ + 1} of ${quizData.length}`;
  qCategory.textContent = q.category;
  qText.textContent     = q.question;
  qFeedback.textContent = '';
  btnNext.disabled      = true;
  quizBar.style.width   = `${((currentQ + 1) / quizData.length) * 100}%`;

  qOptions.innerHTML = '';
  q.options.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.className     = 'quiz-option';
    btn.textContent   = opt;
    btn.addEventListener('click', () => selectAnswer(i));
    qOptions.appendChild(btn);
  });
}

function selectAnswer(index) {
  if (answered) return;
  answered = true;
  const q    = quizData[currentQ];
  const opts = document.querySelectorAll('.quiz-option');

  opts.forEach(o => (o.disabled = true));
  opts[q.answer].classList.add('correct');

  if (index === q.answer) {
    score++;
  } else {
    opts[index].classList.add('wrong');
  }

  qFeedback.textContent  = q.explanation;
  qScore.textContent     = `Score: ${score} / ${currentQ + 1}`;
  btnNext.disabled       = false;
}

function showResult() {
  qText.textContent     = `🎉 Quiz complete! You scored ${score} out of ${quizData.length}.`;
  qOptions.innerHTML    = '';
  qFeedback.textContent = score === quizData.length
    ? 'Perfect score! You\'re a front-end pro.'
    : 'Keep practicing — review the concepts above and try again!';
  qLabel.textContent    = 'Finished';
  qCategory.textContent = '';
  quizBar.style.width   = '100%';
  btnNext.style.display = 'none';
}

if (btnNext) {
  btnNext.addEventListener('click', () => {
    currentQ++;
    loadQuestion();
  });
}

// Initialise quiz
loadQuestion();
