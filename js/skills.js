/* ============================================================
   SKILLS.JS — Filter tabs + animated skill bars
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ============================================================
  // 1. Filter Tabs
  // ============================================================
  const filterBtns = document.querySelectorAll('.skills-filter .filter-btn');
  const skillCards  = document.querySelectorAll('.skill-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Active state
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;

      skillCards.forEach(card => {
        const category = card.dataset.category || '';
        const show = filter === 'all' || category === filter;

        if (show) {
          card.classList.remove('hidden');
          // Re-trigger bar animation
          const fill = card.querySelector('.skill-fill');
          if (fill) {
            fill.style.width = '0';
            requestAnimationFrame(() => {
              requestAnimationFrame(() => {
                fill.style.width = fill.style.getPropertyValue('--w') ||
                  getComputedStyle(fill).getPropertyValue('--w');
              });
            });
          }
        } else {
          card.classList.add('hidden');
        }
      });

      // Animate newly visible cards
      animateBarsInView();
    });
  });

  // ============================================================
  // 2. Skill Bar Intersection Observer
  // ============================================================
  function animateBarsInView() {
    // Store target widths on first run
    document.querySelectorAll('.skill-fill').forEach(fill => {
      if (!fill.dataset.targetW) {
        // Read from inline style --w variable
        const match = (fill.getAttribute('style') || '').match(/--w\s*:\s*([\d.]+%)/);
        fill.dataset.targetW = match ? match[1] : '0%';
      }
    });

    const fills = document.querySelectorAll('.skill-card:not(.hidden) .skill-fill');
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const fill = entry.target;
          fill.style.width = '0%';
          requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              setTimeout(() => {
                fill.style.width = fill.dataset.targetW || '0%';
              }, 100);
            });
          });
          observer.unobserve(fill);
        }
      });
    }, { threshold: 0.3 });

    fills.forEach(fill => {
      fill.style.width = '0%';
      observer.observe(fill);
    });
  }

  // Initial animation
  animateBarsInView();

  // ============================================================
  // 3. Tech Cloud — random float animation per tag
  // ============================================================
  document.querySelectorAll('.cloud-tag').forEach((tag, i) => {
    const delay  = (i * 150) % 2000;
    const duration = 2500 + (i * 200) % 1500;
    const amp    = 4 + (i % 3) * 2;
    tag.style.animation = `cloudFloat ${duration}ms ${delay}ms ease-in-out infinite`;
    tag.style.setProperty('--amp', amp + 'px');
  });

  // Inject keyframe if not present
  if (!document.getElementById('cloudFloatStyle')) {
    const style = document.createElement('style');
    style.id = 'cloudFloatStyle';
    style.textContent = `
      @keyframes cloudFloat {
        0%, 100% { transform: translateY(0); }
        50%       { transform: translateY(calc(-1 * var(--amp, 5px))); }
      }
    `;
    document.head.appendChild(style);
  }

  // ============================================================
  // 4. Skill Card Hover — glow effect
  // ============================================================
  document.querySelectorAll('.skill-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width)  * 100;
      const y = ((e.clientY - rect.top)  / rect.height) * 100;
      card.style.background = `radial-gradient(circle at ${x}% ${y}%, rgba(139,92,246,0.08), var(--clr-surface) 60%)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.background = '';
    });
  });

  // ============================================================
  // 5. Scroll Progress on skills page
  // ============================================================
  const progressBar = document.createElement('div');
  progressBar.style.cssText = `
    position: fixed; top: 0; left: 0; height: 2px;
    background: linear-gradient(90deg, #8b5cf6, #06b6d4);
    z-index: 99999; width: 0%; transition: width 0.1s linear;
    box-shadow: 0 0 8px rgba(139,92,246,0.6);
  `;
  document.body.appendChild(progressBar);
  window.addEventListener('scroll', () => {
    const st  = document.documentElement.scrollTop;
    const dh  = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    progressBar.style.width = (st / dh * 100) + '%';
  }, { passive: true });

});
