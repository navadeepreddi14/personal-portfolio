/* Static headline and visible content. Motion is handled only by lightweight CSS. */
document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".reveal").forEach(element => {
        element.classList.add("active");
    });
});
