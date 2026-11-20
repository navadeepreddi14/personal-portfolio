
/* =========================================================
   INTERACTIONS.JS
   Premium Portfolio Interaction Engine
   ---------------------------------------------------------
   Features:
   1. Scroll Progress
   2. Smart Active Navigation
   3. Skill Filters
   4. Skill Search Support
   5. Show More / Show Less
   6. Profile Card 3D Tilt
   7. Card Spotlight
   8. Smooth Internal Navigation
   9. URL Hash Handling
   10. Reduced Motion Support
   11. Mobile Optimization
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* =====================================================
       GLOBAL SETTINGS
    ===================================================== */

    const reducedMotion =
        window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

    const touchDevice =
        window.matchMedia(
            "(pointer: coarse)"
        ).matches;


    /* =====================================================
       1. SCROLL PROGRESS BAR
    ===================================================== */

    const scrollProgress =
        document.getElementById("scrollProgress");

    let ticking = false;


    function updateScrollProgress() {

        if (!scrollProgress) {
            return;
        }

        const scrollTop =
            window.scrollY;

        const documentHeight =
            document.documentElement.scrollHeight -
            window.innerHeight;

        if (documentHeight <= 0) {

            scrollProgress.style.width = "0%";

            return;
        }

        const progress =
            Math.min(
                100,
                Math.max(
                    0,
                    (scrollTop / documentHeight) * 100
                )
            );

        scrollProgress.style.width =
            `${progress}%`;
    }


    function requestScrollUpdate() {

        if (ticking) {
            return;
        }

        ticking = true;

        requestAnimationFrame(() => {

            updateScrollProgress();

            ticking = false;
        });
    }


    window.addEventListener(
        "scroll",
        requestScrollUpdate,
        { passive: true }
    );


    updateScrollProgress();


    /* =====================================================
       2. ACTIVE NAVIGATION
    ===================================================== */

    const sections =
        document.querySelectorAll(
            "main section[id]"
        );

    const navItems =
        document.querySelectorAll(
            ".nav-link"
        );


    function setActiveNav(id) {

        navItems.forEach(link => {

            const target =
                link.getAttribute("href");

            const isActive =
                target === `#${id}`;

            link.classList.toggle(
                "active",
                isActive
            );

            if (isActive) {

                link.setAttribute(
                    "aria-current",
                    "page"
                );

            } else {

                link.removeAttribute(
                    "aria-current"
                );
            }
        });
    }


    /*
     * IntersectionObserver gives more accurate
     * navigation tracking than calculating
     * offsetTop on every scroll event.
     */

    if (
        "IntersectionObserver" in window &&
        sections.length
    ) {

        const sectionObserver =
            new IntersectionObserver(
                entries => {

                    const visibleSections =
                        [...entries]
                            .filter(
                                entry =>
                                    entry.isIntersecting
                            )
                            .sort(
                                (a, b) =>
                                    b.intersectionRatio -
                                    a.intersectionRatio
                            );

                    if (
                        visibleSections.length
                    ) {

                        const currentId =
                            visibleSections[0]
                                .target
                                .getAttribute("id");

                        setActiveNav(
                            currentId
                        );
                    }
                },
                {
                    root: null,

                    threshold: [
                        0.15,
                        0.3,
                        0.5,
                        0.7
                    ],

                    rootMargin:
                        "-15% 0px -55% 0px"
                }
            );


        sections.forEach(section => {

            sectionObserver.observe(
                section
            );
        });

    } else {

        /*
         * Fallback for older browsers.
         */

        function fallbackNavigation() {

            let currentSection = "";

            sections.forEach(section => {

                const top =
                    section.getBoundingClientRect()
                        .top;

                if (top <= 180) {

                    currentSection =
                        section.getAttribute(
                            "id"
                        );
                }
            });

            if (currentSection) {

                setActiveNav(
                    currentSection
                );
            }
        }


        window.addEventListener(
            "scroll",
            fallbackNavigation,
            { passive: true }
        );

        fallbackNavigation();
    }


    /* =====================================================
       3. SKILL FILTER SYSTEM
    ===================================================== */

    const skillFilters =
        document.querySelectorAll(
            ".skill-filter"
        );

    const skillCards =
        document.querySelectorAll(
            ".skill-card"
        );


    function animateSkillCard(
        card,
        shouldShow
    ) {

        if (shouldShow) {

            card.hidden = false;

            /*
             * Force browser to recognize
             * hidden -> visible transition.
             */

            requestAnimationFrame(() => {

                card.classList.remove(
                    "skill-hidden"
                );

                card.classList.add(
                    "skill-visible"
                );
            });

        } else {

            card.classList.remove(
                "skill-visible"
            );

            card.classList.add(
                "skill-hidden"
            );

            /*
             * Give CSS transition time
             * before actually hiding it.
             */

            setTimeout(() => {

                if (
                    card.classList.contains(
                        "skill-hidden"
                    )
                ) {

                    card.hidden = true;
                }

            }, reducedMotion ? 0 : 250);
        }
    }


    skillFilters.forEach(button => {

        button.addEventListener(
            "click",
            () => {

                const selectedFilter =
                    button.getAttribute(
                        "data-filter"
                    );


                /* -----------------------------------------
                   Update active filter
                ----------------------------------------- */

                skillFilters.forEach(
                    filterButton => {

                        const active =
                            filterButton ===
                            button;

                        filterButton.classList.toggle(
                            "active",
                            active
                        );

                        filterButton.setAttribute(
                            "aria-pressed",
                            String(active)
                        );
                    }
                );


                /* -----------------------------------------
                   Filter cards
                ----------------------------------------- */

                skillCards.forEach(
                    card => {

                        const category =
                            card.getAttribute(
                                "data-category"
                            );

                        const shouldShow =
                            selectedFilter ===
                                "all" ||
                            category ===
                                selectedFilter;

                        animateSkillCard(
                            card,
                            shouldShow
                        );
                    }
                );
            }
        );
    });


    /* =====================================================
       4. OPTIONAL SKILL SEARCH
       -----------------------------------------------------
       Works automatically if you later add:

       <input id="skillSearch">

       No changes to JS required.
    ===================================================== */

    const skillSearch =
        document.getElementById(
            "skillSearch"
        );


    if (
        skillSearch &&
        skillCards.length
    ) {

        skillSearch.addEventListener(
            "input",
            () => {

                const query =
                    skillSearch.value
                        .trim()
                        .toLowerCase();


                skillCards.forEach(
                    card => {

                        const text =
                            card.textContent
                                .toLowerCase();

                        const matches =
                            !query ||
                            text.includes(
                                query
                            );

                        animateSkillCard(
                            card,
                            matches
                        );
                    }
                );
            }
        );
    }


    /* =====================================================
       5. SHOW MORE / SHOW LESS
    ===================================================== */

    const detailButtons =
        document.querySelectorAll(
            "[data-toggle-details]"
        );


    detailButtons.forEach(button => {

        button.addEventListener(
            "click",
            () => {

                const targetId =
                    button.getAttribute(
                        "data-toggle-details"
                    );

                const target =
                    document.getElementById(
                        targetId
                    );

                if (!target) {
                    return;
                }


                const expanded =
                    button.getAttribute(
                        "aria-expanded"
                    ) === "true";


                const newState =
                    !expanded;


                button.setAttribute(
                    "aria-expanded",
                    String(newState)
                );


                /*
                 * Animate using classes first.
                 */

                if (newState) {

                    target.hidden = false;

                    requestAnimationFrame(() => {

                        target.classList.add(
                            "details-open"
                        );
                    });

                } else {

                    target.classList.remove(
                        "details-open"
                    );

                    setTimeout(() => {

                        if (
                            !target.classList.contains(
                                "details-open"
                            )
                        ) {

                            target.hidden = true;
                        }

                    }, reducedMotion ? 0 : 300);
                }


                /* -----------------------------------------
                   Button text
                ----------------------------------------- */

                const openText =
                    button.getAttribute(
                        "data-open-text"
                    ) ||
                    "Show Less";

                const closeText =
                    button.getAttribute(
                        "data-close-text"
                    ) ||
                    "Show More";


                button.textContent =
                    newState
                        ? openText
                        : closeText;
            }
        );
    });


    /* =====================================================
       6. PROFILE CARD 3D TILT
    ===================================================== */

    const profileCard =
        document.querySelector(
            ".profile-card"
        );

    const heroVisual =
        document.querySelector(
            ".hero-visual"
        );


    if (
        profileCard &&
        heroVisual &&
        !touchDevice &&
        !reducedMotion
    ) {

        let cardAnimationFrame;


        heroVisual.addEventListener(
            "mousemove",
            event => {

                if (cardAnimationFrame) {
                    cancelAnimationFrame(
                        cardAnimationFrame
                    );
                }


                cardAnimationFrame =
                    requestAnimationFrame(
                        () => {

                            const rect =
                                profileCard
                                    .getBoundingClientRect();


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


                            const rotateY =
                                (
                                    (x -
                                        centerX) /
                                    centerX
                                ) * 6;


                            const rotateX =
                                (
                                    (centerY -
                                        y) /
                                    centerY
                                ) * 6;


                            profileCard.style.transform =
                                `
                                perspective(1100px)
                                rotateX(${rotateX}deg)
                                rotateY(${rotateY}deg)
                                translateY(-6px)
                                scale3d(1.01, 1.01, 1.01)
                                `;
                        }
                    );
            }
        );


        heroVisual.addEventListener(
            "mouseleave",
            () => {

                profileCard.style.transform =
                    `
                    perspective(1100px)
                    rotateX(0deg)
                    rotateY(0deg)
                    translateY(0)
                    scale3d(1, 1, 1)
                    `;
            }
        );
    }


    /* =====================================================
       7. CARD SPOTLIGHT EFFECT
    ===================================================== */

    if (
        !touchDevice &&
        !reducedMotion
    ) {

        const interactiveCards =
            document.querySelectorAll(
                `
                .project-card,
                .skill-card,
                .experience-card,
                .about-card
                `
            );


        interactiveCards.forEach(card => {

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


                    card.style.setProperty(
                        "--spotlight-x",
                        `${x}px`
                    );

                    card.style.setProperty(
                        "--spotlight-y",
                        `${y}px`
                    );
                }
            );


            card.addEventListener(
                "mouseleave",
                () => {

                    card.style.removeProperty(
                        "--spotlight-x"
                    );

                    card.style.removeProperty(
                        "--spotlight-y"
                    );
                }
            );
        });
    }


    /* =====================================================
       8. SMOOTH INTERNAL NAVIGATION
    ===================================================== */

    const internalLinks =
        document.querySelectorAll(
            'a[href^="#"]'
        );


    internalLinks.forEach(link => {

        link.addEventListener(
            "click",
            event => {

                const targetId =
                    link.getAttribute(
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


                const header =
                    document.querySelector(
                        "header"
                    );


                const headerHeight =
                    header
                        ? header.offsetHeight
                        : 0;


                const targetPosition =
                    target.getBoundingClientRect()
                        .top +
                    window.scrollY -
                    headerHeight -
                    15;


                window.scrollTo({

                    top:
                        Math.max(
                            0,
                            targetPosition
                        ),

                    behavior:
                        reducedMotion
                            ? "auto"
                            : "smooth"
                });


                /*
                 * Update URL without
                 * causing another jump.
                 */

                if (
                    history.replaceState
                ) {

                    history.replaceState(
                        null,
                        "",
                        targetId
                    );
                }
            }
        );
    });


    /* =====================================================
       9. OPEN HASH ON PAGE LOAD
    ===================================================== */

    if (
        window.location.hash
    ) {

        const initialTarget =
            document.querySelector(
                window.location.hash
            );


        if (initialTarget) {

            setTimeout(() => {

                const header =
                    document.querySelector(
                        "header"
                    );


                const headerHeight =
                    header
                        ? header.offsetHeight
                        : 0;


                window.scrollTo({

                    top:
                        initialTarget
                            .getBoundingClientRect()
                            .top +
                        window.scrollY -
                        headerHeight -
                        15,

                    behavior: "auto"
                });

            }, 100);
        }
    }


    /* =====================================================
       10. ESC KEY SUPPORT
       -----------------------------------------------------
       Useful for closing expanded details.
    ===================================================== */

    document.addEventListener(
        "keydown",
        event => {

            if (event.key !== "Escape") {
                return;
            }


            detailButtons.forEach(
                button => {

                    const expanded =
                        button.getAttribute(
                            "aria-expanded"
                        ) === "true";


                    if (expanded) {

                        button.click();
                    }
                }
            );
        }
    );


    /* =====================================================
       11. ACTIVE NAV ON TOP OF PAGE
    ===================================================== */

    if (
        window.scrollY < 80 &&
        navItems.length
    ) {

        const homeLink =
            document.querySelector(
                '.nav-link[href="#home"]'
            );


        if (homeLink) {

            setActiveNav("home");
        }
    }


    /* =====================================================
       12. BACK TO TOP SUPPORT
       -----------------------------------------------------
       Automatically works if HTML contains:

       <button id="backToTop">
    ===================================================== */

    const backToTop =
        document.getElementById(
            "backToTop"
        );


    if (backToTop) {

        function updateBackToTop() {

            const visible =
                window.scrollY >
                window.innerHeight * 0.6;


            backToTop.classList.toggle(
                "visible",
                visible
            );

            backToTop.setAttribute(
                "aria-hidden",
                String(!visible)
            );
        }


        window.addEventListener(
            "scroll",
            updateBackToTop,
            { passive: true }
        );


        backToTop.addEventListener(
            "click",
            () => {

                window.scrollTo({

                    top: 0,

                    behavior:
                        reducedMotion
                            ? "auto"
                            : "smooth"
                });
            }
        );


        updateBackToTop();
    }


    /* =====================================================
       13. BUTTON RIPPLE EFFECT
    ===================================================== */

    if (
        !reducedMotion
    ) {

        const buttons =
            document.querySelectorAll(
                "button, .btn"
            );


        buttons.forEach(button => {

            button.addEventListener(
                "click",
                event => {

                    const rect =
                        button.getBoundingClientRect();


                    const ripple =
                        document.createElement(
                            "span"
                        );


                    const size =
                        Math.max(
                            rect.width,
                            rect.height
                        );


                    const x =
                        event.clientX -
                        rect.left -
                        size / 2;


                    const y =
                        event.clientY -
                        rect.top -
                        size / 2;


                    ripple.className =
                        "button-ripple";


                    ripple.style.width =
                        `${size}px`;

                    ripple.style.height =
                        `${size}px`;

                    ripple.style.left =
                        `${x}px`;

                    ripple.style.top =
                        `${y}px`;


                    button.appendChild(
                        ripple
                    );


                    setTimeout(() => {

                        ripple.remove();

                    }, 600);
                }
            );
        });
    }


    /* =====================================================
       14. INITIAL PAGE STATE
    ===================================================== */

    document.body.classList.add(
        "interactions-ready"
    );

});
```

### Add this CSS for the new interactions

Put this **at the bottom of your existing CSS**:

:::writing{variant="standard" id="31584" title="Interaction Effects CSS"}
```css
/* =========================================================
   PREMIUM INTERACTION EFFECTS
========================================================= */


/* =========================================================
   SKILL FILTER ANIMATION
========================================================= */

.skill-card {
    opacity: 1;

    transform:
        translateY(0)
        scale(1);

    transition:
        opacity 0.3s ease,
        transform 0.3s ease;
}


.skill-card.skill-hidden {
    opacity: 0;

    transform:
        translateY(10px)
        scale(0.96);

    pointer-events: none;
}


.skill-card.skill-visible {
    opacity: 1;

    transform:
        translateY(0)
        scale(1);
}


/* =========================================================
   DETAILS EXPANSION
========================================================= */

[data-toggle-details] {
    cursor: pointer;
}


.details-open {
    animation:
        detailsReveal 0.35s ease forwards;
}


@keyframes detailsReveal {

    from {
        opacity: 0;
        transform: translateY(-8px);
    }

    to {
        opacity: 1;
        transform: translateY(0);
    }
}


/* =========================================================
   CARD SPOTLIGHT
========================================================= */

.project-card,
.skill-card,
.experience-card,
.about-card {
    position: relative;

    overflow: hidden;
}


.project-card::after,
.skill-card::after,
.experience-card::after,
.about-card::after {

    content: "";

    position: absolute;

    width: 180px;
    height: 180px;

    left: var(--spotlight-x, 50%);
    top: var(--spotlight-y, 50%);

    transform:
        translate(-50%, -50%);

    background:
        radial-gradient(
            circle,
            rgba(130, 150, 255, 0.13),
            transparent 70%
        );

    opacity: 0;

    pointer-events: none;

    transition:
        opacity 0.25s ease;
}


.project-card:hover::after,
.skill-card:hover::after,
.experience-card:hover::after,
.about-card:hover::after {

    opacity: 1;
}


/* =========================================================
   BUTTON RIPPLE
========================================================= */

button,
.btn {
    position: relative;

    overflow: hidden;
}


.button-ripple {

    position: absolute;

    border-radius: 50%;

    background:
        rgba(255, 255, 255, 0.18);

    transform:
        scale(0);

    pointer-events: none;

    animation:
        buttonRipple 0.6s ease-out;
}


@keyframes buttonRipple {

    to {

        transform:
            scale(2.5);

        opacity: 0;
    }
}


/* =========================================================
   BACK TO TOP
========================================================= */

#backToTop {

    opacity: 0;

    visibility: hidden;

    transform:
        translateY(15px);

    transition:
        opacity 0.3s ease,
        visibility 0.3s ease,
        transform 0.3s ease;
}


#backToTop.visible {

    opacity: 1;

    visibility: visible;

    transform:
        translateY(0);
}


/* =========================================================
   PROFILE CARD
========================================================= */

.profile-card {

    transform-style: preserve-3d;

    will-change: transform;

    transition:
        transform 0.25s ease-out;
}


/* =========================================================
   PERFORMANCE
========================================================= */

.project-card,
.skill-card,
.experience-card,
.about-card,
.profile-card {

    will-change: transform;
}


/* =========================================================
   MOBILE
========================================================= */

@media (max-width: 768px) {

    .project-card::after,
    .skill-card::after,
    .experience-card::after,
    .about-card::after {

        display: none;
    }

    .profile-card {

        transform:
            none !important;
    }
}


/* =========================================================
   REDUCED MOTION
========================================================= */

@media (prefers-reduced-motion: reduce) {

    .skill-card,
    .project-card,
    .experience-card,
    .about-card,
    .profile-card {

        transition: none !important;

        transform: none !important;
    }

    .details-open {

        animation: none !important;
    }

    .button-ripple {

        display: none;
    }
}

### Your two JS files now have a clean division

**`animations.js`** → visual animation engine

- Typewriter
- Background particles
- Particle interaction
- Mouse glow
- Hero parallax
- General reveal animations

**`interactions.js`** → user interaction engine

- Scroll progress
- Active navbar
- Skill filtering
- Details expand/collapse
- Profile card
- Card spotlight
- Smooth navigation
- Back-to-top
- Button ripple
- Keyboard support

That separation is important because otherwise both JS files can start controlling the same `transform` properties and create **animation conflicts**.