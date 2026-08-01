/* ==========================================================================
   Psic. Myriam Xochitl Arroyo Nava - Interactive Web Logic & Complete GSAP
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // --- 1. Current Year in Footer ---
    const yearSpan = document.getElementById('year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    // --- 2. Navbar Scroll Behavior ---
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // --- 3. Mobile Hamburger Menu Toggle ---
    const hamburgerBtn = document.getElementById('hamburgerBtn');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (hamburgerBtn && navMenu) {
        hamburgerBtn.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            hamburgerBtn.classList.toggle('active');
        });

        // Close menu when link is clicked
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                hamburgerBtn.classList.remove('active');
            });
        });
    }

    // --- 4. Active Nav Link on Scroll ---
    const sections = document.querySelectorAll('section[id]');

    function highlightNavOnScroll() {
        const scrollY = window.pageYOffset;

        sections.forEach(current => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - 120;
            const sectionId = current.getAttribute('id');

            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                document.querySelectorAll('.nav-link').forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', highlightNavOnScroll);

    // --- 5. Full Site GSAP & ScrollTrigger Animations (All Sections Verified) ---
    function initGSAPAnimations() {
        if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

        gsap.registerPlugin(ScrollTrigger);

        // --- 5.1 Header Nav Animation ---
        gsap.from('.gsap-nav-animate', { y: -40, opacity: 0, duration: 1, ease: 'power2.out' });

        // --- 5.2 Hero Section Timeline ---
        const heroTl = gsap.timeline({ defaults: { ease: 'power3.out', duration: 1 } });

        heroTl.from('.hero-main-h1', { y: -20, opacity: 0, delay: 0.2 })
              .from('.hero-subtitle-heading', { y: 30, opacity: 0 }, '-=0.6')
              .from('.hero-description', { y: 25, opacity: 0 }, '-=0.7')
              .from('.hero-modality-text', { y: 20, opacity: 0 }, '-=0.7')
              .from('.hero-cta-group', { y: 25, opacity: 0 }, '-=0.7')
              .from('.hero-trust-bar', { opacity: 0 }, '-=0.5')
              .from('.hero-image-wrapper', { scale: 0.9, opacity: 0, duration: 1.2 }, '-=1')
              .from('.gsap-card-float', { y: 30, opacity: 0, ease: 'back.out(1.5)' }, '-=0.5');

        // --- 5.3 Image Reveal Animations (Hero, Sobre Mí & Services) ---
        const imageReveals = document.querySelectorAll('.gsap-img-reveal');
        imageReveals.forEach(wrapper => {
            const img = wrapper.querySelector('img');
            if (img) {
                gsap.fromTo(img, 
                    { scale: 1.2, filter: 'blur(6px)', opacity: 0.5 },
                    { 
                        scale: 1, 
                        filter: 'blur(0px)', 
                        opacity: 1, 
                        duration: 1.2, 
                        ease: 'power2.out',
                        scrollTrigger: {
                            trigger: wrapper,
                            start: 'top 85%',
                            toggleActions: 'play none none none'
                        }
                    }
                );
            }
        });

        // --- 5.4 Generic Fade Items Across All Sections ---
        gsap.utils.toArray('.gsap-fade-item').forEach(el => {
            gsap.fromTo(el,
                { y: 30, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.8,
                    ease: 'power2.out',
                    scrollTrigger: {
                        trigger: el,
                        start: 'top 90%',
                        toggleActions: 'play none none none'
                    }
                }
            );
        });

        // --- 5.5 Sobre Mí: Quote Box & Feature Cards ---
        const quoteBox = document.querySelector('.gsap-quote-reveal');
        if (quoteBox) {
            gsap.fromTo(quoteBox,
                { y: 35, scale: 0.94, opacity: 0 },
                {
                    y: 0,
                    scale: 1,
                    opacity: 1,
                    duration: 0.9,
                    ease: 'back.out(1.2)',
                    scrollTrigger: {
                        trigger: quoteBox,
                        start: 'top 90%',
                        toggleActions: 'play none none none'
                    }
                }
            );
        }

        const featureCards = document.querySelectorAll('.gsap-feature-card');
        if (featureCards.length > 0) {
            gsap.fromTo(featureCards,
                { x: 25, opacity: 0 },
                {
                    x: 0,
                    opacity: 1,
                    duration: 0.8,
                    stagger: 0.15,
                    ease: 'power2.out',
                    scrollTrigger: {
                        trigger: '.about-features-list',
                        start: 'top 88%',
                        toggleActions: 'play none none none'
                    }
                }
            );
        }

        // --- 5.6 Servicios Section Stagger ---
        const serviceCards = document.querySelectorAll('.gsap-service-card');
        if (serviceCards.length > 0) {
            gsap.fromTo(serviceCards,
                { y: 45, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.9,
                    stagger: 0.15,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: '.services-grid',
                        start: 'top 85%',
                        toggleActions: 'play none none none'
                    }
                }
            );
        }

        // --- 5.7 Banner CTA Section ---
        const bannerContent = document.querySelector('.gsap-banner-reveal');
        if (bannerContent) {
            gsap.fromTo(bannerContent,
                { scale: 0.95, opacity: 0 },
                {
                    scale: 1,
                    opacity: 1,
                    duration: 1,
                    ease: 'power2.out',
                    scrollTrigger: {
                        trigger: '.cta-banner-section',
                        start: 'top 82%',
                        toggleActions: 'play none none none'
                    }
                }
            );
        }

        // --- 5.8 Contacto & Ubicación Section ---
        const locationCard = document.querySelector('.gsap-location-card');
        if (locationCard) {
            gsap.fromTo(locationCard,
                { x: -35, opacity: 0 },
                {
                    x: 0,
                    opacity: 1,
                    duration: 1,
                    ease: 'power2.out',
                    scrollTrigger: {
                        trigger: '.location-grid',
                        start: 'top 82%',
                        toggleActions: 'play none none none'
                    }
                }
            );
        }

        const mapReveal = document.querySelector('.gsap-map-reveal');
        if (mapReveal) {
            gsap.fromTo(mapReveal,
                { x: 35, opacity: 0 },
                {
                    x: 0,
                    opacity: 1,
                    duration: 1,
                    ease: 'power2.out',
                    scrollTrigger: {
                        trigger: '.location-grid',
                        start: 'top 82%',
                        toggleActions: 'play none none none'
                    }
                }
            );
        }

        // --- 5.9 Footer Section Stagger ---
        const footerItems = document.querySelectorAll('.gsap-footer-item');
        if (footerItems.length > 0) {
            gsap.fromTo(footerItems,
                { y: 30, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.8,
                    stagger: 0.12,
                    ease: 'power2.out',
                    scrollTrigger: {
                        trigger: '.footer',
                        start: 'top 90%',
                        toggleActions: 'play none none none'
                    }
                }
            );
        }

        // Final Refresh
        ScrollTrigger.refresh();
    }

    // Initialize GSAP & refresh triggers
    initGSAPAnimations();
    window.addEventListener('load', () => {
        if (typeof ScrollTrigger !== 'undefined') {
            ScrollTrigger.refresh();
        }
    });
});
