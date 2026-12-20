import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function initAnimations() {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion) {
    // If user prefers reduced motion, make all reveal elements immediately visible
    gsap.set('.reveal-elem, .reveal-card, .site-header', { opacity: 1, y: 0, x: 0, scale: 1 });
    return;
  }

  // 1. Initial Page Load - Header & Hero Sequence
  const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });

  heroTl.from('.site-header', {
    y: -30,
    opacity: 0,
    duration: 0.8,
  });

  heroTl.from('.hero-badge', {
    opacity: 0,
    y: 20,
    duration: 0.7,
  }, '-=0.4');

  heroTl.from('.hero-title', {
    opacity: 0,
    y: 35,
    duration: 0.9,
  }, '-=0.4');

  heroTl.from('.hero-lead', {
    opacity: 0,
    y: 25,
    duration: 0.8,
  }, '-=0.5');

  heroTl.from('.hero-actions .hero-btn', {
    opacity: 0,
    y: 20,
    stagger: 0.15,
    duration: 0.7,
  }, '-=0.5');

  heroTl.from('.hero-meta', {
    opacity: 0,
    y: 15,
    duration: 0.7,
  }, '-=0.4');

  heroTl.from('.media-card-wrapper', {
    opacity: 0,
    scale: 0.94,
    y: 30,
    duration: 1.1,
  }, '-=0.9');

  heroTl.from('.media-badge-floating', {
    opacity: 0,
    x: -25,
    duration: 0.8,
    ease: 'back.out(1.7)',
  }, '-=0.4');

  heroTl.from('.hero-scroll-indicator', {
    opacity: 0,
    y: 15,
    duration: 0.8,
  }, '-=0.3');

  // 2. Subtle Parallax on Hero Background
  gsap.to('.hero-bg-image', {
    yPercent: 18,
    ease: 'none',
    scrollTrigger: {
      trigger: '.hero-section',
      start: 'top top',
      end: 'bottom top',
      scrub: true,
    },
  });

  // 3. Floating animation on badge
  gsap.to('.media-badge-floating', {
    y: -8,
    duration: 2.8,
    repeat: -1,
    yoyo: true,
    ease: 'sine.inOut',
  });

  // 4. Section Headers & Generic Reveal Elements
  const sectionHeaders = document.querySelectorAll('.section-header, .block-header');
  sectionHeaders.forEach((header) => {
    gsap.from(header, {
      opacity: 0,
      y: 40,
      duration: 0.9,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: header,
        start: 'top 85%',
        toggleActions: 'play none none none',
      },
    });
  });

  // 5. Ensembles Staggered Cards Reveal
  const ensembleCards = document.querySelectorAll('.ensembles-grid .ensemble-card');
  if (ensembleCards.length) {
    gsap.from(ensembleCards, {
      opacity: 0,
      y: 50,
      duration: 0.85,
      stagger: 0.15,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: '.ensembles-grid',
        start: 'top 82%',
        toggleActions: 'play none none none',
      },
    });
  }

  // 5b. Live Performances Staggered Cards Reveal
  const performanceCards = document.querySelectorAll('.performances-grid .performance-card');
  if (performanceCards.length) {
    gsap.from(performanceCards, {
      opacity: 0,
      y: 45,
      duration: 0.85,
      stagger: 0.15,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: '.performances-grid',
        start: 'top 82%',
        toggleActions: 'play none none none',
      },
    });
  }

  // 6. Director Bio - Parallax Overlap Effect
  const directorMedia = document.querySelector('.director-media-col');
  const directorText = document.querySelector('.director-text-col');

  if (directorMedia && directorText) {
    gsap.from('.main-portrait-frame', {
      opacity: 0,
      x: -40,
      duration: 1,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: directorMedia,
        start: 'top 80%',
      },
    });

    gsap.from('.secondary-portrait-frame', {
      opacity: 0,
      y: 40,
      duration: 1,
      delay: 0.25,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: directorMedia,
        start: 'top 80%',
      },
    });

    gsap.from('.experience-card', {
      opacity: 0,
      scale: 0.8,
      duration: 0.7,
      delay: 0.45,
      ease: 'back.out(1.5)',
      scrollTrigger: {
        trigger: directorMedia,
        start: 'top 80%',
      },
    });

    gsap.from(directorText, {
      opacity: 0,
      x: 35,
      duration: 0.9,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: directorText,
        start: 'top 80%',
      },
    });
  }

  // 7. Youth Orchestra Section
  const syoVideo = document.querySelector('.syo-video-col');
  const syoContent = document.querySelector('.syo-content-col');

  if (syoVideo && syoContent) {
    gsap.from(syoVideo, {
      opacity: 0,
      x: -40,
      duration: 0.9,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: syoVideo,
        start: 'top 80%',
      },
    });

    gsap.from(syoContent, {
      opacity: 0,
      x: 40,
      duration: 0.9,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: syoContent,
        start: 'top 80%',
      },
    });
  }

  // Pillars Stagger
  const pillarCards = document.querySelectorAll('.pillars-grid .pillar-card');
  if (pillarCards.length) {
    gsap.from(pillarCards, {
      opacity: 0,
      y: 35,
      duration: 0.75,
      stagger: 0.12,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: '.pillars-grid',
        start: 'top 85%',
      },
    });
  }

  // 8. Upcoming & Past Events
  const upcomingCards = document.querySelectorAll('.upcoming-grid .upcoming-card');
  if (upcomingCards.length) {
    gsap.from(upcomingCards, {
      opacity: 0,
      scale: 0.96,
      y: 30,
      duration: 0.8,
      stagger: 0.16,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: '.upcoming-grid',
        start: 'top 82%',
      },
    });
  }

  const pastCards = document.querySelectorAll('.past-grid .past-card');
  if (pastCards.length) {
    gsap.from(pastCards, {
      opacity: 0,
      y: 30,
      duration: 0.65,
      stagger: 0.1,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: '.past-grid',
        start: 'top 85%',
      },
    });
  }

  // 9. Contact Section
  const contactInfo = document.querySelector('.contact-info-col');
  const contactForm = document.querySelector('.contact-form-col');

  if (contactInfo && contactForm) {
    gsap.from(contactInfo, {
      opacity: 0,
      x: -30,
      duration: 0.85,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: contactInfo,
        start: 'top 80%',
      },
    });

    gsap.from(contactForm, {
      opacity: 0,
      x: 30,
      duration: 0.85,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: contactForm,
        start: 'top 80%',
      },
    });
  }
}

// Automatically initialize when the DOM is ready
if (typeof window !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => initAnimations());
  } else {
    initAnimations();
  }
}
