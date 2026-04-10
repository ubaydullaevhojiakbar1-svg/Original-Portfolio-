/* ============================================================
   HOME.JS — Hero animations, typed text, particles, counters
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ============================================================
  // 1. Typed Text Effect
  // ============================================================
  const typedEl = document.getElementById('typedText');
  if (typedEl) {
    const roles = ['Developer', 'Engineer', 'Problem Solver', 'Architect'];
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let pauseTimeout = null;

    function type() {
      const currentRole = roles[roleIndex];

      if (!isDeleting) {
        typedEl.textContent = currentRole.slice(0, charIndex + 1);
        charIndex++;
        if (charIndex === currentRole.length) {
          isDeleting = true;
          pauseTimeout = setTimeout(type, 1800);
          return;
        }
      } else {
        typedEl.textContent = currentRole.slice(0, charIndex - 1);
        charIndex--;
        if (charIndex === 0) {
          isDeleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
        }
      }

      const speed = isDeleting ? 60 : 110;
      pauseTimeout = setTimeout(type, speed);
    }

    // Start after a short delay for effect
    setTimeout(type, 1200);

    // Update roles on language change
    document.addEventListener('langChanged', ({ detail }) => {
      const lang = detail.lang;
      const rolesByLang = {
        en: ['Developer', 'Engineer', 'Problem Solver', 'Architect'],
        uz: ['Dasturchi', 'Muhandis', 'Muammo Hal Qiluvchi', 'Arxitektor'],
        ru: ['Разработчик', 'Инженер', 'Решатель задач', 'Архитектор'],
        de: ['Entwickler', 'Ingenieur', 'Problemlöser', 'Architekt'],
      };
      clearTimeout(pauseTimeout);
      const newRoles = rolesByLang[lang] || rolesByLang.en;
      roles.length = 0;
      newRoles.forEach(r => roles.push(r));
      roleIndex = 0;
      charIndex = 0;
      isDeleting = false;
      typedEl.textContent = '';
      setTimeout(type, 400);
    });
  }

  // ============================================================
  // 2. Particle System
  // ============================================================
  const particleContainer = document.getElementById('particles');
  if (particleContainer) {
    const PARTICLE_COUNT = 28;

    function createParticle() {
      const p = document.createElement('div');
      p.className = 'particle';
      const size = Math.random() * 4 + 1;
      const x = Math.random() * 100;
      const duration = Math.random() * 18 + 10;
      const delay = Math.random() * 10;
      const colors = ['#8b5cf6', '#06b6d4', '#ec4899', '#10b981', '#f59e0b'];
      const color = colors[Math.floor(Math.random() * colors.length)];

      p.style.cssText = `
        width: ${size}px;
        height: ${size}px;
        left: ${x}%;
        bottom: -10px;
        background: ${color};
        animation-duration: ${duration}s;
        animation-delay: ${delay}s;
      `;
      particleContainer.appendChild(p);
    }

    for (let i = 0; i < PARTICLE_COUNT; i++) createParticle();
  }

  // ============================================================
  // 3. Animated Stat Counters
  // ============================================================
  const statNumbers = document.querySelectorAll('.stat-number[data-target]');
  if (statNumbers.length) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    statNumbers.forEach(el => observer.observe(el));
  }

  function animateCounter(el) {
    const target = parseInt(el.dataset.target, 10);
    const duration = 1800;
    const start = performance.now();

    function update(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(eased * target);
      if (progress < 1) requestAnimationFrame(update);
      else el.textContent = target;
    }

    requestAnimationFrame(update);
  }

  // ============================================================
  // 4. Code Card Tilt Effect (mouse parallax)
  // ============================================================
  const codeCard = document.getElementById('codeCard');
  if (codeCard) {
    const heroVisual = codeCard.closest('.hero-visual');
    if (heroVisual) {
      heroVisual.addEventListener('mousemove', e => {
        const rect = heroVisual.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top)  / rect.height - 0.5;
        codeCard.style.transform = `
          perspective(800px)
          rotateY(${x * 12}deg)
          rotateX(${-y * 8}deg)
          translateZ(20px)
        `;
      });
      heroVisual.addEventListener('mouseleave', () => {
        codeCard.style.transform = '';
      });
    }
  }

  // ============================================================
  // 5. Services Cards Stagger Animation
  // ============================================================
  const serviceCards = document.querySelectorAll('.service-card');
  const serviceObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = entry.target.dataset.delay || 0;
        setTimeout(() => {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }, parseInt(delay));
        serviceObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  serviceCards.forEach((card, i) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = `opacity 0.6s ease ${i * 100}ms, transform 0.6s ease ${i * 100}ms`;
    serviceObserver.observe(card);
  });

  // ============================================================
  // 6. Scroll Progress Indicator
  // ============================================================
  const progressBar = document.createElement('div');
  progressBar.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    height: 2px;
    background: linear-gradient(90deg, #8b5cf6, #06b6d4);
    z-index: 99999;
    width: 0%;
    transition: width 0.1s linear;
    box-shadow: 0 0 8px rgba(139,92,246,0.6);
  `;
  document.body.appendChild(progressBar);

  window.addEventListener('scroll', () => {
    const scrollTop = document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    progressBar.style.width = (scrollTop / docHeight * 100) + '%';
  }, { passive: true });

});
