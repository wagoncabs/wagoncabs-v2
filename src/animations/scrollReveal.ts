import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const REVEAL_SELECTOR = '[data-reveal]';
const HIDDEN_START_STATE = { opacity: 0, y: 24 };

/** Elements marked with `data-reveal` fade up the first time they scroll into view. */
export function revealElementsOnScroll(): void {
  gsap.set(REVEAL_SELECTOR, HIDDEN_START_STATE);

  ScrollTrigger.batch(REVEAL_SELECTOR, {
    start: 'top 88%',
    once: true,
    onEnter: (revealedElements) => {
      gsap.to(revealedElements, {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power2.out',
        overwrite: true,
      });
    },
  });
}
