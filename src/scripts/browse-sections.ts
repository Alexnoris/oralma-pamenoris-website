const navigation = document.querySelector<HTMLElement>('.site-nav');

if (navigation) {
  const links = [...navigation.querySelectorAll<HTMLAnchorElement>('a')];
  const sections = links.map((link) => document.getElementById(link.hash.slice(1)));
  const page = document.documentElement;
  let framePending = false;
  let current = -1;

  function highlightSection() {
    framePending = false;
    const marker = Math.min(230, window.innerHeight * 0.4);
    let next = sections.findLastIndex((section) => section && section.getBoundingClientRect().top <= marker);

    if (window.scrollY > 0 && window.scrollY + window.innerHeight >= page.scrollHeight - 2) {
      next = links.length - 1;
    }

    if (next === current) return;
    links[current]?.removeAttribute('aria-current');
    links[next]?.setAttribute('aria-current', 'location');
    current = next;
  }

  function scheduleUpdate() {
    if (framePending) return;
    framePending = true;
    window.requestAnimationFrame(highlightSection);
  }

  highlightSection();
  window.addEventListener('scroll', scheduleUpdate, { passive: true });
  window.addEventListener('resize', scheduleUpdate);
  window.addEventListener('pageshow', scheduleUpdate);
}

const motion = window.matchMedia('(prefers-reduced-motion: reduce)');

if (!motion.matches && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('has-entered');
      observer.unobserve(entry.target);
    }
  }, { rootMargin: '0px 0px -7% 0px', threshold: 0.12 });

  document.querySelectorAll('[data-reveal]').forEach((element) => {
    if (element.getBoundingClientRect().top >= window.innerHeight) observer.observe(element);
  });
}
