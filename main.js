// Ironclad Auto Works (design concept): small progressive enhancements. Every section works without JavaScript.
(() => {
  document.documentElement.classList.add('js');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Header shadow once the page scrolls; the phone call bar appears after the hero.
  const header = document.querySelector('[data-header]');
  const bar = document.querySelector('.mobile-cta');
  const hero = document.querySelector('.hero');
  const onScroll = () => {
    header.classList.toggle('scrolled', window.scrollY > 8);
    if (bar && hero) bar.classList.toggle('show', window.scrollY > hero.offsetHeight * 0.6);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile menu.
  const toggle = document.querySelector('[data-menu-toggle]');
  const menu = document.getElementById('mobile-nav');
  const setMenu = (open) => { toggle.setAttribute('aria-expanded', String(open)); menu.hidden = !open; };
  toggle.addEventListener('click', () => setMenu(menu.hidden));
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !menu.hidden) { setMenu(false); toggle.focus(); } });

  // Reveal sections as they come into view.
  const items = document.querySelectorAll('.reveal');
  if (reduce || !('IntersectionObserver' in window)) items.forEach((el) => el.classList.add('in'));
  else {
    const io = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
    }), { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach((el, i) => { el.style.transitionDelay = `${Math.min(i % 4, 3) * 70}ms`; io.observe(el); });
  }

  // Demo actions: say plainly that nothing happens in a concept site.
  const toast = document.querySelector('.toast');
  let timer;
  const say = (text) => { toast.textContent = text; toast.hidden = false; clearTimeout(timer); timer = setTimeout(() => { toast.hidden = true; }, 3800); };
  document.querySelectorAll('[data-demo-action]').forEach((el) => el.addEventListener('click', (e) => {
    e.preventDefault();
    say('Demo only: on a real shop’s site this opens turn-by-turn directions.');
  }));
  // The demo phone number is fictional (555-01xx): explain instead of dialing on desktop and phone alike.
  document.querySelectorAll('a[href^="tel:+1555"]').forEach((el) => el.addEventListener('click', (e) => {
    e.preventDefault();
    say('Demo only: on a real shop’s site this button calls the shop with one tap.');
  }));
  document.querySelectorAll('a[href^="mailto:"]').forEach((el) => el.addEventListener('click', (e) => {
    e.preventDefault();
    say('Demo only: this email address is fictional.');
  }));

  // Estimate form: validates like a real one, sends nothing.
  const form = document.querySelector('[data-demo-form]');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let first = null;
    form.querySelectorAll('[required]').forEach((f) => {
      const bad = !f.value.trim();
      f.setAttribute('aria-invalid', String(bad));
      if (bad && !first) first = f;
    });
    if (first) { first.focus(); return; }
    const done = form.querySelector('.form-done');
    const name = form.elements.name.value.trim().split(' ')[0];
    done.textContent = `Thanks, ${name}. On a real shop’s site, this request would go straight to the service desk and you’d get a call back. This is a demo, so nothing was sent.`;
    done.hidden = false;
    form.querySelector('button[type="submit"]').disabled = true;
  });
})();
