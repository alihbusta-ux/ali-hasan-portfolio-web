'use strict';

const projects = {
  orbital: {
    title: 'Orbital Strike: The Learning Game', type: 'Game project', image: 'game.jpg',
    description: 'A multiplayer spaceship game built around defending your own hangar and destroying opposing players’ hangars.',
    points: ['Each player has a spaceship and a hangar.', 'The project received first place at Math Expo in the 2026–2027 academic year.'],
    links: [['Play game', 'https://orbital-strike-the-learning-game.onrender.com/'], ['GitHub repository', 'https://github.com/alihbusta-ux/orbital-strike-the-learning-game']]
  },
  mcp: {
    title: 'PC Control MCP Server', type: 'Windows automation', image: 'mcp.svg',
    description: 'Created with Antigravity, this local MCP server exposes 18 tools for Windows desktop automation.',
    points: ['Tools cover screen capture, mouse and keyboard input, window management, clipboard access and PowerShell.', 'A hotkey watcher and mouse-corner failsafe can trigger a persistent stop file. Clearing the stop requires manual recovery.', 'The project includes tests for safety behavior and the MCP stdio handshake.'],
    links: [['GitHub profile', 'https://github.com/alihbusta-ux']]
  },
  lab: {
    title: 'CasaOS Home Lab', type: 'Self-hosting', image: 'lab.svg',
    description: 'A standalone CasaOS private cloud set up on an old laptop for files and self-hosted services.',
    points: ['Tailscale was used for remote access.', 'Homedroid ran separately on a Redmi Note 11. The phone server was not bridged to CasaOS.'],
    links: []
  },
  ai: {
    title: 'Local AI Experiments', type: 'Local AI', image: 'ai.svg',
    description: 'Experiments with local models using Ollama on a PC GPU and a Redmi Note 11 phone.',
    points: ['Also explored llama.cpp as a local AI tool.', 'The exact model name is not listed until it is confirmed.'],
    links: []
  },
  lathe: {
    title: 'Lathe Machine Simulator', type: 'Simulation', image: 'lathe.svg',
    description: 'A lathe simulation game shared on GitHub.', points: [],
    links: [['GitHub repository', 'https://github.com/alihbusta-ux/lathe-machine-sim']]
  }
};

const certificates = [
  ['math-first', 'First place · Math Expo', 'Al-Shorouq Secondary School for Girls · 2026–2027 · Orbital Strike'],
  ['drawing', 'Technical Drawing · First in class', 'Drawing 801 · 2026–2027'],
  ['ai-workshop', 'AI tools workshop presenter', 'Al-Jaberiya Industrial Secondary School · 26 October 2026'],
  ['machining', 'Third place · Machining competition', 'Al-Jaberiya Industrial Secondary School · October 2026'],
  ['math-expo', 'Math Expo participation', 'Al-Shorouq Secondary School for Girls · 2026–2027'],
  ['minecraft', 'My Green School · Minecraft Education', 'Participation · 30 November 2026'],
  ['math-class', 'Mathematics class participation', 'Al-Jaberiya Mathematics Department · 20 October 2026'],
  ['ielts-mock', 'IELTS Mock Pre-Test · Band 4', 'School mock test · 2026–2027']
];

const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('.site-nav');
function closeMenu() {
  menu.setAttribute('aria-expanded', 'false');
  nav.classList.remove('open');
}
menu.addEventListener('click', () => {
  const open = menu.getAttribute('aria-expanded') === 'true';
  menu.setAttribute('aria-expanded', String(!open));
  nav.classList.toggle('open', !open);
});
nav.addEventListener('click', event => { if (event.target.closest('a')) closeMenu(); });
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });
document.addEventListener('click', event => {
  if (!event.target.closest('.nav-wrap')) closeMenu();
});
window.matchMedia('(min-width: 681px)').addEventListener('change', event => { if (event.matches) closeMenu(); });

const dialog = document.querySelector('#detail-dialog');
const dialogContent = document.querySelector('#dialog-content');
let trigger = null;
function element(tag, className, content) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (content !== undefined) node.textContent = content;
  return node;
}
function showDialog(content, source) {
  trigger = source;
  dialogContent.replaceChildren(content);
  dialog.showModal();
  document.body.classList.add('dialog-open');
  dialog.querySelector('.dialog-close').focus();
}
function openProject(key, source) {
  const project = projects[key];
  if (!project) return;
  const content = document.createDocumentFragment();
  content.append(element('p', 'project-type', project.type.toUpperCase()));
  const title = element('h2', '', project.title); title.id = 'dialog-title'; content.append(title);
  const image = element('img', 'dialog-image'); image.src = project.image; image.alt = 'Project concept illustration'; content.append(image);
  content.append(element('p', '', project.description));
  if (project.points.length) {
    const list = element('ul');
    project.points.forEach(point => list.append(element('li', '', point)));
    content.append(list);
  }
  project.links.forEach(([label, url]) => {
    const a = element('a', 'button secondary', `${label} ↗`);
    a.href = url; a.target = '_blank'; a.rel = 'noopener noreferrer'; content.append(a);
  });
  showDialog(content, source);
}
function openCertificate(index, source) {
  const [key, name, detail] = certificates[index];
  const content = document.createDocumentFragment();
  content.append(element('p', 'project-type', 'SCHOOL CERTIFICATE'));
  const title = element('h2', '', name); title.id = 'dialog-title'; content.append(title);
  const image = element('img', 'dialog-image'); image.src = `cert-${key}.jpg`; image.alt = name; content.append(image);
  content.append(element('p', '', detail));
  showDialog(content, source);
}
const grid = document.querySelector('#certificate-grid');
certificates.forEach(([key, name, detail], index) => {
  const card = element('button', 'certificate-card'); card.type = 'button'; card.dataset.certificate = index;
  card.setAttribute('aria-label', `View certificate: ${name}`);
  const picture = element('span', 'certificate-image');
  const image = element('img'); image.src = `cert-${key}.jpg`; image.alt = ''; image.loading = 'lazy'; picture.append(image);
  const copy = element('span', 'certificate-copy'); copy.append(element('strong', '', name), element('span', '', detail));
  card.append(picture, copy); grid.append(card);
});
document.addEventListener('click', event => {
  const project = event.target.closest('[data-project]');
  const certificate = event.target.closest('[data-certificate]');
  if (project) openProject(project.dataset.project, project);
  if (certificate) openCertificate(Number(certificate.dataset.certificate), certificate);
});
dialog.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  if (event.target === dialog) {
    const bounds = dialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
  }
});
dialog.addEventListener('close', () => {
  document.body.classList.remove('dialog-open');
  if (trigger && trigger.isConnected) trigger.focus();
});

if ('IntersectionObserver' in window) {
  const sections = [...document.querySelectorAll('main section[id]')];
  const links = [...document.querySelectorAll('.site-nav a')];
  const activeObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      links.forEach(link => {
        if (link.hash === `#${entry.target.id}`) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    });
  }, { rootMargin: '-20% 0px -60% 0px', threshold: 0 });
  sections.forEach(section => activeObserver.observe(section));

  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: .06 });
    document.querySelectorAll('.section-heading, .featured-project, .project-card, .lab-grid article, .about-layout, .contact-layout, .tool-strip, .certificate-card').forEach(node => {
      if (node.getBoundingClientRect().top > window.innerHeight * .85) {
        node.classList.add('reveal');
        const siblings = [...node.parentElement.children].filter(sibling => sibling.matches('.project-card, .lab-grid article, .certificate-card'));
        node.style.setProperty('--delay', `${Math.max(0, siblings.indexOf(node)) % 4 * 95}ms`);
      }
      revealObserver.observe(node);
    });
  }
}

const progress = document.createElement('div');
progress.className = 'scroll-progress';
progress.setAttribute('aria-hidden', 'true');
document.body.append(progress);
const terminal = document.querySelector('.terminal');
const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
let pendingFrame = false;
function updateScroll() {
  const y = window.scrollY;
  const range = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.transform = `scaleX(${range > 0 ? Math.min(1, y / range) : 0})`;
  if (terminal) terminal.style.translate = motion.matches || window.innerWidth < 681 ? '' : `0 ${Math.min(y, 600) * .12}px`;
  pendingFrame = false;
}
function requestScrollUpdate() {
  if (!pendingFrame) {
    pendingFrame = true;
    requestAnimationFrame(updateScroll);
  }
}
window.addEventListener('scroll', requestScrollUpdate, { passive: true });
window.addEventListener('resize', requestScrollUpdate);
updateScroll();
