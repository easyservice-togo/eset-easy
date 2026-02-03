// ============================================
// TESTIMONIALS SLIDER
// ============================================

document.addEventListener('DOMContentLoaded', function () {
    const testimonials = [
        {
            text: "Je tenais à vous remercier pour votre professionnalisme, rapidité et exactitude de vos réponses. Je crois sans me tromper n'avoir jamais rencontré une entreprise si réactive. Bravo. Je vous recommanderai sans conteste. Vous êtes au top, il faut que cela se sache.",
            author: "N. Diab - 77176"
        },
        {
            text: "Bonjour. Tout est rentré dans l'ordre je vous remercie pour votre excellent service après vente ainsi que de votre assistance.",
            author: "C. P. (34)"
        },
        {
            text: "Je tiens à vous remercier pour votre sens du contact envers le client que je suis, respect et engagement clientèle que l'on ne trouve pas partout malheureusement. Je ne manquerai donc pas, de vous recommander autour de moi, d'ors et déjà.",
            author: "Alain G."
        },
        {
            text: "Je vous félicite pour le service personnalisé et votre réactivité. Je ne suis pas près de changer de fournisseur !! Quand c'est bien, il faut le dire. Bravo.",
            author: "T.X. dans le 78"
        },
        {
            text: "Service impeccable, livraison rapide et support client très réactif. Je recommande vivement EASY SERVICES pour l'achat de licences ESET.",
            author: "Marie L. - Paris"
        }
    ];

    let currentTestimonial = 0;
    let testimonialInterval;
    let isPaused = false;

    const slider = document.querySelector('.testimonials-slider');

    if (!slider) return;

    // Create testimonial elements
    testimonials.forEach((testimonial, index) => {
        const testimonialEl = document.createElement('div');
        testimonialEl.className = 'testimonial';
        if (index === 0) testimonialEl.classList.add('active');

        testimonialEl.innerHTML = `
            <p class="testimonial-text">"${testimonial.text}"</p>
            <p class="testimonial-author">— ${testimonial.author}</p>
        `;

        slider.appendChild(testimonialEl);
    });

    const testimonialElements = slider.querySelectorAll('.testimonial');

    // Function to show next testimonial
    function showNextTestimonial() {
        if (isPaused) return;

        testimonialElements[currentTestimonial].classList.remove('active');
        currentTestimonial = (currentTestimonial + 1) % testimonials.length;
        testimonialElements[currentTestimonial].classList.add('active');
    }

    // Start auto-rotation
    function startRotation() {
        testimonialInterval = setInterval(showNextTestimonial, 12000); // 12 seconds
    }

    // Stop auto-rotation
    function stopRotation() {
        clearInterval(testimonialInterval);
    }

    // Pause on hover
    slider.addEventListener('mouseenter', function () {
        isPaused = true;
    });

    slider.addEventListener('mouseleave', function () {
        isPaused = false;
    });

    // Add navigation dots
    const dotsContainer = document.createElement('div');
    dotsContainer.className = 'testimonial-dots';

    testimonials.forEach((_, index) => {
        const dot = document.createElement('span');
        dot.className = 'testimonial-dot';
        if (index === 0) dot.classList.add('active');

        dot.addEventListener('click', function () {
            stopRotation();
            testimonialElements[currentTestimonial].classList.remove('active');
            document.querySelectorAll('.testimonial-dot')[currentTestimonial].classList.remove('active');

            currentTestimonial = index;

            testimonialElements[currentTestimonial].classList.add('active');
            this.classList.add('active');

            startRotation();
        });

        dotsContainer.appendChild(dot);
    });

    slider.parentElement.appendChild(dotsContainer);

    // Update dots when testimonial changes
    const originalShowNext = showNextTestimonial;
    showNextTestimonial = function () {
        const dots = document.querySelectorAll('.testimonial-dot');
        dots[currentTestimonial].classList.remove('active');

        originalShowNext();

        dots[currentTestimonial].classList.add('active');
    };

    // Start the slider
    startRotation();
});

// Add testimonial dots styles
const style = document.createElement('style');
style.textContent = `
    .testimonial-dots {
        display: flex;
        justify-content: center;
        gap: 10px;
        margin-top: 20px;
    }
    
    .testimonial-dot {
        width: 12px;
        height: 12px;
        border-radius: 50%;
        background-color: rgba(255, 255, 255, 0.3);
        cursor: pointer;
        transition: all 0.3s ease;
    }
    
    .testimonial-dot:hover {
        background-color: rgba(255, 255, 255, 0.6);
        transform: scale(1.2);
    }
    
    .testimonial-dot.active {
        background-color: var(--primary-color);
        transform: scale(1.3);
    }
`;
document.head.appendChild(style);
