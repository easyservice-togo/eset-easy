// ============================================
// MAIN JAVASCRIPT - Navigation & Interactions
// ============================================

document.addEventListener('DOMContentLoaded', function () {

    // Mobile Menu Toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');

    if (menuToggle) {
        menuToggle.addEventListener('click', function () {
            navMenu.classList.toggle('active');
        });
    }

    // Mobile Dropdown Toggle (Submenus) handled in dropdown-nav.js

    // Close Menu Button
    const menuClose = document.querySelector('.menu-close');
    if (menuClose) {
        menuClose.addEventListener('click', function () {
            navMenu.classList.remove('active');
        });
    }

    // Close mobile menu when clicking outside
    document.addEventListener('click', function (event) {
        if (navMenu && navMenu.classList.contains('active')) {
            if (!event.target.closest('.main-header')) {
                navMenu.classList.remove('active');
            }
        }
    });

    // Compatibility Toggle
    const compatibilityToggles = document.querySelectorAll('.compatibility-toggle, .compatibility-toggle-biz, .compatibility-toggle-mac');

    compatibilityToggles.forEach(toggle => {
        toggle.addEventListener('click', function (e) {
            e.stopPropagation(); // Stop bubbling
            const content = this.nextElementSibling;

            if (content && content.classList.contains('compatibility-content')) {
                // Toggle ONLY this specific content and button
                const isNowActive = !content.classList.contains('active');

                // Optional: Close others if accordion behavior is strictly required
                // but user said "don't open the three", implying independence or single-open.
                // Assuming independence for now as per "juste pour le concerne".

                content.classList.toggle('active');
                this.classList.toggle('active');
            }
        });
    });

    // Smooth Scroll for Anchor Links
    const anchorLinks = document.querySelectorAll('a[href^="#"]');

    anchorLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href !== '#' && href !== '#!') {
                const target = document.querySelector(href);
                if (target) {
                    e.preventDefault();
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

    // Add to Favorites
    window.addToFavorites = function () {
        const pageTitle = document.title;
        const pageURL = window.location.href;

        try {
            // For modern browsers
            if (window.sidebar && window.sidebar.addPanel) {
                window.sidebar.addPanel(pageTitle, pageURL, '');
            } else if (window.external && ('AddFavorite' in window.external)) {
                window.external.AddFavorite(pageURL, pageTitle);
            } else {
                alert('Appuyez sur Ctrl+D (Cmd+D sur Mac) pour ajouter cette page aux favoris.');
            }
        } catch (e) {
            alert('Appuyez sur Ctrl+D (Cmd+D sur Mac) pour ajouter cette page aux favoris.');
        }
    };

    // Highlight Active Navigation
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-link');

    navLinks.forEach(link => {
        const linkPage = link.getAttribute('href').split('/').pop();
        if (linkPage === currentPage) {
            link.classList.add('active');
        }
    });

    // Scroll to Top Button
    const scrollTopBtn = document.createElement('button');
    scrollTopBtn.innerHTML = '↑';
    scrollTopBtn.className = 'scroll-top-btn hidden';
    scrollTopBtn.setAttribute('aria-label', 'Retour en haut');
    document.body.appendChild(scrollTopBtn);

    window.addEventListener('scroll', function () {
        if (window.pageYOffset > 300) {
            scrollTopBtn.classList.remove('hidden');
        } else {
            scrollTopBtn.classList.add('hidden');
        }
    });

    scrollTopBtn.addEventListener('click', function () {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // Testimonials Scroll Sync & Arrows
    const scroller = document.querySelector('.testimonials-scroller');
    const dots = document.querySelectorAll('.scroll-indicator .dot');
    const prevBtn = document.querySelector('.nav-arrow.prev');
    const nextBtn = document.querySelector('.nav-arrow.next');

    if (scroller) {
        const updateDots = () => {
            const scrollLeft = scroller.scrollLeft;
            const containerWidth = scroller.offsetWidth;
            const cardWidth = 350 + 30; // flex-basis 350px + gap 30px

            // Calculate which card is most visible
            const index = Math.round(scrollLeft / cardWidth);

            dots.forEach((dot, i) => {
                dot.classList.toggle('active', i === index);
            });
        };

        scroller.addEventListener('scroll', updateDots);

        // Arrows handling
        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                const cardWidth = 350 + 30;
                scroller.scrollBy({ left: -cardWidth, behavior: 'smooth' });
            });
        }

        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                const cardWidth = 350 + 30;
                scroller.scrollBy({ left: cardWidth, behavior: 'smooth' });
            });
        }

        // Dots click handling
        dots.forEach((dot, i) => {
            dot.addEventListener('click', () => {
                const cardWidth = 350 + 30;
                scroller.scrollTo({
                    left: i * cardWidth,
                    behavior: 'smooth'
                });
            });
        });

        // Initialize dots state
        updateDots();
    }

    // Update cart count on page load
    updateCartCount();
});

// Update Cart Count in Header - Handled in cart.js
// function updateCartCount() { ... }

// Add scroll-top button styles
const style = document.createElement('style');
style.textContent = `
    .scroll-top-btn {
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        background-color: var(--primary-color);
        color: white;
        border: none;
        border-radius: 50%;
        font-size: 1.5em;
        cursor: pointer;
        box-shadow: 0 2px 10px rgba(0,0,0,0.2);
        transition: all 0.3s ease;
        z-index: 999;
    }
    
    .scroll-top-btn:hover {
        background-color: var(--secondary-color);
        transform: translateY(-3px);
    }
    
    .scroll-top-btn.hidden {
        opacity: 0;
        pointer-events: none;
    }
`;
document.head.appendChild(style);
