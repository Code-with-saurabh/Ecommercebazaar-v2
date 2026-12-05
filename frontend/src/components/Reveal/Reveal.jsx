import { useEffect, useRef } from 'react';
import PropTypes from 'prop-types';
import { gsap, ScrollTrigger } from '../../lib/motion';

/**
 * GSAP scroll-reveal wrapper. Children fade/slide in once when they enter
 * the viewport. Respects prefers-reduced-motion (renders static).
 *
 *   <Reveal><section>…</section></Reveal>
 *   <Reveal delay={0.15} y={40}>…</Reveal>
 */
function Reveal({ children, className, delay = 0, y = 36, duration = 0.85, once = true, ...rest }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const ctx = gsap.context(() => {
      gsap.from(el, {
        y,
        opacity: 0,
        duration,
        delay,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 88%',
          once,
        },
      });
    }, ref);

    return () => {
      ctx.revert();
      ScrollTrigger.refresh();
    };
  }, [delay, y, duration, once]);

  return (
    <div ref={ref} className={className} {...rest}>
      {children}
    </div>
  );
}

Reveal.propTypes = {
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
  delay: PropTypes.number,
  y: PropTypes.number,
  duration: PropTypes.number,
  once: PropTypes.bool,
};

export default Reveal;
