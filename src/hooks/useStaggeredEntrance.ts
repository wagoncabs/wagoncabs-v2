import { useEffect, useRef, type RefObject } from 'react';
import gsap from 'gsap';

/**
 * Fades the children of `containerRef` in one by one whenever `changeKey` changes,
 * for example when a new set of vehicles appears after filtering.
 * The first render is skipped so the page does not animate on load.
 */
export function useStaggeredEntrance(containerRef: RefObject<HTMLElement | null>, changeKey: string): void {
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    const container = containerRef.current;
    if (!container) return;

    const motionPreferences = gsap.matchMedia();

    motionPreferences.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from(container.children, {
        opacity: 0,
        y: 16,
        duration: 0.4,
        stagger: 0.04,
        ease: 'power2.out',
        clearProps: 'opacity,transform',
      });
    });

    return () => motionPreferences.revert();
  }, [containerRef, changeKey]);
}
