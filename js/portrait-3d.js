/* Local 3D photo tilt. No scrolling, card movement or continuous animation. */
document.addEventListener("DOMContentLoaded", () => {
    const photo = document.querySelector(".profile-image-wrapper");
    if (!photo) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    let frame = 0;
    let point = null;
    const variables = ["rx","ry","x","y","scale","glare","light-x","light-y"];
    function reset() {
        if (frame) cancelAnimationFrame(frame);
        frame = 0;
        point = null;
        variables.forEach(key => photo.style.removeProperty("--portrait-" + key));
    }
    function apply() {
        frame = 0;
        if (!point || reduced.matches || !fine.matches) { reset(); return; }
        const rect = photo.getBoundingClientRect();
        const x = Math.max(-1,Math.min(1,(point.x - rect.left) / rect.width * 2 - 1));
        const y = Math.max(-1,Math.min(1,(point.y - rect.top) / rect.height * 2 - 1));
        photo.style.setProperty("--portrait-rx", (-y * 8).toFixed(2) + "deg");
        photo.style.setProperty("--portrait-ry", (x * 10).toFixed(2) + "deg");
        photo.style.setProperty("--portrait-x", (-x * 4).toFixed(2) + "px");
        photo.style.setProperty("--portrait-y", (-y * 4).toFixed(2) + "px");
        photo.style.setProperty("--portrait-scale", "1.045");
        photo.style.setProperty("--portrait-glare", ".45");
        photo.style.setProperty("--portrait-light-x", ((x + 1) * 50).toFixed(1) + "%");
        photo.style.setProperty("--portrait-light-y", ((y + 1) * 50).toFixed(1) + "%");
    }
    photo.addEventListener("pointermove", event => {
        if (reduced.matches || !fine.matches || event.pointerType === "touch") return;
        point = { x: event.clientX, y: event.clientY };
        if (!frame) frame = requestAnimationFrame(apply);
    }, { passive: true });
    photo.addEventListener("pointerleave", reset);
    photo.addEventListener("pointercancel", reset);
    window.addEventListener("blur", reset);
    reduced.addEventListener("change", reset);
    fine.addEventListener("change", reset);
});
