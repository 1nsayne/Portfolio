(function () {
  const html = document.documentElement;
  const themeBtn = document.getElementById('themeBtn');
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileNav = document.getElementById('mobileNav');
  const copyEmailBtn = document.getElementById('copyEmailBtn');
  const yearEl = document.getElementById('year');

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Theme Toggle
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      html.setAttribute('data-theme', next);
      try {
        localStorage.setItem('ea-theme', next);
      } catch (e) {}
    });
  }

  // Mobile Menu
  if (mobileMenuBtn && mobileNav) {
    mobileMenuBtn.addEventListener('click', () => {
      const isOpen = !mobileNav.hidden;
      mobileNav.hidden = isOpen;
      mobileMenuBtn.setAttribute('aria-expanded', String(!isOpen));
    });

    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileNav.hidden = true;
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Copy Email
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', async () => {
      const value = copyEmailBtn.dataset.copy;
      if (!value) return;
      try {
        await navigator.clipboard.writeText(value);
        copyEmailBtn.textContent = 'Copied';
        setTimeout(() => {
          copyEmailBtn.textContent = 'Copy';
        }, 1800);
      } catch (e) {
        window.location.href = 'mailto:' + value;
      }
    });
  }

  // Project Case-Study Data
  const PROJECTS = {
    audra: {
      kind: 'Open-Source Android & Web',
      title: 'Audra — Hi-Res Music Player',
      subtitle:
        'Native Android audiophile music player uniting local FLAC/WAV playback, real-time audio-reactive visualizers, a 10-band DSP equalizer, synced lyrics, and a Next.js distribution portal on Vercel.',
      portrait: true,
      links: [
        { label: 'Visit Website', url: 'https://audra-player.vercel.app', primary: true },
        { label: 'GitHub Repository', url: 'https://github.com/1nsayne/Audra' },
        { label: 'Latest Release APK', url: 'https://github.com/1nsayne/Audra/releases/latest' },
      ],
      facts: [
        { label: 'Platform', value: 'Android 8.0+ & Web' },
        { label: 'Role', value: 'Creator & Lead Dev' },
        { label: 'Audio Engine', value: 'Media3 ExoPlayer + DSP' },
        { label: 'Distribution', value: 'GitHub Actions & Vercel' },
      ],
      overview:
        'Audra was engineered from scratch in Kotlin and Jetpack Compose to deliver a tactile, fast listening experience without bloat. It pairs native local Hi-Res scanning with real-time 512-point FFT visuals, encrypted on-device credentials, and permanent V1/V2/V3 release signing for seamless in-place updates.',
      highlights: [
        'Built 6 live Now Playing styles including Clear CD/SACD, spinning Vinyl Turntable (4 hardware finishes), Retro Cassette, and a bit-transparent 64-bar Audio-Reactive FFT visualizer.',
        'Engineered a clean Bass/Vocals/Treble equalizer with an expandable 10-band graphic DSP (31 Hz – 16 kHz), gapless playback, crossfade, and USB DAC detection.',
        'Secured user credentials with Android Keystore AES-256-GCM encryption, HTTPS-only network rules, and allowBackup="false".',
        'Automated signed APK releases, SHA-256 checksums, and release notes via GitHub Actions, synced live to the Next.js portal on Vercel.',
      ],
      specs: [
        { title: 'Visualizers & Appearance', detail: 'Full System, Light, Dark, and AMOLED parity with bundled variable typography and adaptive tablet layouts.' },
        { title: 'Offline & Synced Lyrics', detail: 'Saves playable tracks into Music/Audra with cover art, tags, and synchronized .lrc lyrics via LRCLIB.' },
        { title: 'CI/CD & Web Portal', detail: 'Next.js App Router website using ISR to pull live GitHub Releases, APK sizes, and verification hashes.' },
      ],
      stack: ['Kotlin', 'Jetpack Compose', 'Material 3', 'AndroidX Media3', 'AES-256-GCM', 'Next.js', 'TypeScript', 'GitHub Actions', 'Vercel'],
      shots: [
        {
          label: 'Clear CD / SACD',
          src: 'assets/img/projects/audra/now_playing_cd.jpg',
          caption: 'Now Playing featuring translucent CD/SACD disc sleeve, animated gold tonearm, and live inline synced lyric.',
        },
        {
          label: 'Audio-Reactive FFT',
          src: 'assets/img/projects/audra/now_playing_visualizer.jpg',
          caption: 'Real-time 64-bar symmetrical spectrum visualizer driven by a bit-transparent 512-pt FFT engine (zero microphone permission).',
        },
        {
          label: 'Hybrid Home',
          src: 'assets/img/projects/audra/home.jpg',
          caption: 'AMOLED Home screen with live mood filters, Quick Picks, listening collections, and frosted MiniPlayer.',
        },
        {
          label: '10-Band DSP EQ',
          src: 'assets/img/projects/audra/dsp_eq.png',
          caption: 'Hardware-backed equalizer with quick presets, Bass/Vocals/Treble sliders, gapless toggle, and expandable 10-band graphic EQ.',
        },
      ],
    },

    'hr-ticketing': {
      kind: 'Enterprise Internal Platform',
      title: 'HR Ticketing System (DMTS)',
      subtitle:
        'Internal support and HR operations web application developed for Digital Minds BPO Services Inc., centralizing employee requests, ticket tracking, personnel records, and role-based administration.',
      portrait: false,
      links: [
        { label: 'GitHub Repository', url: 'https://github.com/1nsayne/HRIS-Web-Application', primary: true },
      ],
      facts: [
        { label: 'Company', value: 'Digital Minds BPO Inc.' },
        { label: 'Role', value: 'Frontend Dev Intern' },
        { label: 'Duration', value: 'Feb – May 2026' },
        { label: 'Scale', value: '~300 Employees' },
      ],
      overview:
        'DMTS replaces scattered chat threads and manual HR paperwork with a structured, searchable ticketing platform. Employees submit and track requests while administrators manage assignments, categories, accounts, audit logs, and archives.',
      highlights: [
        'Developed responsive dashboard, ticket queue, employee directory, and account provisioning screens in React, TypeScript, and Vite.',
        'Integrated Firebase Authentication with protected routes and three-tier Role-Based Access Control (Super Admin, Admin, Employee).',
        'Connected frontend workflows to Firestore and Supabase with real-time validation, duplicate account prevention, and activity logging.',
        'Implemented non-destructive archiving and restoration so historical HR records stay protected.',
      ],
      specs: [
        { title: 'Role-Based Access Control', detail: 'Scoped permissions separating Super Administrator, Administrator, and Employee capabilities.' },
        { title: 'Search, Filters & Audit Logs', detail: 'Filter by ticket ID, department, category, priority, and status with timestamped recent actions history.' },
        { title: 'Safe Archiving', detail: 'Archive and restore tickets, employees, and categories without accidental permanent data loss.' },
      ],
      stack: ['React', 'TypeScript', 'Vite', 'Firebase Auth', 'Firestore', 'Supabase', 'RBAC', 'Git'],
      shots: [
        {
          label: 'Dashboard',
          src: 'assets/img/projects/hr-ticketing/dashboard.png',
          caption: 'Ticket performance dashboard showing open, overdue, resolved metrics, category filters, and volume tiers.',
        },
        {
          label: 'Tickets',
          src: 'assets/img/projects/hr-ticketing/tickets.png',
          caption: 'Ticket queue for creating, assigning, filtering, sorting, resolving, and reviewing HR support requests.',
        },
        {
          label: 'Employees',
          src: 'assets/img/projects/hr-ticketing/emp_management.png',
          caption: 'Employee directory tracking IDs, departments, positions, contact info, employment status, and account states.',
        },
        {
          label: 'Activity Log',
          src: 'assets/img/projects/hr-ticketing/recent.png',
          caption: 'Timestamped recent actions feed logging ticket, category, employee, account, and archive changes.',
        },
        {
          label: 'Categories',
          src: 'assets/img/projects/hr-ticketing/categories.png',
          caption: 'Color-tagged category management for HR Concern, Payroll, IT Support, Facilities, and Admin requests.',
        },
        {
          label: 'Accounts',
          src: 'assets/img/projects/hr-ticketing/create_acc.png',
          caption: 'Account provisioning workflow with role assignment, duplicate email checks, and activation controls.',
        },
        {
          label: 'Archive',
          src: 'assets/img/projects/hr-ticketing/archive.png',
          caption: 'Archive manager allowing authorized admins to restore archived tickets, employees, and categories.',
        },
        {
          label: 'Login',
          src: 'assets/img/projects/hr-ticketing/login_ss.png',
          caption: 'Protected Firebase Authentication sign-in with session persistence and role-based redirects.',
        },
      ],
    },

    'ai-trading-office': {
      kind: 'Live Multi-Agent AI App · Fly.io',
      title: 'Virtual AI Trading Office',
      subtitle:
        'An interactive isometric trading firm powered by 20 autonomous AI agents across 6 departments — orchestrating market research, backtesting, paper trading, risk guardrails, and executive CEO controls live on Fly.io.',
      portrait: false,
      links: [
        { label: 'Launch Live App', url: 'https://ai-trading-office.fly.dev', primary: true },
      ],
      facts: [
        { label: 'Hosting', value: 'Fly.io (Singapore · sin)' },
        { label: 'Agents', value: '20 Autonomous AI Agents' },
        { label: 'Backend', value: 'FastAPI + SQLite Volume' },
        { label: 'Frontend', value: 'React, TypeScript & Vite' },
      ],
      overview:
        'Virtual AI Trading Office simulates a complete quantitative trading company in real time. Agents across COO, Research, Quant, Trading, Risk, Analytics, and AI Engineering physically move through an isometric office while running an 8-stage autonomous strategy validation and paper-trading loop.',
      highlights: [
        'Architected a FastAPI backend exposing real-time state, candle data, autonomous department cycles, quant experiments, CEO chat, announcements, emergency meetings, and approval workflows.',
        'Built an interactive isometric pixel-art office UI in React, TypeScript, and Tailwind CSS with dynamic day/night cycles, weather, themes, lofi audio controls, and live agent status tracking.',
        'Implemented automated risk governance through Chief Risk Officer (CRO) drawdown cooldowns and structured strategy validation gates before paper execution.',
        'Containerized the full-stack application with Docker and deployed to Fly.io with a persistent 1 GB SQLite volume (/data/trading_office.db) and automated /health monitoring.',
      ],
      specs: [
        { title: '6 Autonomous Departments', detail: 'Coordinates 20 specialized AI roles including Macro Research, Quant Backtesting, Lead AI Trading, CRO Risk Control, Trade Forensics, and AI Engineering.' },
        { title: 'CEO Command HQ', detail: 'Chat directly with any agent, trigger cycles or emergency meetings, adjust simulation clock speed, generate executive reports, and approve strategies.' },
        { title: 'Fly.io Container Infrastructure', detail: 'Single-container FastAPI + built SPA deployment in sin region with forced HTTPS, persistent mounted SQLite volume, and 30s health checks.' },
      ],
      stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'FastAPI', 'Python', 'SQLite', 'Docker', 'Fly.io'],
      shots: [
        {
          label: 'Live Isometric Office & CEO HQ',
          src: 'assets/img/projects/ai-trading-office/office_live.png',
          caption: 'Live production view on Fly.io showing 20 AI agents across isometric office rooms alongside the real-time CEO Command HQ, CRO risk cooldown banner, and 8-stage research loop.',
        },
      ],
    },

    pos: {
      kind: 'Desktop Business System',
      title: 'Offline POS & Inventory System',
      subtitle:
        'A portable desktop point-of-sale and inventory application for retail stores combining cashier checkout, barcode workflows, receipt printing, sales analytics, and single-file SQLite persistence.',
      portrait: false,
      links: [],
      facts: [
        { label: 'Type', value: 'Desktop POS & Inventory' },
        { label: 'Role', value: 'Full-Stack Developer' },
        { label: 'Database', value: 'Portable SQLite' },
        { label: 'Roles', value: 'Admin & Cashier' },
      ],
      overview:
        'Designed so small businesses can operate checkout, stock management, and daily sales reporting completely offline with zero server setup. All records live inside a single auto-created SQLite database file.',
      highlights: [
        'Built fast checkout supporting product grid clicks, live search, barcode entry, webcam/phone barcode scanning, discounts, and 10% tax calculation.',
        'Implemented Cash, Card, GCash, and Maya payment recording with automatic inventory deduction and physical receipt printing.',
        'Added sortable product inventory with low-stock warnings, Code128/EAN-13 barcode generation, and date-filtered revenue reports.',
        'Secured login with SHA-256 password hashing and separate Admin / Cashier permission levels.',
      ],
      specs: [
        { title: 'Offline Portability', detail: 'Auto-created SQLite file stores users, categories, products, and itemized order history with no server dependency.' },
        { title: 'Barcode & Receipts', detail: 'Generates printable barcodes, scans items directly into the cart, and prints itemized transaction receipts.' },
        { title: 'Inventory Accuracy', detail: 'Highlights low-stock (<=10) and out-of-stock products and deducts quantities automatically on payment.' },
      ],
      stack: ['Python', 'SQLite', 'SHA-256', 'Code128', 'EAN-13', 'Barcode Scanner', 'Receipt Printing'],
      shots: [
        {
          label: 'Checkout',
          src: 'assets/img/projects/pos-system/pos_main.png',
          caption: 'Cashier checkout screen with live search, barcode scanning, cart controls, payment selection, tax, and totals.',
        },
        {
          label: 'Products',
          src: 'assets/img/projects/pos-system/pos_products.png',
          caption: 'Inventory table with add/edit/restock actions, generated barcode previews, and low-stock indicators.',
        },
        {
          label: 'Reports',
          src: 'assets/img/projects/pos-system/pos_report.png',
          caption: 'Sales analytics dashboard with date range filters, revenue totals, discounts, and itemized order drill-downs.',
        },
        {
          label: 'Login',
          src: 'assets/img/projects/pos-system/pos_login.png',
          caption: 'SHA-256 authenticated login supporting Admin and Cashier access roles.',
        },
      ],
    },
  };

  // Modal Elements
  const modal = document.getElementById('projectModal');
  const modalDialog = modal ? modal.querySelector('.modal-dialog') : null;
  const modalKind = document.getElementById('modalKind');
  const modalTitle = document.getElementById('modalTitle');
  const modalSubtitle = document.getElementById('modalSubtitle');
  const modalLinks = document.getElementById('modalLinks');
  const modalFacts = document.getElementById('modalFacts');
  const modalStage = document.getElementById('modalStage');
  const modalMainImg = document.getElementById('modalMainImg');
  const modalCaption = document.getElementById('modalCaption');
  const modalNavBtns = document.getElementById('modalNavBtns');
  const modalCounter = document.getElementById('modalCounter');
  const modalPrev = document.getElementById('modalPrev');
  const modalNext = document.getElementById('modalNext');
  const modalThumbs = document.getElementById('modalThumbs');
  const modalOverview = document.getElementById('modalOverview');
  const modalHighlights = document.getElementById('modalHighlights');
  const modalSpecs = document.getElementById('modalSpecs');
  const modalStack = document.getElementById('modalStack');

  let activeProject = null;
  let activeShotIndex = 0;
  let lastTrigger = null;

  function renderShot(index) {
    if (!activeProject) return;
    const shots = activeProject.shots;
    activeShotIndex = (index + shots.length) % shots.length;
    const shot = shots[activeShotIndex];

    modalMainImg.src = shot.src;
    modalMainImg.alt = activeProject.title + ' — ' + shot.label;
    modalCaption.textContent = shot.caption;
    modalCounter.textContent = (activeShotIndex + 1) + ' / ' + shots.length;

    modalThumbs.querySelectorAll('.modal-thumb').forEach((btn, i) => {
      btn.classList.toggle('active', i === activeShotIndex);
    });
  }

  function openProject(key, triggerEl) {
    const project = PROJECTS[key];
    if (!project || !modal) return;

    activeProject = project;
    activeShotIndex = 0;
    lastTrigger = triggerEl || document.activeElement;

    modalKind.textContent = project.kind;
    modalTitle.textContent = project.title;
    modalSubtitle.textContent = project.subtitle;

    // External Links
    modalLinks.innerHTML = '';
    project.links.forEach((link) => {
      const a = document.createElement('a');
      a.href = link.url;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.className = link.primary ? 'btn btn-sm btn-primary' : 'btn btn-sm btn-secondary';
      a.textContent = link.label + ' \u2197';
      modalLinks.appendChild(a);
    });
    modalLinks.style.display = project.links.length ? 'flex' : 'none';

    // Facts
    modalFacts.innerHTML = '';
    project.facts.forEach((fact) => {
      const wrap = document.createElement('div');
      const dt = document.createElement('dt');
      dt.textContent = fact.label;
      const dd = document.createElement('dd');
      dd.textContent = fact.value;
      wrap.appendChild(dt);
      wrap.appendChild(dd);
      modalFacts.appendChild(wrap);
    });

    // Portrait vs Landscape gallery stage
    modalStage.classList.toggle('is-portrait', Boolean(project.portrait));

    // Thumbnails
    modalThumbs.innerHTML = '';
    const hasMultiple = project.shots.length > 1;
    modalNavBtns.style.display = hasMultiple ? 'inline-flex' : 'none';
    modalThumbs.style.display = hasMultiple ? 'flex' : 'none';

    project.shots.forEach((shot, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'modal-thumb' + (i === 0 ? ' active' : '');
      btn.textContent = shot.label;
      btn.addEventListener('click', () => renderShot(i));
      modalThumbs.appendChild(btn);
    });

    renderShot(0);

    // Overview & Highlights
    modalOverview.textContent = project.overview;
    modalHighlights.innerHTML = '';
    project.highlights.forEach((text) => {
      const li = document.createElement('li');
      li.textContent = text;
      modalHighlights.appendChild(li);
    });

    // Specs
    modalSpecs.innerHTML = '';
    project.specs.forEach((spec) => {
      const li = document.createElement('li');
      const strong = document.createElement('strong');
      strong.textContent = spec.title;
      li.appendChild(strong);
      li.appendChild(document.createTextNode(spec.detail));
      modalSpecs.appendChild(li);
    });

    // Stack
    modalStack.innerHTML = '';
    project.stack.forEach((tech) => {
      const span = document.createElement('span');
      span.textContent = tech;
      modalStack.appendChild(span);
    });

    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    if (modalDialog) {
      modalDialog.scrollTop = 0;
      modalDialog.focus();
    }
  }

  function closeProject() {
    if (!modal || !activeProject) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    activeProject = null;
    if (lastTrigger && typeof lastTrigger.focus === 'function') {
      lastTrigger.focus();
    }
  }

  // Bind project cards
  document.querySelectorAll('.project-card').forEach((card) => {
    const key = card.dataset.project;
    card.addEventListener('click', (e) => {
      if (e.target.closest('a')) return;
      openProject(key, card);
    });
    card.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      if (e.target.closest('a')) return;
      e.preventDefault();
      openProject(key, card);
    });
  });

  document.querySelectorAll('[data-open-project]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      openProject(btn.dataset.openProject, btn);
    });
  });

  if (modal) {
    modal.querySelectorAll('[data-modal-close]').forEach((el) => {
      el.addEventListener('click', closeProject);
    });
  }

  if (modalPrev) {
    modalPrev.addEventListener('click', () => renderShot(activeShotIndex - 1));
  }
  if (modalNext) {
    modalNext.addEventListener('click', () => renderShot(activeShotIndex + 1));
  }

  document.addEventListener('keydown', (e) => {
    if (!activeProject) return;
    if (e.key === 'Escape') {
      closeProject();
    } else if (e.key === 'ArrowLeft' && activeProject.shots.length > 1) {
      renderShot(activeShotIndex - 1);
    } else if (e.key === 'ArrowRight' && activeProject.shots.length > 1) {
      renderShot(activeShotIndex + 1);
    }
  });
})();
