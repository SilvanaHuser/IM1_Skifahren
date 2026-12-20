const modeSwitch = document.getElementById("mode-switch");

modeSwitch.addEventListener("change", function() {

    if (modeSwitch.checked) {
        document.body.classList.add("dark-mode");
    } else {
        document.body.classList.remove("dark-mode");
    }

});

const hauptnav = document.querySelector(".hauptnav");
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelectorAll(".nav-links a");

menuToggle.addEventListener("click", function () {
    const menuIsOpen = hauptnav.classList.toggle("menu-open");

    menuToggle.setAttribute("aria-expanded", menuIsOpen);
    menuToggle.setAttribute(
        "aria-label",
        menuIsOpen ? "Menü schliessen" : "Menü öffnen"
    );
});

// Menü schliessen, wenn ein Link angeklickt wird
navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        hauptnav.classList.remove("menu-open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Menü öffnen");
    });
});

// Menü mit Escape schliessen
document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
        hauptnav.classList.remove("menu-open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Menü öffnen");
    }
});