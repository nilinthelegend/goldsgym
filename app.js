/**
 * Gold's Gym Nepal - Premium Web Experience JS
 * Handles navigation drawers, FAQ accordion heights, trainer touch overlays, and GSAP ScrollTrigger animations.
 */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Lucide Icons
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }

  // --- 1. Sticky Navigation Scroll Effect ---
  const header = document.querySelector('.main-header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // --- 2. Mobile Burger Drawer Navigation ---
  const menuToggle = document.querySelector('.mobile-menu-toggle');
  const mobileDrawer = document.getElementById('mobile-nav');
  const burgerIcon = document.querySelector('.burger-icon');
  const closeIcon = document.querySelector('.close-icon');

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', () => {
      const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
      
      // Toggle state
      menuToggle.setAttribute('aria-expanded', !isExpanded);
      mobileDrawer.setAttribute('aria-hidden', isExpanded);
      mobileDrawer.classList.toggle('active');

      // Swap icons
      if (burgerIcon && closeIcon) {
        burgerIcon.classList.toggle('hidden');
        closeIcon.classList.toggle('hidden');
      }
    });

    // Close drawer on clicking menu items
    const mobileLinks = mobileDrawer.querySelectorAll('a');
    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        menuToggle.setAttribute('aria-expanded', 'false');
        mobileDrawer.setAttribute('aria-hidden', 'true');
        mobileDrawer.classList.remove('active');
        if (burgerIcon && closeIcon) {
          burgerIcon.classList.remove('hidden');
          closeIcon.classList.add('hidden');
        }
      });
    });
  }

  // --- 3. FAQ Accordion JS (Explicit max-height control) ---
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const button = item.querySelector('.faq-question button');
    const answer = item.querySelector('.faq-answer');

    if (button && answer) {
      button.addEventListener('click', () => {
        const isActive = item.classList.contains('active');

        // Collapse all other active items first for premium accordion behavior
        faqItems.forEach(otherItem => {
          if (otherItem !== item && otherItem.classList.contains('active')) {
            otherItem.classList.remove('active');
            const otherBtn = otherItem.querySelector('.faq-question button');
            const otherAns = otherItem.querySelector('.faq-answer');
            if (otherBtn && otherAns) {
              otherBtn.setAttribute('aria-expanded', 'false');
              otherAns.setAttribute('aria-hidden', 'true');
              otherAns.style.maxHeight = '0px';
            }
          }
        });

        // Toggle current item
        if (!isActive) {
          item.classList.add('active');
          button.setAttribute('aria-expanded', 'true');
          answer.setAttribute('aria-hidden', 'false');
          // Set explicit pixel max-height matching scrollHeight
          answer.style.maxHeight = answer.scrollHeight + 'px';
        } else {
          item.classList.remove('active');
          button.setAttribute('aria-expanded', 'false');
          answer.setAttribute('aria-hidden', 'true');
          answer.style.maxHeight = '0px';
        }
      });
    }
  });

  // --- 4. Trainer Portrait Touch/Mobile Active Toggle ---
  const trainerCards = document.querySelectorAll('.trainer-card');
  trainerCards.forEach(card => {
    // Click / Touch listener
    card.addEventListener('click', (e) => {
      // Check if user is on a touch device
      const isTouch = window.matchMedia('(hover: none)').matches;
      if (isTouch) {
        const isActive = card.classList.contains('active');

        // Close other trainer cards
        trainerCards.forEach(c => {
          if (c !== card) c.classList.remove('active');
        });

        // Toggle this card
        if (!isActive) {
          card.classList.add('active');
        } else {
          card.classList.remove('active');
        }
      }
    });

    // Support keyboard trigger (Enter/Space on active outline focus)
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        const isActive = card.classList.contains('active');
        trainerCards.forEach(c => c.classList.remove('active'));
        if (!isActive) card.classList.add('active');
      }
    });
  });

  // --- 5. Mock Free Trial Submit Action ---
  const trialForm = document.querySelector('.trial-form');
  if (trialForm) {
    trialForm.addEventListener('submit', (e) => {
      e.preventDefault();
      alert("Registration Successful! Our guest service team will contact you shortly to activate your Free Trial.");
      trialForm.reset();
    });
  }

  // --- 6. GSAP & ScrollTrigger Animations (Reduced-Motion Compliant) ---
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!prefersReducedMotion && typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    const initAnimations = () => {
      gsap.registerPlugin(ScrollTrigger);

      // Hero Section Load Animations
      const heroTl = gsap.timeline();
      heroTl.from('.hero-text-content .brand-badge', {
        opacity: 0,
        y: -20,
        duration: 0.6,
        ease: 'power3.out'
      })
      .from('.hero-text-content h1', {
        opacity: 0,
        y: 30,
        duration: 0.8,
        ease: 'power3.out'
      }, '-=0.4')
      .from('.hero-text-content p, .hero-text-content .hero-actions', {
        opacity: 0,
        y: 20,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out'
      }, '-=0.5')
      .from('.hero-media-content', {
        opacity: 0,
        x: 50,
        duration: 1,
        ease: 'power3.out'
      }, '-=0.8');

      // Services Section Entry Stagger
      gsap.fromTo('.service-card', 
        { opacity: 0, y: 50 },
        {
          scrollTrigger: {
            trigger: '.services-section',
            start: 'top 80%',
            toggleActions: 'play none none none'
          },
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power2.out'
        }
      );

      // Franchise Details slide in
      gsap.fromTo('.franchise-content > *',
        { opacity: 0, x: -40 },
        {
          scrollTrigger: {
            trigger: '.franchise-section',
            start: 'top 75%',
            toggleActions: 'play none none none'
          },
          opacity: 1,
          x: 0,
          duration: 0.8,
          stagger: 0.2,
          ease: 'power2.out'
        }
      );

      // Why Choose Grid Stagger
      gsap.fromTo('.feature-card',
        { opacity: 0, y: 40 },
        {
          scrollTrigger: {
            trigger: '.why-choose-section',
            start: 'top 80%',
            toggleActions: 'play none none none'
          },
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.12,
          ease: 'power2.out'
        }
      );

      // Testimonial Cards Stagger
      gsap.fromTo('.testimonial-card',
        { opacity: 0, y: 40 },
        {
          scrollTrigger: {
            trigger: '.testimonials-section',
            start: 'top 80%',
            toggleActions: 'play none none none'
          },
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power2.out'
        }
      );

      // Trainer Portrait Stagger
      gsap.fromTo('.trainer-card',
        { opacity: 0, y: 60 },
        {
          scrollTrigger: {
            trigger: '.trainers-section',
            start: 'top 80%',
            toggleActions: 'play none none none'
          },
          opacity: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.12,
          ease: 'power3.out'
        }
      );

      // Blog Cards Stagger
      gsap.fromTo('.blog-card',
        { opacity: 0, y: 50 },
        {
          scrollTrigger: {
            trigger: '.blog-section',
            start: 'top 80%',
            toggleActions: 'play none none none'
          },
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power2.out'
        }
      );

      // Final refresh check
      ScrollTrigger.refresh();
    };

    if (document.readyState === 'complete') {
      initAnimations();
    } else {
      window.addEventListener('load', initAnimations);
    }
  }
});
