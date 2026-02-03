// ============================================
// HERO SLIDER - Fixed Version
// ============================================

let currentHeroSlide = 0;
let heroSlideInterval;
let heroSlides;
let heroDots;
let heroTrack;

function initHeroSlider() {
    heroSlides = document.querySelectorAll('.hero-slide');
    heroDots = document.querySelectorAll('.hero-dot');
    heroTrack = document.querySelector('.hero-slider-track');

    if (!heroSlides || heroSlides.length === 0) {
        console.error('Hero slides not found');
        return;
    }

    console.log('Hero slider initialized with', heroSlides.length, 'slides');

    // Start auto-rotation
    startHeroSlider();
}

function startHeroSlider() {
    heroSlideInterval = setInterval(() => {
        changeHeroSlide(1);
    }, 8000);
}

function stopHeroSlider() {
    if (heroSlideInterval) {
        clearInterval(heroSlideInterval);
    }
}

function updateSliderPosition() {
    if (heroTrack) {
        heroTrack.style.transform = `translateX(-${currentHeroSlide * 100}%)`;
    }
}

function changeHeroSlide(direction) {
    if (!heroSlides || heroSlides.length === 0) return;

    stopHeroSlider();

    // Remove active class from current slide and dot
    heroSlides[currentHeroSlide].classList.remove('active');
    if (heroDots[currentHeroSlide]) {
        heroDots[currentHeroSlide].classList.remove('active');
    }

    // Calculate new slide index
    currentHeroSlide = (currentHeroSlide + direction + heroSlides.length) % heroSlides.length;

    // Add active class to new slide and dot
    heroSlides[currentHeroSlide].classList.add('active');
    if (heroDots[currentHeroSlide]) {
        heroDots[currentHeroSlide].classList.add('active');
    }

    updateSliderPosition();
    startHeroSlider();
}

function setHeroSlide(index) {
    if (!heroSlides || heroSlides.length === 0) return;

    stopHeroSlider();

    // Remove active class from current slide and dot
    heroSlides[currentHeroSlide].classList.remove('active');
    if (heroDots[currentHeroSlide]) {
        heroDots[currentHeroSlide].classList.remove('active');
    }

    // Set new slide
    currentHeroSlide = index;

    // Add active class to new slide and dot
    heroSlides[currentHeroSlide].classList.add('active');
    if (heroDots[currentHeroSlide]) {
        heroDots[currentHeroSlide].classList.add('active');
    }

    updateSliderPosition();
    startHeroSlider();
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initHeroSlider);
} else {
    // DOM already loaded
    initHeroSlider();
}

// Pause on hover
document.addEventListener('DOMContentLoaded', function () {
    const heroSlider = document.querySelector('.hero-slider');
    if (heroSlider) {
        heroSlider.addEventListener('mouseenter', stopHeroSlider);
        heroSlider.addEventListener('mouseleave', startHeroSlider);
    }
});
