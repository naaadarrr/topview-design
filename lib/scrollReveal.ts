const REVEAL_SELECTOR = 'section, .stage, .lock-rule-section';

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const isRevealTarget = (el: HTMLElement) => {
  if (el.closest('.stage .stage')) return false;
  const parentTarget = el.parentElement?.closest(REVEAL_SELECTOR);
  return !parentTarget;
};

export const bindScrollReveal = (root: HTMLElement) => {
  const seen = new WeakSet<HTMLElement>();

  const revealNow = (el: HTMLElement) => {
    el.classList.add('scroll-reveal', 'is-revealed');
    el.style.willChange = '';
  };

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const el = entry.target as HTMLElement;
        el.classList.add('is-revealed');
        el.style.willChange = '';
        observer.unobserve(el);
      }
    },
    { root, threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
  );

  const consider = (el: HTMLElement) => {
    if (seen.has(el) || !isRevealTarget(el)) return;
    seen.add(el);
    if (reducedMotion()) {
      revealNow(el);
      return;
    }
    const rootBox = root.getBoundingClientRect();
    const box = el.getBoundingClientRect();
    const belowFold = box.top > rootBox.bottom - 40;
    if (!belowFold) {
      revealNow(el);
      return;
    }
    el.classList.add('scroll-reveal');
    el.style.willChange = 'transform, opacity';
    observer.observe(el);
  };

  const scan = () => {
    root.querySelectorAll<HTMLElement>(REVEAL_SELECTOR).forEach(consider);
  };

  scan();
  const mutations = new MutationObserver(scan);
  mutations.observe(root, { childList: true, subtree: true });

  const media = window.matchMedia('(prefers-reduced-motion: reduce)');
  const onMotion = () => {
    if (!media.matches) return;
    root.querySelectorAll<HTMLElement>('.scroll-reveal').forEach(revealNow);
  };
  media.addEventListener('change', onMotion);

  return () => {
    mutations.disconnect();
    observer.disconnect();
    media.removeEventListener('change', onMotion);
  };
};
