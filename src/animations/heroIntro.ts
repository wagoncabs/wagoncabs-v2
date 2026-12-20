import gsap from 'gsap';

const HERO_INTRO_SELECTOR = '[data-hero-intro]';

/** Fades the hero content in one piece after another, top to bottom. */
export function playHeroIntro(): void {
  gsap.from(HERO_INTRO_SELECTOR, {
    opacity: 0,
    y: 24,
    duration: 0.7,
    stagger: 0.12,
    ease: 'power2.out',
  });
}
