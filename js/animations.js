/* =========================================================
   ANIMATIONS.JS
   Premium Portfolio Interaction Engine
   ---------------------------------------------------------
   Features:
   1. Advanced Typewriter
   2. Scroll Reveal + Stagger
   3. Interactive Particle Network
   4. Mouse Attraction / Repulsion
   5. Click Particle Burst
   6. Mouse Glow Tracking
   7. Hero Parallax
   8. Responsive Canvas
   9. High-DPI Support
   10. Reduced Motion Support
   11. Tab Visibility Optimization
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* =====================================================
       GLOBAL SETTINGS
    ===================================================== */

    const prefersReducedMotion =
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    /* =====================================================
       1. PREMIUM TYPEWRITER EFFECT
    ===================================================== */

    const typewriter = document.getElementById("typewriter");

    if (typewriter) {

        const words = [
            "Java Developer",
            "Backend Developer",
            "Spring Boot Developer",
            "Problem Solver",
            "Software Engineer"
        ];

        let wordIndex = 0;
        let characterIndex = 0;
        let deleting = false;

        const typingSpeed = 85;
        const deletingSpeed = 45;
        const pauseAfterWord = 1800;
        const pauseBeforeNextWord = 400;

        function typeEffect() {

            const currentWord = words[wordIndex];

            if (!deleting) {

                characterIndex++;

                typewriter.textContent =
                    currentWord.substring(0, characterIndex);

                if (characterIndex === currentWord.length) {

                    deleting = true;

                    setTimeout(typeEffect, pauseAfterWord);
                    return;
                }

                setTimeout(typeEffect, typingSpeed);

            } else {

                characterIndex--;

                typewriter.textContent =
                    currentWord.substring(0, characterIndex);

                if (characterIndex === 0) {

                    deleting = false;

                    wordIndex++;

                    if (wordIndex >= words.length) {
                        wordIndex = 0;
                    }

                    setTimeout(
                        typeEffect,
                        pauseBeforeNextWord
                    );

                    return;
                }

                setTimeout(typeEffect, deletingSpeed);
            }
        }

        if (prefersReducedMotion) {

            typewriter.textContent = words[0];

        } else {

            typeEffect();
        }
    }


    /* =====================================================
       2. SCROLL REVEAL SYSTEM
    ===================================================== */

    const revealElements =
        document.querySelectorAll(".reveal");

    if (prefersReducedMotion) {

        revealElements.forEach(element => {
            element.classList.add("active");
        });

    } else if ("IntersectionObserver" in window) {

        const revealObserver =
            new IntersectionObserver(
                (entries, observer) => {

                    entries.forEach(entry => {

                        if (!entry.isIntersecting) {
                            return;
                        }

                        const element =
                            entry.target;

                        const delay =
                            element.dataset.delay || 0;

                        setTimeout(() => {

                            element.classList.add("active");

                        }, Number(delay));

                        observer.unobserve(element);
                    });
                },
                {
                    threshold: 0.12,

                    rootMargin:
                        "0px 0px -60px 0px"
                }
            );

        revealElements.forEach(element => {

            revealObserver.observe(element);

        });

    } else {

        revealElements.forEach(element => {

            element.classList.add("active");

        });
    }


    /* =====================================================
       3. PARTICLE SYSTEM
    ===================================================== */

    const canvas =
        document.getElementById("particles");

    if (!canvas) {
        return;
    }

    const ctx =
        canvas.getContext("2d");

    if (!ctx) {
        return;
    }


    /* =====================================================
       PARTICLE CONFIGURATION
    ===================================================== */

    const isMobile =
        window.innerWidth <= 768;

    const isSmallMobile =
        window.innerWidth <= 480;

    let particleCount =
        isSmallMobile
            ? 28
            : isMobile
                ? 38
                : 65;

    const connectionDistance =
        isMobile ? 90 : 125;

    const mouseInfluence =
        isMobile ? 0 : 140;

    const mouseStrength =
        isMobile ? 0 : 0.018;


    /* =====================================================
       CANVAS VARIABLES
    ===================================================== */

    let particles = [];

    let animationFrame = null;

    let canvasWidth = 0;
    let canvasHeight = 0;

    let devicePixelRatio =
        Math.min(window.devicePixelRatio || 1, 2);


    /* =====================================================
       MOUSE STATE
    ===================================================== */

    const mouse = {

        x: null,
        y: null,

        active: false,

        radius: mouseInfluence
    };


    /* =====================================================
       RESIZE CANVAS
    ===================================================== */

    function resizeCanvas() {

        const parent =
            canvas.parentElement || document.body;

        const rect =
            parent.getBoundingClientRect();

        canvasWidth =
            Math.max(rect.width, 1);

        canvasHeight =
            Math.max(rect.height, 1);

        devicePixelRatio =
            Math.min(
                window.devicePixelRatio || 1,
                2
            );

        canvas.width =
            canvasWidth * devicePixelRatio;

        canvas.height =
            canvasHeight * devicePixelRatio;

        canvas.style.width =
            `${canvasWidth}px`;

        canvas.style.height =
            `${canvasHeight}px`;

        ctx.setTransform(
            devicePixelRatio,
            0,
            0,
            devicePixelRatio,
            0,
            0
        );
    }


    /* =====================================================
       PARTICLE CLASS
    ===================================================== */

    class Particle {

        constructor() {

            this.x =
                Math.random() * canvasWidth;

            this.y =
                Math.random() * canvasHeight;

            this.baseX = this.x;
            this.baseY = this.y;

            this.size =
                Math.random() * 1.8 + 0.5;

            this.baseSize =
                this.size;

            this.speedX =
                (Math.random() - 0.5) *
                (isMobile ? 0.28 : 0.45);

            this.speedY =
                (Math.random() - 0.5) *
                (isMobile ? 0.28 : 0.45);

            this.opacity =
                Math.random() * 0.45 + 0.15;

            this.pulse =
                Math.random() * Math.PI * 2;

            this.pulseSpeed =
                Math.random() * 0.025 + 0.01;
        }


        /* =================================================
           UPDATE PARTICLE
        ================================================= */

        update() {

            this.pulse += this.pulseSpeed;

            /* ---------------------------------------------
               Natural floating movement
            --------------------------------------------- */

            this.x += this.speedX;

            this.y += this.speedY;


            /* ---------------------------------------------
               Soft screen boundaries
            --------------------------------------------- */

            if (this.x <= 0) {

                this.x = 0;

                this.speedX *= -1;
            }

            if (this.x >= canvasWidth) {

                this.x = canvasWidth;

                this.speedX *= -1;
            }

            if (this.y <= 0) {

                this.y = 0;

                this.speedY *= -1;
            }

            if (this.y >= canvasHeight) {

                this.y = canvasHeight;

                this.speedY *= -1;
            }


            /* ---------------------------------------------
               Mouse interaction
            --------------------------------------------- */

            if (
                mouse.active &&
                mouse.x !== null &&
                mouse.y !== null &&
                mouseInfluence > 0
            ) {

                const dx =
                    this.x - mouse.x;

                const dy =
                    this.y - mouse.y;

                const distance =
                    Math.sqrt(
                        dx * dx +
                        dy * dy
                    );

                if (
                    distance > 0 &&
                    distance < mouseInfluence
                ) {

                    const force =
                        (mouseInfluence - distance) /
                        mouseInfluence;

                    const angle =
                        Math.atan2(dy, dx);

                    /*
                     * Slight repulsion from cursor
                     */

                    this.x +=
                        Math.cos(angle) *
                        force *
                        1.8;

                    this.y +=
                        Math.sin(angle) *
                        force *
                        1.8;

                    /*
                     * Increase size near cursor
                     */

                    this.size =
                        this.baseSize +
                        force * 2;

                } else {

                    this.size =
                        this.baseSize +
                        Math.sin(this.pulse) *
                        0.2;
                }
            } else {

                this.size =
                    this.baseSize +
                    Math.sin(this.pulse) *
                    0.2;
            }
        }


        /* =================================================
           DRAW PARTICLE
        ================================================= */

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


    /* =====================================================
       CREATE PARTICLES
    ===================================================== */

    function createParticles() {

        particles = [];

        for (
            let i = 0;
            i < particleCount;
            i++
        ) {

            particles.push(
                new Particle()
            );
        }
    }


    /* =====================================================
       CONNECT PARTICLES
    ===================================================== */

    function connectParticles() {

        for (
            let i = 0;
            i < particles.length;
            i++
        ) {

            for (
                let j = i + 1;
                j < particles.length;
                j++
            ) {

                const dx =
                    particles[i].x -
                    particles[j].x;

                const dy =
                    particles[i].y -
                    particles[j].y;

                const distance =
                    Math.sqrt(
                        dx * dx +
                        dy * dy
                    );

                if (
                    distance <
                    connectionDistance
                ) {

                    const opacity =
                        0.13 *
                        (
                            1 -
                            distance /
                            connectionDistance
                        );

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
                        `rgba(130, 150, 255, ${opacity})`;

                    ctx.lineWidth =
                        0.65;

                    ctx.stroke();
                }
            }
        }
    }


    /* =====================================================
       MOUSE → PARTICLE CONNECTION
    ===================================================== */

    function connectMouse() {

        if (
            !mouse.active ||
            mouse.x === null ||
            mouse.y === null ||
            mouseInfluence <= 0
        ) {
            return;
        }

        particles.forEach(particle => {

            const dx =
                particle.x -
                mouse.x;

            const dy =
                particle.y -
                mouse.y;

            const distance =
                Math.sqrt(
                    dx * dx +
                    dy * dy
                );

            if (
                distance <
                connectionDistance
            ) {

                const opacity =
                    0.22 *
                    (
                        1 -
                        distance /
                        connectionDistance
                    );

                ctx.beginPath();

                ctx.moveTo(
                    mouse.x,
                    mouse.y
                );

                ctx.lineTo(
                    particle.x,
                    particle.y
                );

                ctx.strokeStyle =
                    `rgba(150, 170, 255, ${opacity})`;

                ctx.lineWidth =
                    0.8;

                ctx.stroke();
            }
        });
    }


    /* =====================================================
       CLICK PARTICLE BURST
    ===================================================== */

    const bursts = [];


    function createBurst(x, y) {

        if (isMobile) {
            return;
        }

        for (let i = 0; i < 12; i++) {

            const angle =
                Math.random() *
                Math.PI *
                2;

            const speed =
                Math.random() *
                2.5 +
                1;

            bursts.push({

                x: x,

                y: y,

                vx:
                    Math.cos(angle) *
                    speed,

                vy:
                    Math.sin(angle) *
                    speed,

                life: 1,

                size:
                    Math.random() *
                    2 +
                    0.5
            });
        }
    }


    function updateBursts() {

        for (
            let i = bursts.length - 1;
            i >= 0;
            i--
        ) {

            const burst =
                bursts[i];

            burst.x += burst.vx;

            burst.y += burst.vy;

            burst.vx *= 0.97;

            burst.vy *= 0.97;

            burst.life -= 0.025;

            if (burst.life <= 0) {

                bursts.splice(i, 1);

                continue;
            }

            ctx.beginPath();

            ctx.arc(
                burst.x,
                burst.y,
                burst.size,
                0,
                Math.PI * 2
            );

            ctx.fillStyle =
                `rgba(150, 170, 255, ${burst.life})`;

            ctx.fill();
        }
    }


    /* =====================================================
       MAIN ANIMATION LOOP
    ===================================================== */

    let animationRunning = true;


    function animateParticles() {

        if (!animationRunning) {
            return;
        }

        ctx.clearRect(
            0,
            0,
            canvasWidth,
            canvasHeight
        );


        /* ---------------------------------------------
           Update particles
        --------------------------------------------- */

        particles.forEach(
            particle => {

                particle.update();

                particle.draw();

            }
        );


        /* ---------------------------------------------
           Particle network
        --------------------------------------------- */

        connectParticles();


        /* ---------------------------------------------
           Mouse network
        --------------------------------------------- */

        connectMouse();


        /* ---------------------------------------------
           Click bursts
        --------------------------------------------- */

        updateBursts();


        animationFrame =
            requestAnimationFrame(
                animateParticles
            );
    }


    /* =====================================================
       MOUSE MOVE
    ===================================================== */

    if (!isMobile) {

        canvas.addEventListener(
            "mousemove",
            event => {

                const rect =
                    canvas.getBoundingClientRect();

                mouse.x =
                    event.clientX -
                    rect.left;

                mouse.y =
                    event.clientY -
                    rect.top;

                mouse.active = true;
            }
        );


        canvas.addEventListener(
            "mouseenter",
            () => {

                mouse.active = true;
            }
        );


        canvas.addEventListener(
            "mouseleave",
            () => {

                mouse.active = false;

                mouse.x = null;

                mouse.y = null;
            }
        );


        /* ---------------------------------------------
           Click interaction
        --------------------------------------------- */

        canvas.addEventListener(
            "click",
            event => {

                const rect =
                    canvas.getBoundingClientRect();

                const x =
                    event.clientX -
                    rect.left;

                const y =
                    event.clientY -
                    rect.top;

                createBurst(x, y);
            }
        );
    }


    /* =====================================================
       INITIALIZE
    ===================================================== */

    resizeCanvas();

    createParticles();

    if (!prefersReducedMotion) {

        animateParticles();
    }


    /* =====================================================
       RESPONSIVE RESIZE
    ===================================================== */

    let resizeTimeout;

    window.addEventListener(
        "resize",
        () => {

            clearTimeout(resizeTimeout);

            resizeTimeout =
                setTimeout(() => {

                    cancelAnimationFrame(
                        animationFrame
                    );

                    const mobile =
                        window.innerWidth <= 768;

                    const small =
                        window.innerWidth <= 480;

                    particleCount =
                        small
                            ? 28
                            : mobile
                                ? 38
                                : 65;

                    resizeCanvas();

                    createParticles();

                    if (
                        !prefersReducedMotion
                    ) {

                        animationRunning = true;

                        animateParticles();
                    }

                }, 200);
        }
    );


    /* =====================================================
       TAB VISIBILITY OPTIMIZATION
    ===================================================== */

    document.addEventListener(
        "visibilitychange",
        () => {

            if (
                document.hidden
            ) {

                animationRunning = false;

                cancelAnimationFrame(
                    animationFrame
                );

            } else if (
                !prefersReducedMotion
            ) {

                if (!animationRunning) {

                    animationRunning = true;

                    animateParticles();
                }
            }
        }
    );


    /* =====================================================
       4. HERO PARALLAX EFFECT
    ===================================================== */

    const hero =
        document.querySelector(".hero");

    const heroContent =
        document.querySelector(".hero-content");

    if (
        hero &&
        heroContent &&
        !isMobile &&
        !prefersReducedMotion
    ) {

        hero.addEventListener(
            "mousemove",
            event => {

                const rect =
                    hero.getBoundingClientRect();

                const centerX =
                    rect.width / 2;

                const centerY =
                    rect.height / 2;

                const mouseX =
                    event.clientX -
                    rect.left;

                const mouseY =
                    event.clientY -
                    rect.top;

                const rotateX =
                    (
                        mouseY -
                        centerY
                    ) / 80;

                const rotateY =
                    (
                        centerX -
                        mouseX
                    ) / 80;


                heroContent.style.transform =
                    `
                    translate3d(
                        ${rotateY * 0.25}px,
                        ${rotateX * 0.25}px,
                        0
                    )
                    `;
            }
        );


        hero.addEventListener(
            "mouseleave",
            () => {

                heroContent.style.transform =
                    "translate3d(0, 0, 0)";
            }
        );
    }


    /* =====================================================
       5. MOUSE GLOW POSITION
       ===================================================== */

    document.addEventListener(
        "mousemove",
        event => {

            if (
                isMobile ||
                prefersReducedMotion
            ) {
                return;
            }

            document.documentElement.style
                .setProperty(
                    "--mouse-x",
                    `${event.clientX}px`
                );

            document.documentElement.style
                .setProperty(
                    "--mouse-y",
                    `${event.clientY}px`
                );
        }
    );


    /* =====================================================
       6. CARD HOVER TILT
       ===================================================== */

    if (
        !isMobile &&
        !prefersReducedMotion
    ) {

        const cards =
            document.querySelectorAll(
                ".project-card, .skill-card, .experience-card, .about-card"
            );

        cards.forEach(card => {

            card.addEventListener(
                "mousemove",
                event => {

                    const rect =
                        card.getBoundingClientRect();

                    const x =
                        event.clientX -
                        rect.left;

                    const y =
                        event.clientY -
                        rect.top;

                    const centerX =
                        rect.width / 2;

                    const centerY =
                        rect.height / 2;

                    const rotateX =
                        (
                            y -
                            centerY
                        ) / 18;

                    const rotateY =
                        (
                            centerX -
                            x
                        ) / 18;


                    card.style.transform =
                        `
                        perspective(900px)
                        rotateX(${rotateX}deg)
                        rotateY(${rotateY}deg)
                        translateY(-5px)
                        `;
                }
            );


            card.addEventListener(
                "mouseleave",
                () => {

                    card.style.transform =
                        "";
                }
            );
        });
    }


    /* =====================================================
       7. SMOOTH ANCHOR SCROLL
    ===================================================== */

    document
        .querySelectorAll(
            'a[href^="#"]'
        )
        .forEach(anchor => {

            anchor.addEventListener(
                "click",
                event => {

                    const targetId =
                        anchor.getAttribute(
                            "href"
                        );

                    if (
                        !targetId ||
                        targetId === "#"
                    ) {
                        return;
                    }

                    const target =
                        document.querySelector(
                            targetId
                        );

                    if (!target) {
                        return;
                    }

                    event.preventDefault();

                    target.scrollIntoView({
                        behavior:
                            prefersReducedMotion
                                ? "auto"
                                : "smooth",

                        block: "start"
                    });
                }
            );
        });


    /* =====================================================
       8. CLEANUP
       ===================================================== */

    window.addEventListener(
        "beforeunload",
        () => {

            cancelAnimationFrame(
                animationFrame
            );
        }
    );

});