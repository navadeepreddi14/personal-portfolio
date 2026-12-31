
/* =========================================
   MAIN.JS
   Theme, Navigation, Loader and Basic Setup
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* =====================================
       1. PAGE LOADER
    ===================================== */

    const loader = document.getElementById("loader");

    window.addEventListener("load", () => {
        if (loader) {
            loader.classList.add("loader-hidden");

            setTimeout(() => {
                loader.style.display = "none";
            }, 700);
        }
    });


    /* =====================================
       2. DARK / LIGHT THEME TOGGLE
    ===================================== */

    const themeToggle = document.getElementById("themeToggle");
    const themeIcon = document.getElementById("themeIcon");

    const savedTheme = localStorage.getItem("portfolio-theme");

    if (savedTheme) {
        document.documentElement.setAttribute("data-theme", savedTheme);
    }

    function updateThemeIcon() {
        if (!themeIcon) return;

        const currentTheme =
            document.documentElement.getAttribute("data-theme");

        themeIcon.textContent =
            currentTheme === "light" ? "☀" : "☾";
    }

    updateThemeIcon();

    if (themeToggle) {
        themeToggle.addEventListener("click", () => {

            const currentTheme =
                document.documentElement.getAttribute("data-theme");

            const newTheme =
                currentTheme === "light" ? "dark" : "light";

            document.documentElement.setAttribute(
                "data-theme",
                newTheme
            );

            localStorage.setItem("portfolio-theme", newTheme);

            updateThemeIcon();
        });
    }


    /* =====================================
       3. MOBILE NAVIGATION
    ===================================== */

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", () => {

            navLinks.classList.toggle("active");
            menuToggle.classList.toggle("active");

            const isExpanded =
                navLinks.classList.contains("active");

            menuToggle.setAttribute(
                "aria-expanded",
                String(isExpanded)
            );
        });

        // Close menu after clicking a navigation link

        navLinks.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", () => {

                navLinks.classList.remove("active");
                menuToggle.classList.remove("active");

                menuToggle.setAttribute("aria-expanded", "false");
            });

        });

        // Close menu when clicking outside

        document.addEventListener("click", (event) => {

            const clickedInsideMenu =
                navLinks.contains(event.target) ||
                menuToggle.contains(event.target);

            if (!clickedInsideMenu) {
                navLinks.classList.remove("active");
                menuToggle.classList.remove("active");

                menuToggle.setAttribute("aria-expanded", "false");
            }

        });
    }


    /* =====================================
       4. NAVBAR SCROLL EFFECT
    ===================================== */

    const navbar = document.getElementById("navbar");

    function handleNavbarScroll() {

        if (!navbar) return;

        if (window.scrollY > 50) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }
    }

    window.addEventListener("scroll", handleNavbarScroll);

    handleNavbarScroll();


    /* =====================================
       5. DYNAMIC COPYRIGHT YEAR
    ===================================== */

    const copyrightYear =
        document.getElementById("copyrightYear");

    if (copyrightYear) {
        copyrightYear.textContent = new Date().getFullYear();
    }

});
