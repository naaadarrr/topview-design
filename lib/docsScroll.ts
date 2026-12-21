import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

let lenis: Lenis | null = null;
let wrapperEl: HTMLElement | null = null;

const reducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const nestedScrollable = (node: HTMLElement, wrapper: HTMLElement) => {
  let el: HTMLElement | null = node;
  while (el && el !== wrapper) {
    if (el.hasAttribute('data-lenis-prevent')) return true;
    const style = getComputedStyle(el);
    const scrollY =
      (style.overflowY === 'auto' || style.overflowY === 'scroll') && el.scrollHeight > el.clientHeight + 1;
    const scrollX =
      (style.overflowX === 'auto' || style.overflowX === 'scroll') && el.scrollWidth > el.clientWidth + 1;
    if (scrollY || scrollX) return true;
    el = el.parentElement;
  }
  return false;
};

const headerOffset = (wrapper: HTMLElement) => {
  const header = document.querySelector<HTMLElement>('.site-header');
  if (!header) return 0;
  const overlap = header.getBoundingClientRect().bottom - wrapper.getBoundingClientRect().top;
  return Math.max(0, Math.round(overlap + 8));
};

export const bindDocsScroll = (wrapper: HTMLElement) => {
  wrapperEl = wrapper;
  const content = wrapper.firstElementChild;
  if (!(content instanceof HTMLElement)) return () => undefined;

  const media = window.matchMedia('(prefers-reduced-motion: reduce)');

  const start = () => {
    lenis?.destroy();
    lenis = null;
    if (media.matches) return;
    lenis = new Lenis({
      wrapper,
      content,
      eventsTarget: wrapper,
      autoRaf: true,
      lerp: 0.11,
      smoothWheel: true,
      wheelMultiplier: 1,
      syncTouch: false,
      allowNestedScroll: true,
      respectReducedMotion: true,
      prevent: (node) => nestedScrollable(node, wrapper),
    });
  };

  start();
  const onMotionChange = () => start();
  media.addEventListener('change', onMotionChange);

  return () => {
    media.removeEventListener('change', onMotionChange);
    lenis?.destroy();
    lenis = null;
    if (wrapperEl === wrapper) wrapperEl = null;
  };
};

export const scrollDocsTo = (top: number, immediate = false) => {
  const wrapper = wrapperEl;
  if (!wrapper) return;
  const next = Math.max(0, top);
  if (!lenis || immediate || reducedMotion()) {
    wrapper.scrollTop = next;
    lenis?.scrollTo(next, { immediate: true });
    return;
  }
  lenis.scrollTo(next, { duration: 0.9, easing: easeOutCubic });
};

const targetScrollTop = (wrapper: HTMLElement, target: HTMLElement) =>
  target.getBoundingClientRect().top - wrapper.getBoundingClientRect().top + wrapper.scrollTop - headerOffset(wrapper);

export const scrollDocsToElement = (target: HTMLElement) => {
  const wrapper = wrapperEl ?? target.closest<HTMLElement>('.site-docs');
  if (!wrapper) return;

  const run = () => {
    lenis?.resize();
    scrollDocsTo(targetScrollTop(wrapper, target));
  };

  const settle = () => {
    run();
    window.setTimeout(() => {
      if (!target.isConnected) return;
      const delta = Math.abs(target.getBoundingClientRect().top - (document.querySelector('.site-header')?.getBoundingClientRect().bottom ?? 0) - 8);
      if (delta > 24) run();
    }, 980);
  };

  if (document.fonts?.status !== 'loaded') {
    document.fonts.ready.then(settle).catch(settle);
    return;
  }
  settle();
};
