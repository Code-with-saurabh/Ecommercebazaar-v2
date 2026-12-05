import { useEffect, useRef, useState } from 'react';
import { gsap, ScrollTrigger } from '../lib/motion';

/**
 * Sticky header that hides on scroll-down and returns on scroll-up.
 * Pure GSAP + ScrollTrigger; no layout thrash (transform only).
 * Announces nothing to AT — the header stays in the DOM.
 */
function useHideOnScroll(selector = '.Header.sticky') {
  const hidden = useRef(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const header = document.querySelector(selector);
    if (!header) return undefined;

    let lastY = window.scrollY;
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        start: 0,
        end: 'max',
        onUpdate: self => {
          const y = self.scroll();
          const goingDown = y > lastY && y > 120;
          const goingUp = y < lastY;
          lastY = y;

          if (goingDown && !hidden.current) {
            hidden.current = true;
            gsap.to(header, { yPercent: -110, duration: 0.35, ease: 'power2.in', overwrite: true });
          } else if ((goingUp || y < 80) && hidden.current) {
            hidden.current = false;
            gsap.to(header, { yPercent: 0, duration: 0.4, ease: 'power2.out', overwrite: true });
          }
        },
      });
    });

    return () => {
      hidden.current = false;
      ctx.revert();
      gsap.set(header, { clearProps: 'transform' });
    };
  }, [selector]);
}

/** Stagger-fade cards/sections when their grid enters view. */
function useStaggerIn(selector, { trigger, delay = 0, stagger = 0.08 } = {}) {
  const ref = useRef(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const targets = root.querySelectorAll(selector);
    if (!targets.length) return undefined;

    const ctx = gsap.context(() => {
      gsap.from(targets, {
        y: 28,
        opacity: 0,
        duration: 0.7,
        delay,
        stagger,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: trigger || root,
          start: 'top 85%',
          once: true,
        },
      });
    }, ref);

    return () => ctx.revert();
  }, [selector, trigger, delay, stagger]);

  return ref;
}

/** Hero entrance: copy lines + plate rise on mount. */
function useHeroIntro() {
  const ref = useRef(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const root = ref.current;
    if (!root) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setReady(true);
      return undefined;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' }, onComplete: () => setReady(true) });
      tl.from(root.querySelectorAll('.wardrobe__copy > *'), {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.09,
      }).from(
        root.querySelector('.wardrobe-plate'),
        { y: 48, opacity: 0, duration: 1 },
        '-=0.55'
      );
    }, ref);

    return () => ctx.revert();
  }, []);

  return { ref, ready };
}

export { useHideOnScroll, useStaggerIn, useHeroIntro };
