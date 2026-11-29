const PROJECTS = [
  {
    id: 'chronoledger',
    category: 'backend',
    label: 'Audit Cryptography',
    title: 'ChronoLedger Vault',
    summary: 'Tamper-evident cryptographic document notary with RFC 6962 Merkle proofs and Ed25519 signing.',
    highlights: [
      'Pure Node.js 22 HTTP API with zero external runtime dependencies',
      'Inclusion and consistency proof verification across audit logs',
      'Auto-generated asymmetric Ed25519 notary keys on boot'
    ],
    stack: ['Node.js 22', 'Ed25519', 'Merkle Tree'],
    repo: 'https://github.com/pushpikaodisha/chronoledger-vault'
  },
  {
    id: 'apexguild',
    category: 'fullstack',
    label: 'Enterprise Workflow',
    title: 'ApexGuild Workflow',
    summary: 'Multi-tier corporate approval platform with deterministic finite state transitions and granular RBAC.',
    highlights: [
      'PHP 8.3 OOP MVC service architecture with SQLite PDO storage',
      'Enforced approval chains across Employee, Manager, CFO, and Admin tiers',
      'Role-scoped audit trails and SLA dashboard views'
    ],
    stack: ['PHP 8.3', 'SQLite PDO', 'RBAC'],
    repo: 'https://github.com/pushpikaodisha/apexguild-workflow'
  },
  {
    id: 'campuslms',
    category: 'fullstack',
    label: 'Education Platform',
    title: 'Campus LMS',
    summary: 'Full-stack course management portal supporting student enrollment, grading workflows, and instructor analytics.',
    highlights: [
      'Normalized MySQL schema with prepared PDO statements',
      'Role-based dashboards for students, instructors, and administrators',
      'Responsive dashboard components across mobile and desktop screens'
    ],
    stack: ['PHP 8+', 'MySQL', 'Responsive UI'],
    repo: 'https://github.com/pushpikaodisha/campus-lms'
  },
  {
    id: 'tsnotes',
    category: 'frontend',
    label: 'Strict TypeScript',
    title: 'TypeScript Notes',
    summary: 'Modular strict TypeScript ES2022 note workspace with category filtering, pinning, and JSON/Markdown exports.',
    highlights: [
      'Compile-time strict typing across NoteManager and state stores',
      'Automated smoke verification and localStorage sync',
      'Keyboard-first creation and tag search shortcuts'
    ],
    stack: ['TypeScript 5', 'ES2022', 'LocalStorage'],
    repo: 'https://github.com/pushpikaodisha/typescript-notes'
  },
  {
    id: 'omnimesh',
    category: 'backend',
    label: 'Telemetry Streaming',
    title: 'OmniMesh Telemetry',
    summary: 'Real-time IoT device monitoring dashboard pushing sensor events over Server-Sent Events (SSE).',
    highlights: [
      'Live SSE push pipeline without external message brokers',
      'Automated rule engine triggering excursions on threshold breaches',
      'Clean PHP MVC router and SQLite persistence'
    ],
    stack: ['PHP 8.3', 'SSE', 'SQLite'],
    repo: 'https://github.com/pushpikaodisha/omnimesh-telemetry'
  },
  {
    id: 'binaural',
    category: 'frontend',
    label: 'Generative Audio',
    title: 'Binaural Flow Studio',
    summary: 'Spatial Web Audio API synthesizer coupled with real-time 2D Chladni cymatics canvas geometry.',
    highlights: [
      'Real-time polyphonic binaural beat synthesis in the browser',
      'Interactive particle simulation responding to harmonic frequency',
      'Zero external libraries or audio asset downloads'
    ],
    stack: ['Web Audio API', 'HTML5 Canvas', 'ES6+'],
    repo: 'https://github.com/pushpikaodisha/binaural-flow-studio'
  }
];

const grid = document.getElementById('projectGrid');
const chips = document.querySelectorAll('.filter-chip');
const modal = document.getElementById('projectModal');
const modalClose = document.getElementById('modalClose');
const themeBtn = document.getElementById('themeBtn');
const navToggle = document.getElementById('navToggle');
const siteNav = document.getElementById('siteNav');

// Theme state
if (localStorage.getItem('myPortfolioTheme') === 'light') {
  document.body.classList.add('light-theme');
}
function syncTheme() {
  if (!themeBtn) return;
  const isLight = document.body.classList.contains('light-theme');
  themeBtn.textContent = isLight ? 'Dark Mode' : 'Light Mode';
}
syncTheme();

themeBtn?.addEventListener('click', () => {
  document.body.classList.toggle('light-theme');
  localStorage.setItem('myPortfolioTheme', document.body.classList.contains('light-theme') ? 'light' : 'dark');
  syncTheme();
});

navToggle?.addEventListener('click', () => {
  const open = siteNav?.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(Boolean(open)));
});

function renderProjects(filter = 'all') {
  if (!grid) return;
  const visible = filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);
  grid.innerHTML = visible.map((p) => `
    <article class="project-card">
      <div class="project-thumb">
        <span>${p.label}</span>
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
          <path d="M7 17L17 7M7 7h10v10"/>
        </svg>
      </div>
      <h3>${p.title}</h3>
      <p>${p.summary}</p>
      <div class="tags">${p.stack.map((t) => `<span>${t}</span>`).join('')}</div>
      <button class="btn secondary inspect-btn" data-id="${p.id}" type="button">Inspect Architecture</button>
    </article>
  `).join('');

  grid.querySelectorAll('.inspect-btn').forEach((btn) => {
    btn.addEventListener('click', () => openProjectModal(btn.dataset.id));
  });
}

function openProjectModal(id) {
  const item = PROJECTS.find((p) => p.id === id);
  if (!item || !modal) return;
  document.getElementById('modalCategory').textContent = item.label;
  document.getElementById('modalTitle').textContent = item.title;
  document.getElementById('modalSummary').textContent = item.summary;
  document.getElementById('modalHighlights').innerHTML = `<ul>${item.highlights.map((h) => `<li>${h}</li>`).join('')}</ul>`;
  document.getElementById('modalTags').innerHTML = item.stack.map((t) => `<span>${t}</span>`).join('');
  document.getElementById('modalRepoLink').href = item.repo;
  modal.hidden = false;
}

function closeModal() {
  if (modal) modal.hidden = true;
}

modalClose?.addEventListener('click', closeModal);
modal?.querySelector('.modal-backdrop')?.addEventListener('click', closeModal);
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});

chips.forEach((chip) => {
  chip.addEventListener('click', () => {
    chips.forEach((c) => c.classList.remove('active'));
    chip.classList.add('active');
    renderProjects(chip.dataset.filter);
  });
});

// Contact form validation
const contactForm = document.getElementById('contactForm');
const formFeedback = document.getElementById('formFeedback');
contactForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('senderName').value.trim();
  const email = document.getElementById('senderEmail').value.trim();
  const msg = document.getElementById('senderMessage').value.trim();
  if (!name || !email || !msg) {
    formFeedback.textContent = 'Please complete all fields.';
    formFeedback.style.color = '#ef4444';
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    formFeedback.textContent = 'Please enter a valid email address.';
    formFeedback.style.color = '#ef4444';
    return;
  }
  formFeedback.textContent = `Thanks ${name}! Your inquiry preview has been validated.`;
  formFeedback.style.color = '#10b981';
  contactForm.reset();
});

renderProjects('all');
