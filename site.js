/* TenderBandhu shared UI interactions */
(() => {
  /* Scroll reveal */
  const els = document.querySelectorAll('.rv');
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    }), { rootMargin: '0px 0px -8% 0px' });
    els.forEach(el => io.observe(el));
  } else {
    els.forEach(el => el.classList.add('in'));
  }

  /* Mobile menu toggle */
  const header = document.querySelector('header.top');
  const btn = document.querySelector('.menu-btn');
  const nav = document.querySelector('header.top .nav');
  if (header && btn && nav) {
    const closeMenu = () => {
      header.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
    };
    btn.addEventListener('click', () => {
      const open = header.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(open));
    });
    nav.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && header.classList.contains('open')) closeMenu();
    });
    document.addEventListener('click', e => {
      if (header.classList.contains('open') && !header.contains(e.target)) closeMenu();
    });
  }

  /* Close the More menu after a choice or a click outside */
  document.querySelectorAll('.nav .more').forEach(d => {
    d.querySelectorAll('a').forEach(a => a.addEventListener('click', () => d.removeAttribute('open')));
    document.addEventListener('click', e => { if (d.open && !d.contains(e.target)) d.removeAttribute('open'); });
  });

  /* Show compact floating WhatsApp button only after scrolling past the hero */
  const waFloat = document.querySelector('.wa-float');
  if (waFloat) {
    const onScroll = () => {
      waFloat.classList.toggle('show', window.scrollY > 340);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* Google Ads conversion + GA4 enquiry measurement.
     Fires on tap/submit only; never blocks or delays navigation,
     and silently does nothing if gtag is blocked. */
  const track = (sendTo, gaEvent) => {
    if (typeof window.gtag !== 'function') return;
    window.gtag('event', 'conversion', { send_to: sendTo });
    window.gtag('event', gaEvent);
  };
  document.addEventListener('click', e => {
    const a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    const href = a.getAttribute('href') || '';
    if (/^https?:\/\/wa\.me\//i.test(href) ||
        (/^https?:\/\/(www\.)?whatsapp\.com\//i.test(href) && !/whatsapp\.com\/channel/i.test(href))) {
      track('AW-18624523300/icAKCOWS2tAdEKTY7rBF', 'whatsapp_click');
    } else if (/^tel:/i.test(href)) {
      track('AW-18624523300/qrL_CJ664tAdEKTY7rBF', 'call_click');
    }
  });
  const waForm = document.getElementById('waform');
  if (waForm) {
    waForm.addEventListener('submit', () => {
      track('AW-18624523300/oh7ZCKG64tAdEKTY7rBF', 'generate_lead');
    });
  }
})();
