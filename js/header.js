
const menuToggle = document.getElementById("menuToggle");
const headerNav = document.getElementById("headerNav");
const menuOverlay = document.getElementById("menuOverlay");

function openMenu() {
    menuToggle.classList.add("active");
    headerNav.classList.add("active");
    menuOverlay.classList.add("active");
    document.body.classList.add("menu-open");
}

function closeMenu() {
    menuToggle.classList.remove("active");
    headerNav.classList.remove("active");
    menuOverlay.classList.remove("active");
    document.body.classList.remove("menu-open");
}

menuToggle.addEventListener("click", () => {
    const isOpen = headerNav.classList.contains("active");
    isOpen ? closeMenu() : openMenu();
});

menuOverlay.addEventListener("click", closeMenu);

document.querySelectorAll(".header-nav a").forEach((link) => {
    link.addEventListener("click", closeMenu);
});
