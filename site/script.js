const html = document.documentElement;
const btn = document.getElementById('themeBtn');
const lbl = document.getElementById('themeLabel');
const stored = localStorage.getItem('ea-theme');
const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
const initial = stored || (prefersDark ? 'dark' : 'light');
html.setAttribute('data-theme', initial);
lbl.textContent = initial === 'dark' ? 'Dark' : 'Light';

// create a hidden polite live region for announcements
let status = document.getElementById('themeStatus');
if (!status) {
  status = document.createElement('div');
  status.id = 'themeStatus';
  status.setAttribute('aria-live', 'polite');
  // visually hide but keep accessible
  status.style.position = 'absolute';
  status.style.width = '1px';
  status.style.height = '1px';
  status.style.overflow = 'hidden';
  status.style.clip = 'rect(1px, 1px, 1px, 1px)';
  status.style.whiteSpace = 'nowrap';
  status.style.border = '0';
  document.body.appendChild(status);
}

btn.addEventListener('click', () => {
  const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  lbl.textContent = next === 'dark' ? 'Dark' : 'Light';
  localStorage.setItem('ea-theme', next);
  status.textContent = `Switched to ${next} mode`;
});

// if user hasn't chosen and system preference changes, update automatically
if (!stored && window.matchMedia) {
  const mq = window.matchMedia('(prefers-color-scheme: dark)');
  const handleChange = e => {
    const next = e.matches ? 'dark' : 'light';
    html.setAttribute('data-theme', next);
    lbl.textContent = next === 'dark' ? 'Dark' : 'Light';
    status.textContent = `Switched to ${next} mode`;
  };
  if (typeof mq.addEventListener === 'function') mq.addEventListener('change', handleChange);
  else if (typeof mq.addListener === 'function') mq.addListener(handleChange);
}

const aboutTxt = document.getElementById('aboutText');
const showBtn = document.getElementById('showMoreBtn');
let open = false;
showBtn.addEventListener('click', () => {
  open = !open;
  aboutTxt.classList.toggle('clamped', !open);
  showBtn.textContent = open ? 'Show less ↑' : 'Show more ↓';
  showBtn.setAttribute('aria-expanded', String(open));
});

document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const t = document.querySelector(a.getAttribute('href'));
    if (t) {
      e.preventDefault();
      t.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

document.querySelectorAll('.spotlight-card').forEach(card => {
  const setPosition = (x, y) => {
    card.style.setProperty('--spotlight-x', `${x}px`);
    card.style.setProperty('--spotlight-y', `${y}px`);
  };

  const openRepo = () => {
    const modalId = card.dataset.modalTarget;
    if (modalId) {
      openModal(modalId);
      return;
    }

    const repoUrl = card.dataset.repoUrl;
    if (repoUrl) window.location.href = repoUrl;
  };

  card.addEventListener('click', e => {
    if (e.target.closest('a')) return;
    openRepo();
  });

  card.addEventListener('keydown', e => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    if (e.target.closest('a')) return;

    e.preventDefault();
    openRepo();
  });

  card.addEventListener('mousemove', e => {
    if (card.dataset.focused === 'true') return;

    const rect = card.getBoundingClientRect();
    setPosition(e.clientX - rect.left, e.clientY - rect.top);
  });

  card.addEventListener('mouseenter', () => {
    card.style.setProperty('--spotlight-opacity', '0.6');
  });

  card.addEventListener('mouseleave', () => {
    if (card.dataset.focused === 'true') return;
    card.style.setProperty('--spotlight-opacity', '0');
  });

  card.addEventListener('focusin', () => {
    const rect = card.getBoundingClientRect();
    card.dataset.focused = 'true';
    setPosition(rect.width / 2, rect.height / 2);
    card.style.setProperty('--spotlight-opacity', '0.6');
  });

  card.addEventListener('focusout', e => {
    if (card.contains(e.relatedTarget)) return;

    card.dataset.focused = 'false';
    card.style.setProperty('--spotlight-opacity', '0');
  });
});

const projectModals = document.querySelectorAll('.project-modal');
let activeModal = null;

function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (!modal) return;

  activeModal = modal;
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');

  const panel = modal.querySelector('.modal-panel');
  if (panel) panel.focus();
}

function closeModal(modal) {
  if (!modal) return;

  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('modal-open');
  activeModal = null;
}

projectModals.forEach(modal => {
  modal.querySelectorAll('[data-modal-close]').forEach(closeBtn => {
    closeBtn.addEventListener('click', () => closeModal(modal));
  });
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && activeModal) {
    closeModal(activeModal);
  }
});

document.querySelectorAll('.modal-thumb').forEach(thumb => {
  thumb.addEventListener('click', () => {
    const modal = thumb.closest('.project-modal');
    if (!modal) return;

    const modalMainImage = modal.querySelector('.modal-main-image');
    const modalCaption = modal.querySelector('.modal-caption');
    if (!modalMainImage || !modalCaption) return;

    modalMainImage.src = thumb.dataset.full;
    modalCaption.textContent = thumb.dataset.caption;
    modalMainImage.alt = thumb.getAttribute('aria-label') || 'Project screenshot';

    modal.querySelectorAll('.modal-thumb').forEach(item => item.classList.remove('active'));
    thumb.classList.add('active');
  });
});

document.querySelectorAll('img').forEach(img => {
  img.addEventListener('error', () => {
    img.classList.add('is-missing');
    const shot = img.closest('.modal-shot');
    if (shot) shot.classList.add('missing-image');
  });
});
