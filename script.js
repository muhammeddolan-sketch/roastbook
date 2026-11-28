// Hero: press the "Roasted" stamp once, when the plan is in view.
const hero = document.querySelector('.hero');
if (hero) {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) hero.classList.add('is-played');
  else {
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setTimeout(() => hero.classList.add('is-played'), 900); io.disconnect(); }
    }, { threshold: 0.4 });
    io.observe(hero);
  }
}

// Feature stack: show the pane's action once the last capture is reached.
const stack = document.querySelector('.stack');
const last = stack && stack.querySelector('.capture:last-child');
if (last) {
  new IntersectionObserver(([e]) => { if (e.isIntersecting) stack.classList.add('is-end'); }, { rootMargin: '0px 0px -30% 0px' }).observe(last);
}

// Roast-day switcher: tabs with arrow keys.
document.querySelectorAll('[data-switch]').forEach((sw) => {
  const tabs = [...sw.querySelectorAll('[role="tab"]')];
  const panels = tabs.map((t) => document.getElementById(t.getAttribute('aria-controls')));
  const select = (i, focus) => {
    tabs.forEach((t, j) => {
      const on = i === j;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      panels[j].hidden = !on;
    });
    if (focus) tabs[i].focus();
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => select(i, false));
    t.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { e.preventDefault(); select((i + 1) % tabs.length, true); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); select((i - 1 + tabs.length) % tabs.length, true); }
      if (e.key === 'Home') { e.preventDefault(); select(0, true); }
      if (e.key === 'End') { e.preventDefault(); select(tabs.length - 1, true); }
    });
  });
  select(0, false);
});

// Trial form: validates, and says plainly that nothing is sent (concept site).
document.querySelectorAll('form[data-endpoint]').forEach((form) => {
  const input = form.querySelector('input');
  const help = form.querySelector('[aria-live]');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const ok = input.checkValidity();
    input.toggleAttribute('aria-invalid', !ok);
    if (!ok) {
      input.setAttribute('aria-describedby', help.id);
      help.textContent = 'That address looks incomplete. Write it as name@example.com.';
      input.focus();
      return;
    }
    if (!form.dataset.endpoint) { help.textContent = 'Nothing was sent: Roastbook is a design concept.'; return; }
  });
});
