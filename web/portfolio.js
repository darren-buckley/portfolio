(() => {
  const menu = document.querySelector('.project-menu');
  const tabs = [...document.querySelectorAll('.project-tab')];
  const cases = tabs.map(tab => document.getElementById(tab.getAttribute('aria-controls')));
  const desktop = window.matchMedia('(min-width:781px)');
  let selected = 0;
  const fitPreview = element => {
    if (element.clientWidth) element.style.setProperty('--scale', (element.clientWidth / 1200).toString());
  };
  const previews = [...document.querySelectorAll('.scaled-site')];
  const fitAll = () => previews.forEach(fitPreview);
  if ('ResizeObserver' in window) {
    const observer = new ResizeObserver(entries => entries.forEach(entry => fitPreview(entry.target)));
    previews.forEach(el => observer.observe(el));
  } else {
    window.addEventListener('resize', fitAll, {passive:true});
  }
  function render() {
    menu.hidden = !desktop.matches;
    cases.forEach((panel, i) => {
      panel.hidden = desktop.matches && selected !== i;
      if (desktop.matches) {
        panel.setAttribute('role', 'tabpanel');
        panel.setAttribute('aria-labelledby', tabs[i].id);
      } else {
        panel.removeAttribute('role');
        panel.removeAttribute('aria-labelledby');
      }
      tabs[i].setAttribute('aria-selected', String(i === selected));
      tabs[i].tabIndex = i === selected ? 0 : -1;
    });
    requestAnimationFrame(fitAll);
  }
  function choose(i, focus = false) {
    const next = (i + tabs.length) % tabs.length;
    if (next === selected) { if (focus) tabs[selected].focus(); return; }
    cases.forEach(panel => panel.classList.remove('panel-changed'));
    selected = next;
    render();
    const panel = cases[selected];
    panel.classList.add('panel-changed');
    if (focus) tabs[selected].focus();
  }
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => choose(index));
    tab.addEventListener('keydown', event => {
      const steps = {ArrowDown:1, ArrowRight:1, ArrowUp:-1, ArrowLeft:-1};
      if (event.key in steps) {
        event.preventDefault();
        choose(index + steps[event.key], true);
      } else if (event.key === 'Home' || event.key === 'End') {
        event.preventDefault();
        choose(event.key === 'Home' ? 0 : tabs.length-1, true);
      }
    });
  });
  desktop.addEventListener('change', render);
  render();
  window.addEventListener('load', fitAll, {once:true});
})();


// Progressive enhancement: reveal each section once as it becomes visible,
// with a desktop-only pointer response and no motion when the viewer opts out.
(() => {
  const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
  const pointerPreference = window.matchMedia('(hover: hover) and (pointer: fine)');
  const items = [...document.querySelectorAll('.portrait, .section-intro, .project-menu, .case .preview, .case-heading, .case-detail, .case-tags, .about-layout > div, .contact-inner > div')];
  const root = document.documentElement;
  const progress = document.querySelector('.reading-progress span');
  const portrait = document.querySelector('.portrait-art');
  let observer, frameId = 0, tiltId = 0, enabled = false;

  function reveal(el) {
    el.classList.remove('reveal-pending');
    el.classList.add('reveal-active');
    observer?.unobserve(el);
  }

  function trackScroll() {
    if (frameId || !enabled) return;
    frameId = requestAnimationFrame(() => {
      frameId = 0;
      const range = root.scrollHeight - window.innerHeight;
      const value = range > 0 ? Math.min(1, Math.max(0, window.scrollY / range)) : 0;
      progress.style.transform = 'scaleX(' + value + ')';
    });
  }

  function enableOrDisable() {
    enabled = !motionPreference.matches;
    root.classList.toggle('motion-enabled', enabled);
    observer?.disconnect();
    items.forEach(el => el.classList.remove('reveal-pending', 'reveal-active'));
    if (!enabled) { resetTilt(); return; }
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(entries => {
        entries.forEach(entry => { if (entry.isIntersecting) reveal(entry.target); });
      }, {rootMargin:'0px 0px -4% 0px', threshold:0.08});
      items.forEach(el => { el.classList.add('reveal-pending'); observer.observe(el); });
    }
    trackScroll();
  }

  function resetTilt() {
    cancelAnimationFrame(tiltId);
    tiltId = 0;
    if (!portrait) return;
    portrait.style.setProperty('--rx', '0deg');
    portrait.style.setProperty('--ry', '0deg');
    portrait.style.setProperty('--light-x', '50%');
    portrait.style.setProperty('--light-y', '45%');
  }

  portrait?.addEventListener('pointermove', event => {
    if (!enabled || !pointerPreference.matches) return;
    const r = portrait.getBoundingClientRect();
    const x = Math.min(1, Math.max(0, (event.clientX-r.left)/r.width));
    const y = Math.min(1, Math.max(0, (event.clientY-r.top)/r.height));
    cancelAnimationFrame(tiltId);
    tiltId = requestAnimationFrame(() => {
      portrait.style.setProperty('--rx', ((.5-y)*7).toFixed(2) + 'deg');
      portrait.style.setProperty('--ry', ((x-.5)*7).toFixed(2) + 'deg');
      portrait.style.setProperty('--light-x', (x*100).toFixed(1) + '%');
      portrait.style.setProperty('--light-y', (y*100).toFixed(1) + '%');
    });
  }, {passive:true});
  portrait?.addEventListener('pointerleave', resetTilt);
  document.addEventListener('focusin', event => {
    if (!enabled) return;
    items.forEach(el => { if (el.contains(event.target) && el.classList.contains('reveal-pending')) reveal(el); });
  });
  window.addEventListener('scroll', trackScroll, {passive:true});
  window.addEventListener('resize', trackScroll, {passive:true});
  motionPreference.addEventListener('change', enableOrDisable);
  enableOrDisable();
})();
