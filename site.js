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
})();
