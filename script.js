/**
 * Little Moments - Interactive JS
 * Handles scroll animations, navbar states, and micro-interactions
 */

document.addEventListener('DOMContentLoaded', () => {

    // 1. Navbar Scroll State
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 2. Scroll Reveal Animations utilizing Intersection Observer
    const revealElements = document.querySelectorAll('.reveal');
    
    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, revealOptions);

    revealElements.forEach(el => {
        revealOnScroll.observe(el);
    });

    // 3. Trigger initial hero reveal immediately
    setTimeout(() => {
        const heroContent = document.querySelector('.hero-content.reveal');
        if(heroContent) heroContent.classList.add('active');
    }, 100);

    // 4. Parallax Tilt Effect for Cards
    const cards = document.querySelectorAll('.moment-card');
    
    cards.forEach(card => {
        card.addEventListener('mousemove', handleTilt);
        card.addEventListener('mouseleave', resetTilt);
    });

    function handleTilt(e) {
        const card = this;
        const cardRect = card.getBoundingClientRect();
        
        // Calculate mouse position relative to the center of the card
        const x = e.clientX - cardRect.left - cardRect.width / 2;
        const y = e.clientY - cardRect.top - cardRect.height / 2;
        
        // Calculate rotation based on cursor position (-MAX_ROTATION to MAX_ROTATION deg)
        const maxRotation = 8; // degrees
        const tiltX = -(y / (cardRect.height / 2)) * maxRotation;
        const tiltY = (x / (cardRect.width / 2)) * maxRotation;
        
        card.style.transform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale3d(1.02, 1.02, 1.02)`;
    }

    function resetTilt() {
        this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
    }
});
