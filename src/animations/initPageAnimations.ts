import gsap from 'gsap';
import { playHeroIntro } from './heroIntro';
import { revealElementsOnScroll } from './scrollReveal';

/**
 * Starts every page animation. Nothing moves for visitors who have asked their
 * system to reduce motion; they just see the finished page.
 */
export function initPageAnimations(): void {
  const motionPreferences = gsap.matchMedia();

  motionPreferences.add('(prefers-reduced-motion: no-preference)', () => {
    playHeroIntro();
    revealElementsOnScroll();
  });
}
