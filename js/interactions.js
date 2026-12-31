/* Navigation, skill filters and accessible details. No pointer-driven animation. */
document.addEventListener("DOMContentLoaded", () => {
    const progress = document.getElementById("scrollProgress");
    const header = document.getElementById("navbar");
    const sections = [...document.querySelectorAll("main section[id]")];
    const navItems = [...document.querySelectorAll(".nav-link")];
    const backToTop = document.getElementById("backToTop");
    let ticking = false;

    function updateScrollState() {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        if (progress) progress.style.width = max > 0
            ? Math.min(100, Math.max(0, window.scrollY / max * 100)) + "%"
            : "0%";
        const offset = (header?.offsetHeight || 80) + 24;
        let current = sections[0]?.id;
        for (const section of sections) {
            if (section.getBoundingClientRect().top <= offset) current = section.id;
        }
        if (max > 0 && window.scrollY >= max - 5) current = sections.at(-1)?.id;
        navItems.forEach(link => {
            const active = link.getAttribute("href") === "#" + current;
            link.classList.toggle("active", active);
            if (active) link.setAttribute("aria-current", "location");
            else link.removeAttribute("aria-current");
        });
        if (backToTop) {
            const show = window.scrollY > window.innerHeight * 0.6;
            backToTop.classList.toggle("visible", show);
            backToTop.setAttribute("aria-hidden", String(!show));
        }
        ticking = false;
    }
    function scheduleUpdate() {
        if (!ticking) {
            ticking = true;
            requestAnimationFrame(updateScrollState);
        }
    }
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    window.addEventListener("load", scheduleUpdate);
    window.addEventListener("hashchange", scheduleUpdate);
    updateScrollState();

    const filters = [...document.querySelectorAll(".skill-filter")];
    const cards = [...document.querySelectorAll(".skill-card")];
    const search = document.getElementById("skillSearch");
    let selected = filters.find(button => button.classList.contains("active"))?.dataset.filter || "all";

    function filterSkills() {
        const query = (search?.value || "").trim().toLowerCase();
        cards.forEach(card => {
            const categoryMatches = selected === "all" || card.dataset.category === selected;
            card.hidden = !categoryMatches || !card.textContent.toLowerCase().includes(query);
        });
        filters.forEach(button => {
            const active = selected === button.dataset.filter;
            button.classList.toggle("active", active);
            button.setAttribute("aria-pressed", String(active));
        });
        scheduleUpdate();
    }
    filters.forEach(button => button.addEventListener("click", () => {
        selected = button.dataset.filter;
        filterSkills();
    }));
    search?.addEventListener("input", filterSkills);
    filterSkills();

    // Native details elements stay keyboard-accessible and need no animation.
    document.querySelectorAll("details").forEach(detail => {
        detail.addEventListener("toggle", scheduleUpdate);
    });

    const toggles = [...document.querySelectorAll("[data-toggle-details]")];
    for (const button of toggles) {
        button.addEventListener("click", () => {
            const target = document.getElementById(button.dataset.toggleDetails);
            if (!target) return;
            const expanded = button.getAttribute("aria-expanded") !== "true";
            button.setAttribute("aria-expanded", String(expanded));
            target.hidden = !expanded;
            button.textContent = expanded
                ? (button.dataset.openText || "Show Less")
                : (button.dataset.closeText || "Show More");
            scheduleUpdate();
        });
    }
    document.addEventListener("keydown", event => {
        if (event.key !== "Escape") return;
        const detail = document.activeElement?.closest("details[open]");
        if (detail) {
            detail.open = false;
            detail.querySelector("summary")?.focus();
        }
    });
    backToTop?.addEventListener("click", () => window.scrollTo({
        top: 0,
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"
    }));
});
