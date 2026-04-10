/* ============================================================
   PROJECTS.JS — Filter tabs + card animations
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ============================================================
  // 1. Filter Tabs
  // ============================================================
  const filterBtns  = document.querySelectorAll('.projects-filter .filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;

      projectCards.forEach(card => {
        const categories = (card.dataset.category || '').split(' ');
        const show = filter === 'all' || categories.includes(filter);

        if (show) {
          card.classList.remove('hidden');
          card.style.opacity = '0';
          card.style.transform = 'translateY(20px) scale(0.97)';
          requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              card.style.transition = 'opacity 0.45s ease, transform 0.45s ease';
              card.style.opacity = '1';
              card.style.transform = '';
            });
          });
        } else {
          card.style.transition = 'opacity 0.25s ease, transform 0.25s ease';
          card.style.opacity = '0';
          card.style.transform = 'scale(0.95)';
          setTimeout(() => card.classList.add('hidden'), 260);
        }
      });

      // Relayout featured cards
      relayoutGrid();
    });
  });

  function relayoutGrid() {
    const grid = document.getElementById('projectsGrid');
    if (!grid) return;
    // Reset featured spans for any visible card
    projectCards.forEach(card => {
      if (!card.classList.contains('hidden') && card.classList.contains('featured')) {
        const visibleCount = Array.from(projectCards).filter(c => !c.classList.contains('hidden')).length;
        card.style.gridColumn = visibleCount >= 2 ? 'span 2' : 'span 1';
      }
    });
  }

  // ============================================================
  // 2. Project Card Interactive Glow
  // ============================================================
  projectCards.forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width)  * 100;
      const y = ((e.clientY - rect.top)  / rect.height) * 100;
      card.style.background = `radial-gradient(circle at ${x}% ${y}%, rgba(139,92,246,0.07), var(--clr-surface) 65%)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.background = '';
    });
  });

  // ============================================================
  // 3. Stagger entrance animation
  // ============================================================
  const observer = new IntersectionObserver(entries => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.style.opacity = '1';
          entry.target.style.transform = '';
        }, i * 80);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });

  projectCards.forEach((card, i) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = `opacity 0.6s ease ${i * 70}ms, transform 0.6s ease ${i * 70}ms`;
    observer.observe(card);
  });

  // ============================================================
  // 4. Scroll progress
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
    const st = document.documentElement.scrollTop;
    const dh = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    progressBar.style.width = (st / dh * 100) + '%';
  }, { passive: true });

  // ============================================================
  // 5. Terminal blink cursor on project cards
  // ============================================================
  document.querySelectorAll('.blink-line').forEach(el => {
    setInterval(() => {
      el.style.opacity = el.style.opacity === '0' ? '1' : '0';
    }, 600);
  });

});
