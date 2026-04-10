/* ============================================================
   CONTACT.JS — Form validation, submission, char counter
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  const form       = document.getElementById('contactForm');
  const formSuccess= document.getElementById('formSuccess');
  const resetBtn   = document.getElementById('resetForm');
  const submitBtn  = document.getElementById('submitBtn');
  const messageEl  = document.getElementById('message');
  const charCount  = document.getElementById('charCount');

  // ============================================================
  // 1. Character Counter
  // ============================================================
  if (messageEl && charCount) {
    const MAX_CHARS = 500;
    messageEl.addEventListener('input', () => {
      const len = messageEl.value.length;
      charCount.textContent = `${len}/${MAX_CHARS}`;
      charCount.style.color = len > MAX_CHARS * 0.9
        ? '#f59e0b'
        : len >= MAX_CHARS
          ? '#f87171'
          : 'var(--clr-text3)';
      if (len >= MAX_CHARS) {
        messageEl.value = messageEl.value.slice(0, MAX_CHARS);
        charCount.textContent = `${MAX_CHARS}/${MAX_CHARS}`;
      }
    });
  }

  // ============================================================
  // 2. Real-time Field Validation
  // ============================================================
  const fields = {
    name:    { el: document.getElementById('name'),    err: document.getElementById('nameError') },
    email:   { el: document.getElementById('email'),   err: document.getElementById('emailError') },
    subject: { el: document.getElementById('subject'), err: document.getElementById('subjectError') },
    message: { el: messageEl,                          err: document.getElementById('messageError') },
  };

  Object.entries(fields).forEach(([key, { el, err }]) => {
    if (!el) return;
    el.addEventListener('blur', () => validateField(key));
    el.addEventListener('input', () => {
      if (el.classList.contains('error')) validateField(key);
    });
  });

  function validateField(key) {
    const { el, err } = fields[key];
    if (!el || !err) return true;

    const val  = el.value.trim();
    const lang = window.i18n ? window.i18n.currentLang() : 'en';
    const t    = window.i18n ? window.i18n.t.bind(window.i18n) : k => k;

    let message = '';

    switch (key) {
      case 'name':
        if (!val)       message = t('err_name_req');
        else if (val.length < 2) message = t('err_name_short');
        break;

      case 'email':
        if (!val) message = t('err_email_req');
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) message = t('err_email_invalid');
        break;

      case 'subject':
        if (!val) message = t('err_subject_req');
        break;

      case 'message':
        if (!val)       message = t('err_message_req');
        else if (val.length < 20) message = t('err_message_short');
        break;
    }

    err.textContent = message;
    if (message) {
      el.classList.add('error');
      return false;
    } else {
      el.classList.remove('error');
      return true;
    }
  }

  function validateAll() {
    const results = Object.keys(fields).map(key => validateField(key));
    return results.every(Boolean);
  }

  // ============================================================
  // 3. Form Submission
  // ============================================================
  if (form) {
    form.addEventListener('submit', async e => {
      e.preventDefault();
      if (!validateAll()) {
        // Shake invalid fields
        document.querySelectorAll('.input-wrap input.error, .textarea-wrap textarea.error').forEach(el => {
          el.classList.add('shake');
          setTimeout(() => el.classList.remove('shake'), 500);
        });
        return;
      }

      // Loading state
      submitBtn.classList.add('loading');
      submitBtn.disabled = true;

      // Simulate API call (replace with actual fetch to your backend/Formspree/EmailJS)
      await new Promise(resolve => setTimeout(resolve, 1800));

      // Show success
      submitBtn.classList.remove('loading');
      submitBtn.disabled = false;
      form.style.display = 'none';
      formSuccess.classList.add('show');

      // Confetti burst
      launchConfetti();
    });
  }

  // ============================================================
  // 4. Reset Form
  // ============================================================
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      form.reset();
      if (charCount) charCount.textContent = '0/500';
      Object.values(fields).forEach(({ el, err }) => {
        if (el) el.classList.remove('error');
        if (err) err.textContent = '';
      });
      formSuccess.classList.remove('show');
      form.style.display = '';
    });
  }

  // ============================================================
  // 5. Input Focus Glow
  // ============================================================
  document.querySelectorAll('input, textarea, select').forEach(el => {
    el.addEventListener('focus', () => {
      el.closest('.form-group')?.querySelector('label')
        ?.style.setProperty('color', 'var(--clr-primary)');
    });
    el.addEventListener('blur', () => {
      el.closest('.form-group')?.querySelector('label')
        ?.style.setProperty('color', '');
    });
  });

  // ============================================================
  // 6. Live Clock in contact timezone
  // ============================================================
  const clockEl = document.createElement('div');
  clockEl.style.cssText = `
    font-family: var(--font-mono);
    font-size: 1.8rem;
    font-weight: 700;
    color: var(--clr-primary);
    letter-spacing: 0.04em;
    margin: 0.25rem 0 0.75rem;
  `;
  const tzRow = document.querySelector('.tz-row');
  if (tzRow) tzRow.parentElement.insertBefore(clockEl, tzRow);

  function updateClock() {
    const now = new Date();
    // Tashkent is UTC+5
    const options = {
      timeZone: 'Asia/Tashkent',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false
    };
    clockEl.textContent = now.toLocaleTimeString('en-US', options);
  }
  updateClock();
  setInterval(updateClock, 1000);

  // ============================================================
  // 7. Confetti Burst helper
  // ============================================================
  function launchConfetti() {
    const canvas = document.createElement('canvas');
    canvas.style.cssText = `
      position: fixed; inset: 0; width: 100vw; height: 100vh;
      pointer-events: none; z-index: 99999;
    `;
    document.body.appendChild(canvas);
    const ctx = canvas.getContext('2d');
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;

    const pieces = Array.from({ length: 100 }, () => ({
      x: canvas.width  / 2 + (Math.random() - 0.5) * 200,
      y: canvas.height / 2,
      r: Math.random() * 8 + 3,
      c: ['#8b5cf6','#06b6d4','#ec4899','#10b981','#f59e0b'][Math.floor(Math.random() * 5)],
      vx: (Math.random() - 0.5) * 12,
      vy: -(Math.random() * 14 + 4),
      gravity: 0.35,
      alpha: 1,
    }));

    function drawPieces() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = false;
      pieces.forEach(p => {
        p.x  += p.vx;
        p.y  += p.vy;
        p.vy += p.gravity;
        p.alpha -= 0.012;
        if (p.alpha > 0) {
          alive = true;
          ctx.globalAlpha = Math.max(0, p.alpha);
          ctx.fillStyle = p.c;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        }
      });
      ctx.globalAlpha = 1;
      if (alive) requestAnimationFrame(drawPieces);
      else canvas.remove();
    }
    requestAnimationFrame(drawPieces);
  }

  // ============================================================
  // 8. Shake keyframe injection
  // ============================================================
  if (!document.getElementById('shakeStyle')) {
    const s = document.createElement('style');
    s.id = 'shakeStyle';
    s.textContent = `
      @keyframes shakeInput {
        0%,100%{transform:translateX(0)}
        20%{transform:translateX(-6px)}
        40%{transform:translateX(6px)}
        60%{transform:translateX(-4px)}
        80%{transform:translateX(4px)}
      }
      .shake { animation: shakeInput 0.45s ease; border-color: #f87171 !important; }
    `;
    document.head.appendChild(s);
  }

  // ============================================================
  // 9. Scroll progress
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

  // Re-validate on language change (error messages update)
  document.addEventListener('langChanged', () => {
    Object.keys(fields).forEach(key => {
      const { el } = fields[key];
      if (el && el.classList.contains('error')) validateField(key);
    });
  });

});
