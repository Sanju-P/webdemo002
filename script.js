document.addEventListener('DOMContentLoaded', () => {
    
    // Animate navbar on load
    const navbar = document.getElementById('navbar');
    const hero = document.getElementById('home');
    
    setTimeout(() => {
        navbar.classList.add('fade-in');
        navbar.classList.remove('hidden-onload');
        hero.classList.add('fade-in');
        hero.classList.remove('hidden-onload');
    }, 100);

    // Navbar Scroll Effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile Menu Toggle
    const mobileToggle = document.querySelector('.mobile-toggle');
    const mobileMenu = document.querySelector('.mobile-menu');
    const navIcon = mobileToggle.querySelector('i');

    mobileToggle.addEventListener('click', () => {
        mobileMenu.classList.toggle('active');
        if(mobileMenu.classList.contains('active')) {
            navIcon.classList.remove('ri-menu-3-line');
            navIcon.classList.add('ri-close-line');
        } else {
            navIcon.classList.remove('ri-close-line');
            navIcon.classList.add('ri-menu-3-line');
        }
    });

    // Close mobile menu when clicking a link
    const mobileLinks = document.querySelectorAll('.mobile-menu .nav-link, .mobile-call-btn');
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
            navIcon.classList.remove('ri-close-line');
            navIcon.classList.add('ri-menu-3-line');
        });
    });

    // Scroll Reveal Animation
    const reveals = document.querySelectorAll('.reveal');

    function reveal() {
        const windowHeight = window.innerHeight;
        const elementVisible = 150;

        reveals.forEach(revealEl => {
            const elementTop = revealEl.getBoundingClientRect().top;
            if (elementTop < windowHeight - elementVisible) {
                revealEl.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', reveal);
    
    // Trigger once on load
    reveal();

    // Review Slider Logic
    const track = document.querySelector('.review-track');
    const slides = Array.from(track.children);
    const nextBtn = document.querySelector('.next-btn');
    const prevBtn = document.querySelector('.prev-btn');
    
    let currentIndex = 0;

    function moveToSlide(index) {
        if (index < 0) {
            currentIndex = slides.length - 1;
        } else if (index >= slides.length) {
            currentIndex = 0;
        } else {
            currentIndex = index;
        }
        track.style.transform = `translateX(-${currentIndex * 100}%)`;
    }

    nextBtn.addEventListener('click', () => {
        moveToSlide(currentIndex + 1);
    });

    prevBtn.addEventListener('click', () => {
        moveToSlide(currentIndex - 1);
    });

    // Auto slide
    setInterval(() => {
        moveToSlide(currentIndex + 1);
    }, 5000);

});
