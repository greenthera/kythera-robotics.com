/* ============================================================
   KYTHERA — Main JavaScript
   ============================================================ */

// ---------- Back to top ----------
const backToTop = document.getElementById('backToTop');

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ---------- Navbar scroll ----------
const navbar = document.getElementById('navbar');

function onScroll() {
  const scrolled = window.scrollY > 20;
  navbar.classList.toggle('scrolled', scrolled);
  backToTop.classList.toggle('visible', window.scrollY > 400);
}

window.addEventListener('scroll', onScroll, { passive: true });
onScroll(); // init

// ---------- Active nav links ----------
const navLinks = document.querySelectorAll('.nav-link[href^="#"]');
const sections = document.querySelectorAll('section[id]');

function updateActiveNav() {
  let currentId = '';
  const scrollY = window.scrollY + 80;

  sections.forEach((section) => {
    if (scrollY >= section.offsetTop) {
      currentId = section.id;
    }
  });

  navLinks.forEach((link) => {
    link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
  });
}

window.addEventListener('scroll', updateActiveNav, { passive: true });

// ---------- Hamburger menu ----------
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');

hamburger.addEventListener('click', () => {
  const isOpen = hamburger.classList.toggle('open');
  navMenu.classList.toggle('open', isOpen);
  hamburger.setAttribute('aria-expanded', String(isOpen));
  document.body.style.overflow = isOpen ? 'hidden' : '';
});

// Close on nav link click
navMenu.querySelectorAll('.nav-link').forEach((link) => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navMenu.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  });
});

// Close on outside click
document.addEventListener('click', (e) => {
  if (navMenu.classList.contains('open') &&
      !navMenu.contains(e.target) &&
      !hamburger.contains(e.target)) {
    hamburger.classList.remove('open');
    navMenu.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }
});

// ---------- Intersection Observer — reveal animations ----------
const animateEls = document.querySelectorAll(
  '.animate-fade-up:not(.hero-content .animate-fade-up), .animate-slide-left, .animate-slide-right'
);

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
);

animateEls.forEach((el) => revealObserver.observe(el));

// ---------- Team carousel ----------
const teamCards = document.querySelectorAll('.team-card');
const teamDots = document.querySelectorAll('.team-dot');
const teamPrev = document.getElementById('teamPrev');
const teamNext = document.getElementById('teamNext');

let currentTeamIndex = 0;
let teamAutoInterval;

function showTeamCard(index) {
  teamCards[currentTeamIndex].classList.remove('active');
  teamDots[currentTeamIndex].classList.remove('active');
  teamDots[currentTeamIndex].setAttribute('aria-selected', 'false');

  currentTeamIndex = (index + teamCards.length) % teamCards.length;

  teamCards[currentTeamIndex].classList.add('active');
  teamDots[currentTeamIndex].classList.add('active');
  teamDots[currentTeamIndex].setAttribute('aria-selected', 'true');
}

function startTeamAuto() {
  teamAutoInterval = setInterval(() => {
    showTeamCard(currentTeamIndex + 1);
  }, 5000);
}

function resetTeamAuto() {
  clearInterval(teamAutoInterval);
  startTeamAuto();
}

teamPrev.addEventListener('click', () => {
  showTeamCard(currentTeamIndex - 1);
  resetTeamAuto();
});

teamNext.addEventListener('click', () => {
  showTeamCard(currentTeamIndex + 1);
  resetTeamAuto();
});

teamDots.forEach((dot) => {
  dot.addEventListener('click', () => {
    showTeamCard(Number(dot.dataset.index));
    resetTeamAuto();
  });
});

// Swipe support for team carousel
let teamTouchStartX = 0;

document.getElementById('teamCarousel').addEventListener('touchstart', (e) => {
  teamTouchStartX = e.touches[0].clientX;
}, { passive: true });

document.getElementById('teamCarousel').addEventListener('touchend', (e) => {
  const diff = teamTouchStartX - e.changedTouches[0].clientX;
  if (Math.abs(diff) > 40) {
    showTeamCard(currentTeamIndex + (diff > 0 ? 1 : -1));
    resetTeamAuto();
  }
});

startTeamAuto();

// ---------- Contact form ----------
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();

  if (!contactForm.checkValidity()) {
    contactForm.reportValidity();
    return;
  }

  const btn = contactForm.querySelector('button[type="submit"]');
  const originalText = btn.innerHTML;

  btn.disabled = true;
  btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending…';
  formStatus.textContent = '';
  formStatus.style.color = 'var(--primary)';

  // Simulate async send (replace with real endpoint)
  setTimeout(() => {
    btn.disabled = false;
    btn.innerHTML = originalText;
    formStatus.textContent = 'Message sent! We will get back to you shortly.';
    contactForm.reset();

    setTimeout(() => {
      formStatus.textContent = '';
    }, 6000);
  }, 1400);
});

// ---------- Smooth scroll for anchor links ----------
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', (e) => {
    const targetId = anchor.getAttribute('href');
    if (targetId === '#') return;
    const target = document.querySelector(targetId);
    if (!target) return;
    e.preventDefault();
    const offset = parseInt(getComputedStyle(document.documentElement)
      .getPropertyValue('--nav-h'), 10) || 72;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});
