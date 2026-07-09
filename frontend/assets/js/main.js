const menuButton = document.querySelector(".menu-toggle");
const navMenu = document.querySelector(".nav-right");

menuButton.addEventListener("click", () => {
    navMenu.classList.toggle("active");
});