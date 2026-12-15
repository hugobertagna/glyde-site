/* Glyde — site : petites interactions, sans dépendance */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  // Barre de navigation : fond en verre dès qu'on défile.
  const nav = $('.nav');
  const onScroll = () => nav && nav.classList.toggle('scrolled', window.scrollY > 8);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Apparition douce des blocs au défilement.
  const io = 'IntersectionObserver' in window ? new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold: 0.12 }) : null;
  $$('.reveal').forEach((el) => (io ? io.observe(el) : el.classList.add('in')));

  // Visite guidée : onglets qui changent la capture.
  $$('[data-tour]').forEach((tour) => {
    const img = $('img', tour), cap = $('.tour-cap', tour);
    $$('.tour-tabs button', tour).forEach((b) => b.addEventListener('click', () => {
      $$('.tour-tabs button', tour).forEach((x) => x.classList.toggle('on', x === b));
      img.style.opacity = 0;
      setTimeout(() => { img.src = b.dataset.src; img.alt = b.textContent; cap.textContent = b.dataset.cap; img.style.opacity = 1; }, 180);
    }));
  });

  // Blocs de code : onglets de langage et bouton Copier.
  $$('.code').forEach((box) => {
    const tabs = $$('.code-h [data-lang]', box), pres = $$('pre[data-lang]', box);
    tabs.forEach((t) => t.addEventListener('click', () => {
      const lang = t.dataset.lang;
      // Toutes les boîtes de la page suivent le même langage, comme chez Stripe.
      $$('.code').forEach((b2) => {
        $$('.code-h [data-lang]', b2).forEach((x) => x.classList.toggle('on', x.dataset.lang === lang));
        $$('pre[data-lang]', b2).forEach((p) => { p.hidden = p.dataset.lang !== lang; });
      });
    }));
    const copy = $('.copy', box);
    if (copy) copy.addEventListener('click', async () => {
      const pre = pres.find((p) => !p.hidden) || $('pre', box);
      try { await navigator.clipboard.writeText(pre.innerText); copy.textContent = 'Copié ✓'; } catch { copy.textContent = 'Copie impossible'; }
      setTimeout(() => { copy.textContent = 'Copier'; }, 1600);
    });
  });

  // Documentation : le menu suit la section affichée.
  const links = $$('.docs-nav a[href^="#"]');
  if (links.length && 'IntersectionObserver' in window) {
    const map = new Map(links.map((a) => [a.getAttribute('href').slice(1), a]));
    const spy = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { links.forEach((a) => a.classList.remove('on')); const a = map.get(e.target.id); if (a) a.classList.add('on'); }
    }), { rootMargin: '-20% 0px -70% 0px' });
    map.forEach((_, id) => { const el = document.getElementById(id); if (el) spy.observe(el); });
  }
})();
