
/* =========================================
   INTERACTIONS.JS
   Scroll Progress, Skill Filters and Cards
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* =====================================
       1. SCROLL PROGRESS BAR
    ===================================== */

    const scrollProgress =
        document.getElementById("scrollProgress");

    function updateScrollProgress() {

        if (!scrollProgress) return;

        const scrollTop = window.scrollY;

        const documentHeight =
            document.documentElement.scrollHeight -
            window.innerHeight;

        const progress =
            documentHeight > 0
                ? (scrollTop / documentHeight) * 100
                : 0;

        scrollProgress.style.width = `${progress}%`;
    }

    window.addEventListener("scroll", updateScrollProgress);

    updateScrollProgress();


    /* =====================================
       2. ACTIVE NAVIGATION LINK
    ===================================== */

    const sections =
        document.querySelectorAll("main section[id]");

    const navItems =
        document.querySelectorAll(".nav-link");

    function updateActiveNavigation() {

        let currentSection = "";

        sections.forEach(section => {

            const sectionTop =
                section.offsetTop - 150;

            const sectionBottom =
                sectionTop + section.offsetHeight;

            if (
                window.scrollY >= sectionTop &&
                window.scrollY < sectionBottom
            ) {
                currentSection = section.getAttribute("id");
            }
        });

        navItems.forEach(link => {

            link.classList.remove("active");

            const linkTarget =
                link.getAttribute("href");

            if (linkTarget === `#${currentSection}`) {
                link.classList.add("active");
            }
        });
    }

    window.addEventListener("scroll", updateActiveNavigation);

    updateActiveNavigation();


    /* =====================================
       3. SKILL FILTER SYSTEM
    ===================================== */

    const skillFilters =
        document.querySelectorAll(".skill-filter");

    const skillCards =
        document.querySelectorAll(".skill-card");

    skillFilters.forEach(button => {

        button.addEventListener("click", () => {

            const selectedFilter =
                button.getAttribute("data-filter");

            // Update active filter button

            skillFilters.forEach(filterButton => {

                filterButton.classList.remove("active");

                filterButton.setAttribute(
                    "aria-pressed",
                    "false"
                );
            });

            button.classList.add("active");

            button.setAttribute(
                "aria-pressed",
                "true"
            );

            // Filter skill cards

            skillCards.forEach(card => {

                const category =
                    card.getAttribute("data-category");

                const shouldShow =
                    selectedFilter === "all" ||
                    category === selectedFilter;

                card.hidden = !shouldShow;
            });

        });

    });


    /* =====================================
       4. PROJECT / EDUCATION DETAILS
    ===================================== */

    const detailButtons =
        document.querySelectorAll("[data-toggle-details]");

    detailButtons.forEach(button => {

        button.addEventListener("click", () => {

            const targetId =
                button.getAttribute("data-toggle-details");

            const target =
                document.getElementById(targetId);

            if (!target) return;

            const isExpanded =
                button.getAttribute("aria-expanded") === "true";

            button.setAttribute(
                "aria-expanded",
                String(!isExpanded)
            );

            target.hidden = isExpanded;

            const openText =
                button.getAttribute("data-open-text") || "Show Less";

            const closeText =
                button.getAttribute("data-close-text") || "Show More";

            button.textContent =
                isExpanded ? closeText : openText;
        });

    });


    /* =====================================
       5. HERO PROFILE CARD TILT EFFECT
    ===================================== */

    const profileCard =
        document.querySelector(".profile-card");

    const heroVisual =
        document.querySelector(".hero-visual");

    if (profileCard && heroVisual) {

        const isTouchDevice =
            window.matchMedia("(pointer: coarse)").matches;

        if (!isTouchDevice) {

            heroVisual.addEventListener("mousemove", event => {

                const rect =
                    profileCard.getBoundingClientRect();

                const x =
                    event.clientX - rect.left;

                const y =
                    event.clientY - rect.top;

                const centerX = rect.width / 2;
                const centerY = rect.height / 2;

                const rotateY =
                    ((x - centerX) / centerX) * 5;

                const rotateX =
                    ((centerY - y) / centerY) * 5;

                profileCard.style.transform =
                    `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
            });

            heroVisual.addEventListener("mouseleave", () => {

                profileCard.style.transform =
                    "perspective(1000px) rotateX(0deg) rotateY(0deg)";

            });
        }
    }


    /* =====================================
       6. SMOOTH SCROLL FOR INTERNAL LINKS
    ===================================== */

    document.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", event => {

            const targetId =
                link.getAttribute("href");

            if (!targetId || targetId === "#") return;

            const target =
                document.querySelector(targetId);

            if (target) {

                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        });

    });

});
