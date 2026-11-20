
/* =========================================
   ANIMATIONS.JS
   Typewriter, Scroll Reveal and Particles
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* =====================================
       1. TYPEWRITER EFFECT
    ===================================== */

    const typewriter = document.getElementById("typewriter");

    if (typewriter) {

        const words = [
            "Java Developer",
            "Backend Development",
            "Problem Solver",
            "Software Engineer"
        ];

        let wordIndex = 0;
        let characterIndex = 0;
        let isDeleting = false;

        function typeEffect() {

            const currentWord = words[wordIndex];

            if (isDeleting) {
                characterIndex--;
            } else {
                characterIndex++;
            }

            typewriter.textContent =
                currentWord.substring(0, characterIndex);

            let typingSpeed = isDeleting ? 50 : 100;

            // Word completed
            if (!isDeleting && characterIndex === currentWord.length) {
                typingSpeed = 1500;
                isDeleting = true;
            }

            // Word deleted
            else if (isDeleting && characterIndex === 0) {

                isDeleting = false;

                wordIndex++;

                if (wordIndex >= words.length) {
                    wordIndex = 0;
                }

                typingSpeed = 400;
            }

            setTimeout(typeEffect, typingSpeed);
        }

        typeEffect();
    }


    /* =====================================
       2. SCROLL REVEAL ANIMATION
    ===================================== */

    const revealElements =
        document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {

        const revealObserver = new IntersectionObserver(
            (entries, observer) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("active");

                        observer.unobserve(entry.target);
                    }

                });

            },
            {
                threshold: 0.12,
                rootMargin: "0px 0px -40px 0px"
            }
        );

        revealElements.forEach(element => {
            revealObserver.observe(element);
        });

    } else {

        // Fallback for older browsers

        revealElements.forEach(element => {
            element.classList.add("active");
        });
    }


    /* =====================================
       3. BACKGROUND PARTICLE ANIMATION
    ===================================== */

    const canvas = document.getElementById("particles");

    if (canvas) {

        const ctx = canvas.getContext("2d");

        if (ctx) {

            let particles = [];
            let animationFrame;

            const particleCount = 55;

            function resizeCanvas() {

                const hero =
                    canvas.parentElement || document.body;

                const rect = hero.getBoundingClientRect();

                canvas.width = rect.width;
                canvas.height = rect.height;
            }

            class Particle {

                constructor() {
                    this.x = Math.random() * canvas.width;
                    this.y = Math.random() * canvas.height;

                    this.size = Math.random() * 2 + 0.5;

                    this.speedX =
                        (Math.random() - 0.5) * 0.5;

                    this.speedY =
                        (Math.random() - 0.5) * 0.5;

                    this.opacity = Math.random() * 0.5 + 0.2;
                }

                update() {

                    this.x += this.speedX;
                    this.y += this.speedY;

                    if (this.x < 0 || this.x > canvas.width) {
                        this.speedX *= -1;
                    }

                    if (this.y < 0 || this.y > canvas.height) {
                        this.speedY *= -1;
                    }
                }

                draw() {

                    ctx.beginPath();

                    ctx.arc(
                        this.x,
                        this.y,
                        this.size,
                        0,
                        Math.PI * 2
                    );

                    ctx.fillStyle =
                        `rgba(130, 150, 255, ${this.opacity})`;

                    ctx.fill();
                }
            }

            function createParticles() {

                particles = [];

                for (let i = 0; i < particleCount; i++) {
                    particles.push(new Particle());
                }
            }

            function connectParticles() {

                for (let i = 0; i < particles.length; i++) {

                    for (let j = i + 1; j < particles.length; j++) {

                        const dx =
                            particles[i].x - particles[j].x;

                        const dy =
                            particles[i].y - particles[j].y;

                        const distance =
                            Math.sqrt(dx * dx + dy * dy);

                        if (distance < 110) {

                            ctx.beginPath();

                            ctx.moveTo(
                                particles[i].x,
                                particles[i].y
                            );

                            ctx.lineTo(
                                particles[j].x,
                                particles[j].y
                            );

                            ctx.strokeStyle =
                                `rgba(130, 150, 255, ${0.12 * (1 - distance / 110)})`;

                            ctx.lineWidth = 0.7;

                            ctx.stroke();
                        }
                    }
                }
            }

            function animateParticles() {

                ctx.clearRect(
                    0,
                    0,
                    canvas.width,
                    canvas.height
                );

                particles.forEach(particle => {
                    particle.update();
                    particle.draw();
                });

                connectParticles();

                animationFrame =
                    requestAnimationFrame(animateParticles);
            }

            resizeCanvas();
            createParticles();
            animateParticles();

            window.addEventListener("resize", () => {
                cancelAnimationFrame(animationFrame);

                resizeCanvas();
                createParticles();
                animateParticles();
            });

        }
    }

});
