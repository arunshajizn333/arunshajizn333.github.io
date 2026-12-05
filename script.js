// Scroll reading progress bar
const scrollProgress = document.getElementById('scrollProgress');
window.addEventListener('scroll', () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  scrollProgress.style.width = `${pct}%`;
}, { passive: true });

// Theme toggle (Light Architectural Paper <-> Obsidian Ink)
const themeToggle = document.getElementById('themeToggle');
const themeLabel = themeToggle.querySelector('.theme-label');
const streakImage = document.getElementById('streakImage');

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('arun-portfolio-theme', theme);
  themeLabel.textContent = theme === 'dark' ? 'Paper' : 'Ink';

  if (streakImage) {
    const bg = theme === 'dark' ? '1C1C1A' : 'F7F5F0';
    const text = theme === 'dark' ? 'F3F1EC' : '111110';
    const muted = theme === 'dark' ? '9C988E' : '6B6860';
    streakImage.src = `https://github-readme-streak-stats.herokuapp.com/?user=arunshajizn333&theme=default&hide_border=true&background=${bg}&ring=D94E28&fire=D94E28&currStreakLabel=${text}&sideLabels=${muted}&dates=${muted}&currStreakNum=${text}&sideNums=${text}`;
  }
}

const savedTheme = localStorage.getItem('arun-portfolio-theme') || 'light';
applyTheme(savedTheme);

themeToggle.addEventListener('click', () => {
  const current = document.documentElement.getAttribute('data-theme');
  applyTheme(current === 'dark' ? 'light' : 'dark');
});

// Timeline Filter & Serpentine S-Curve Roadway
const filterButtons = document.querySelectorAll('.filter-btn');
const timelineList = document.getElementById('timelineList');
const allTimelineItems = Array.from(document.querySelectorAll('.timeline-item'));

function renderSerpentineRoad(filter) {
  if (!timelineList) return;
  // Chronological order starting from Plus Two (01) -> Present (13)
  const visible = allTimelineItems
    .slice()
    .reverse()
    .filter((item) => {
      const cat = item.getAttribute('data-category');
      return filter === 'all' || cat === filter;
    });

  timelineList.innerHTML = '';
  const chunkSize = 3;
  const totalRows = Math.ceil(visible.length / chunkSize);

  for (let r = 0; r < totalRows; r += 1) {
    const row = document.createElement('div');
    const isRtl = r % 2 === 1;
    const slice = visible.slice(r * chunkSize, (r + 1) * chunkSize);
    row.className = `road-row ${isRtl ? 'row-rtl' : 'row-ltr'}${r === 0 ? ' first-row' : ''}${r === totalRows - 1 ? ' last-row' : ''}`;
    row.setAttribute('data-count', String(slice.length));

    slice.forEach((item, idx) => {
      const stopNum = String(r * chunkSize + idx + 1).padStart(2, '0');
      item.setAttribute('data-stop', stopNum);
      row.appendChild(item);
    });

    if (r < totalRows - 1) {
      const turn = document.createElement('div');
      turn.className = `road-turn ${isRtl ? 'turn-left' : 'turn-right'}`;
      turn.setAttribute('aria-hidden', 'true');
      row.appendChild(turn);
    }

    timelineList.appendChild(row);
  }
}

renderSerpentineRoad('all');

filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    filterButtons.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    renderSerpentineRoad(btn.getAttribute('data-filter'));
  });
});

// Architecture Notes Modal
const architectureData = {
  flickora: {
    tag: 'FLICKORA · ARCHITECTURE NOTES',
    title: 'Flickora — AI Movie Discovery',
    problem: 'Users browsing large catalogs get stuck choosing what to watch, and client-only AI integrations risk exposing API keys.',
    architecture: 'React + Redux Toolkit client synced with Firebase Auth and Firestore for persistent watchlists, paired with TMDB API pagination and genre filtering.',
    security: 'The React client sends the signed-in user’s Firebase Auth ID token to a backend endpoint, which verifies the token before calling the AI provider.'
  },
  sacred: {
    tag: 'SACRED MISSION · ARCHITECTURE NOTES',
    title: 'Sacred Mission — Hospital Management',
    problem: 'Clinics need strict separation between patient booking, doctor scheduling, and administrative control.',
    architecture: 'MEAN stack (Angular, Express, Node.js, MongoDB) with role-based JWT authentication and Angular route guards protecting each portal.',
    security: 'Role claims in JWT payloads gate backend endpoints so patients, doctors, and admins only access their own permitted resources.'
  },
  veloce: {
    tag: 'VELOCECODE · ARCHITECTURE NOTES',
    title: 'VeloceCode — Developer Roadmap Tracker',
    problem: 'Self-taught developers lose momentum without clear milestone visibility across multi-month tracks.',
    architecture: 'Built with React 19 + Vite, structuring 8 engineering roadmaps with Firebase persistence and Vercel deployment.',
    security: 'User progress and daily streak records sync to Firebase so learners can track consistency across sessions.'
  },
  foodie: {
    tag: 'FOODIE & EXPENSE TRACKER · ARCHITECTURE NOTES',
    title: 'Foodie & Personal Expense Tracker',
    problem: 'Demonstrating both React testing/custom-hook discipline and Angular data visualization.',
    architecture: 'Foodie uses Redux Toolkit cart slices, custom hooks (useRestaurantMenu, useOnlineStatus), shimmer skeletons, and Jest tests. Expense Tracker uses Angular, ng2-charts, CSV parsing, and date-range filters.',
    security: 'Client-side input validation and modular component separation keep UI state predictable and testable.'
  }
};

const modal = document.getElementById('archModal');
const modalTag = document.getElementById('modalTag');
const modalTitle = document.getElementById('modalTitle');
const modalBody = document.getElementById('modalBody');
const modalClose = document.getElementById('modalClose');

document.querySelectorAll('.btn-arch').forEach((btn) => {
  btn.addEventListener('click', () => {
    const key = btn.getAttribute('data-project');
    const data = architectureData[key];
    if (!data) return;

    modalTag.textContent = data.tag;
    modalTitle.textContent = data.title;
    modalBody.innerHTML = `
      <h4>Problem</h4>
      <p>${data.problem}</p>
      <h4>Architecture &amp; Stack</h4>
      <p>${data.architecture}</p>
      <h4>Key Engineering Decision</h4>
      <p>${data.security}</p>
    `;
    modal.hidden = false;
  });
});

modalClose.addEventListener('click', () => {
  modal.hidden = true;
});

modal.addEventListener('click', (e) => {
  if (e.target === modal) modal.hidden = true;
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !modal.hidden) modal.hidden = true;
});

// Live GitHub public profile metadata (graceful fallback if rate-limited)
fetch('https://api.github.com/users/arunshajizn333')
  .then((res) => (res.ok ? res.json() : null))
  .then((data) => {
    const el = document.getElementById('githubLiveMeta');
    if (data && el && typeof data.public_repos === 'number') {
      el.textContent = `${data.public_repos} public repos · @arunshajizn333`;
    }
  })
  .catch(() => {});

// Interactive macOS VS Code Workspace
const ideFiles = {
  config: [
    '<span class="tok-kw">export const</span> arunProfile = {',
    '  name: <span class="tok-str">"Arun Shaji"</span>,',
    '  base: <span class="tok-str">"Thrissur, Kerala, India"</span>,',
    '  targetRole: <span class="tok-str">"Junior Full-Stack / React / Backend Developer"</span>,',
    '  readyNow: [<span class="tok-str">"React"</span>, <span class="tok-str">"Angular"</span>, <span class="tok-str">"TypeScript"</span>, <span class="tok-str">"HTML/CSS"</span>],',
    '  learningDaily: [<span class="tok-str">"Node.js"</span>, <span class="tok-str">"System Design"</span>, <span class="tok-str">"DSA"</span>],',
    '  next18Months: <span class="tok-str">"DevOps + AI/LLM & RAG Pipelines"</span>,',
    '  northStar3To4Years: <span class="tok-str">"Y Combinator-backed Engineering Team"</span>,',
    '};'
  ],
  auth: [
    '<span class="tok-com">// Flickora: verify Firebase Auth ID token before AI provider call</span>',
    '<span class="tok-kw">export async function</span> <span class="tok-type">verifyAndRecommend</span>(req, res) {',
    '  <span class="tok-kw">const</span> token = req.headers.authorization?.split(<span class="tok-str">"Bearer "</span>)[1];',
    '  <span class="tok-kw">if</span> (!token) <span class="tok-kw">return</span> res.status(401).json({ error: <span class="tok-str">"Unauthorized"</span> });',
    '',
    '  <span class="tok-kw">const</span> decodedUser = <span class="tok-kw">await</span> adminAuth.verifyIdToken(token);',
    '  <span class="tok-kw">const</span> suggestion = <span class="tok-kw">await</span> queryMovieAI(req.body.prompt, decodedUser.uid);',
    '  <span class="tok-kw">return</span> res.status(200).json({ suggestion });',
    '}'
  ],
  mindset: [
    '<span class="tok-kw"># Why Hire Arun?</span>',
    '',
    '1. <span class="tok-str">24-villa site supervisor (2021-2023)</span> -> learned execution from zero.',
    '2. <span class="tok-str">Self-funded pivot (2023-2026)</span> -> sales by day, code by night.',
    '3. <span class="tok-str">Bengaluru Manyata Tech Park (2026)</span> -> talked to devs, built the vision.',
    '4. <span class="tok-str">9-to-6 is work. 6-to-midnight is craft.</span>'
  ]
};

const ideGutter = document.getElementById('ideGutter');
const ideCode = document.querySelector('#ideCode code');

function loadIdeFile(key) {
  const lines = ideFiles[key];
  if (!lines || !ideGutter || !ideCode) return;

  ideGutter.innerHTML = lines.map((_, i) => `<div>${i + 1}</div>`).join('');
  ideCode.innerHTML = lines.join('\n');

  document.querySelectorAll('.ide-file, .ide-tab').forEach((el) => {
    el.classList.toggle('active', el.getAttribute('data-file') === key);
  });
}

document.querySelectorAll('.ide-file, .ide-tab').forEach((el) => {
  el.addEventListener('click', () => loadIdeFile(el.getAttribute('data-file')));
});

loadIdeFile('config');

// Interactive Mini Terminal
const termOutput = document.getElementById('termOutput');
const termForm = document.getElementById('termForm');
const termInput = document.getElementById('termInput');

const termResponses = {
  whoami: 'Arun Shaji — Full-Stack Developer (MERN/MEAN). Ex-Site Supervisor (24 villas). Ready for Junior Dev / Intern roles.',
  stack: 'Frontend: React, Angular, TS, Tailwind | Backend: Node.js, Express, MongoDB, PostgreSQL, Firebase.',
  goal: 'Now: React/Node/DSA -> 1.5 yrs: DevOps + AI/RAG -> 3-4 yrs: Y Combinator startup engineer.',
  help: 'Available commands: whoami, stack, goal, clear'
};

function runTermCommand(rawCmd) {
  const cmd = rawCmd.trim().toLowerCase();
  if (!cmd || !termOutput) return;

  if (cmd === 'clear') {
    termOutput.innerHTML = '';
    return;
  }

  const reply = termResponses[cmd] || `zsh: command not found: ${cmd}. Try: whoami, stack, goal, clear`;
  termOutput.innerHTML += `<div><span class="term-prompt">arun@macbook ~/portfolio %</span> ${cmd}</div><div>${reply}</div>`;
  termOutput.scrollTop = termOutput.scrollHeight;
}

if (termForm && termInput) {
  termForm.addEventListener('submit', (e) => {
    e.preventDefault();
    runTermCommand(termInput.value);
    termInput.value = '';
  });
}

document.querySelectorAll('.term-chip').forEach((chip) => {
  chip.addEventListener('click', () => runTermCommand(chip.getAttribute('data-cmd')));
});

// Section 02: macOS VS Code Project Explorer
const projectsData = {
  flickora: {
    badge: '01 / FEATURED · FULL-STACK',
    title: 'Flickora',
    subtitle: 'AI-assisted movie discovery & persistent watchlist platform',
    tags: ['React.js', 'Redux Toolkit', 'Firebase Auth', 'Firestore', 'TMDB API', 'Node.js'],
    links: [
      { label: 'Live App ↗', url: 'https://flickoraai.web.app/Home', primary: true },
      { label: 'Source Code ↗', url: 'https://github.com/arunshajizn333/FLICKORA', primary: false }
    ],
    summary: 'Built to solve decision fatigue when choosing what to watch. Users search the TMDB catalog, filter by genre, watch trailers, and save films to a personal watchlist.',
    bullets: [
      '<strong>State &amp; Persistence:</strong> Redux Toolkit keeps the UI watchlist in sync with Firebase Auth and Firestore across devices and sessions.',
      '<strong>Token-Verified AI Endpoint:</strong> The React client sends the signed-in user’s auth token to a backend endpoint that verifies identity before querying the AI provider.'
    ],
    problem: 'Users browsing large catalogs get stuck choosing what to watch, and client-only AI integrations risk exposing API keys.',
    decision: 'Verified Firebase Auth ID tokens on the backend before calling the AI provider, keeping credentials off the client.'
  },
  sacred: {
    badge: '02 / MULTI-ROLE SYSTEM',
    title: 'Sacred Mission',
    subtitle: 'Hospital appointment & schedule management platform',
    tags: ['Angular', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'JWT'],
    links: [
      { label: 'Source Code ↗', url: 'https://github.com/arunshajizn333/Hospital-Management-WebApp', primary: true },
      { label: 'Demo Video ↗', url: 'https://drive.google.com/file/d/1pOEhZtU8nbxnGMYong0gHB3XkM5q4eh6/view', primary: false }
    ],
    summary: 'Full-stack MEAN application separating Patient, Doctor, and Admin workflows behind role-based JWT authentication and Angular route guards.',
    bullets: [
      '<strong>Role Isolation:</strong> Patients book appointments and view records; doctors manage availability calendars; admins oversee schedules and staff.',
      '<strong>REST &amp; Schema Design:</strong> Structured MongoDB/Mongoose collections connected to Express APIs with server-side validation.'
    ],
    problem: 'Clinics need strict separation between patient booking, doctor scheduling, and administrative control.',
    decision: 'Enforced JWT role claims on Express routes alongside Angular route guards so each portal only accesses permitted data.'
  },
  veloce: {
    badge: '03 / DEVELOPER TOOLING',
    title: 'VeloceCode',
    subtitle: 'Developer roadmap, streak & milestone tracker',
    tags: ['React 19', 'Vite', 'Firebase', 'Vercel'],
    links: [
      { label: 'Live Dashboard ↗', url: 'https://velocecode.vercel.app/dashboard', primary: true },
      { label: 'Source Code ↗', url: 'https://github.com/whiletwogroups/VeloceCode', primary: false }
    ],
    summary: 'An interactive developer curriculum and consistency tracker covering 8 engineering tracks (Full-Stack, AI, DevOps, Android) with daily streak tracking and milestone progress.',
    bullets: [
      '<strong>Real-Time Sync:</strong> Persists user milestones and task completion state in Firebase, deployed via Vercel.'
    ],
    problem: 'Self-taught developers lose momentum without clear milestone visibility across multi-month tracks.',
    decision: 'Structured 8 engineering roadmaps in React 19 + Vite with Firebase state persistence for cross-session progress.'
  },
  foodie: {
    badge: '04 / FRONTEND & DATA VIZ',
    title: 'Foodie & Expense Tracker',
    subtitle: 'Tested React ordering SPA & Angular financial analytics',
    tags: ['React', 'Jest', 'Angular', 'ng2-charts', 'Tailwind CSS'],
    links: [
      { label: 'Foodie Code ↗', url: 'https://github.com/arunshajizn333/FOODIE', primary: true },
      { label: 'Expense Code ↗', url: 'https://github.com/arunshajizn333/Personal-Expense-Tracker-Application', primary: false }
    ],
    summary: 'Two focused builds demonstrating both React testing/custom-hook discipline and Angular financial data visualization.',
    bullets: [
      '<strong>Foodie:</strong> Modular React ordering app with custom hooks (<code>useOnlineStatus</code>, <code>useRestaurantMenu</code>), shimmer skeletons, Redux cart slices, and Jest unit tests.',
      '<strong>Personal Expense Tracker:</strong> Angular + Express tool with CSV transaction import, date-range filters, and interactive spending charts.'
    ],
    problem: 'Keeping UI state predictable under network changes and messy financial CSV imports.',
    decision: 'Isolated network/data logic into custom hooks and Redux slices (Foodie) and typed Angular services with validation (Expense Tracker).'
  }
};

const projStage = document.getElementById('projStage');

function loadProject(key) {
  const p = projectsData[key];
  if (!p || !projStage) return;

  projStage.innerHTML = `
    <div class="proj-stage-head">
      <div>
        <span class="proj-stage-badge">${p.badge}</span>
        <h3 class="proj-stage-title">${p.title}</h3>
        <p class="proj-stage-sub">${p.subtitle}</p>
      </div>
      <div class="proj-stage-links">
        ${p.links.map((l) => `<a href="${l.url}" target="_blank" rel="noopener" class="proj-btn ${l.primary ? 'primary' : ''}">${l.label}</a>`).join('')}
      </div>
    </div>
    <div class="proj-stage-tags">
      ${p.tags.map((t) => `<span>${t}</span>`).join('')}
    </div>
    <div class="proj-stage-grid">
      <div class="proj-stage-summary">
        <p>${p.summary}</p>
        <ul>${p.bullets.map((b) => `<li>${b}</li>`).join('')}</ul>
      </div>
      <div class="proj-stage-arch">
        <h4>Problem</h4>
        <p>${p.problem}</p>
        <h4>Key Engineering Decision</h4>
        <p>${p.decision}</p>
      </div>
    </div>
  `;

  document.querySelectorAll('.proj-file, .proj-tab').forEach((el) => {
    el.classList.toggle('active', el.getAttribute('data-proj') === key);
  });
}

document.querySelectorAll('.proj-file, .proj-tab').forEach((el) => {
  el.addEventListener('click', () => loadProject(el.getAttribute('data-proj')));
});

loadProject('flickora');
