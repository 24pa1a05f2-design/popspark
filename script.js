document.addEventListener("DOMContentLoaded", () => {
    // --- BUBBLE ANIMATION ---
    const bubblesContainer = document.getElementById("bubbles-container");
    const bubbleCount = 40;

    for (let i = 0; i < bubbleCount; i++) {
        createBubble();
    }

    function createBubble() {
        const bubble = document.createElement("div");
        bubble.classList.add("bubble");
        
        // Randomize properties
        const size = Math.random() * 20 + 5 + "px"; // 5px to 25px
        const left = Math.random() * 100 + "vw";
        const animDuration = Math.random() * 8 + 6 + "s"; // 6s to 14s
        const delay = Math.random() * 10 + "s";
        
        bubble.style.width = size;
        bubble.style.height = size;
        bubble.style.left = left;
        bubble.style.animationDuration = animDuration;
        bubble.style.animationDelay = delay;

        // Change color randomly between pink and blue
        if (Math.random() > 0.5) {
            bubble.style.background = 'radial-gradient(circle at 30% 30%, rgba(255,255,255,0.8), rgba(255, 0, 127, 0.4) 40%, rgba(0,0,0,0) 80%)';
        }
        
        bubblesContainer.appendChild(bubble);
    }

    // --- CANVAS SCROLL SEQUENCE ---
    const canvas = document.getElementById("can-canvas");
    const context = canvas.getContext("2d");
    const frameCount = 216;
    const currentFrame = index => (
        `assets/images/can_animation/ezgif-frame-${(index + 1).toString().padStart(3, '0')}.jpg`
    );

    const images = [];
    const canAnimObj = { frame: 0 };

    // Preload images
    for (let i = 0; i < frameCount; i++) {
        const img = new Image();
        img.src = currentFrame(i);
        images.push(img);
    }

    // Initial Image Load
    images[0].onload = render;

    function render() {
        if(images[canAnimObj.frame]) {
            // Set canvas dimensions based on image
            canvas.width = images[canAnimObj.frame].width;
            canvas.height = images[canAnimObj.frame].height;
            context.clearRect(0, 0, canvas.width, canvas.height);
            context.drawImage(images[canAnimObj.frame], 0, 0);
        }
    }

    // Scroll Logic for Canvas
    const scrollSection = document.getElementById("scroll-sequence");
    const glowOverlay = document.getElementById("glow-overlay");
    
    window.addEventListener("scroll", () => {
        // Calculate scroll progress within the sequence section
        const scrollStart = scrollSection.offsetTop;
        const scrollHeight = scrollSection.offsetHeight - window.innerHeight;
        let scrollY = window.scrollY - scrollStart;
        
        if (scrollY < 0) scrollY = 0;
        if (scrollY > scrollHeight) scrollY = scrollHeight;

        let scrollFraction = scrollY / scrollHeight;
        if (isNaN(scrollFraction)) scrollFraction = 0;
        
        const frameIndex = Math.min(
            frameCount - 1,
            Math.ceil(scrollFraction * frameCount)
        );

        // Request animation frame for smooth rendering
        requestAnimationFrame(() => {
            canAnimObj.frame = frameIndex;
            render();
            
            // Adjust background glow based on scroll
            if (scrollFraction > 0.8) {
                glowOverlay.style.background = 'radial-gradient(circle, rgba(255,0,127,0.6) 0%, rgba(0,0,0,0) 70%)';
                glowOverlay.style.opacity = 0.8;
                canvas.style.transform = `scale(${1 + (scrollFraction - 0.8) * 2})`; // Subtle scale out at the end
            } else {
                glowOverlay.style.background = 'radial-gradient(circle, rgba(0,212,255,0.4) 0%, rgba(0,0,0,0) 70%)';
                glowOverlay.style.opacity = 0.5 + (scrollFraction * 0.3);
                canvas.style.transform = `scale(1)`;
            }
            
            // Increase bubbles speed/amount effect by tweaking container speed
            bubblesContainer.style.transform = `translateY(-${scrollY * 0.2}px)`;
        });
    });

    // --- INTERSECTION OBSERVERS FOR REVEAL ANIMATIONS ---
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Optional: unobserve if we only want the animation to happen once
                // observer.unobserve(entry.target); 
            }
        });
    }, observerOptions);

    const explosionContent = document.querySelector('.explosion-content');
    if (explosionContent) observer.observe(explosionContent);

    const flavorCards = document.querySelectorAll('.flavor-card');
    flavorCards.forEach((card, index) => {
        // Staggered delay based on index
        card.style.transitionDelay = `${index * 0.15}s`;
        observer.observe(card);
    });
});
