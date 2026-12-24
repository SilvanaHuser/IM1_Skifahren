const modeSwitch = document.getElementById("mode-switch");

modeSwitch.addEventListener("change", function() {

    if (modeSwitch.checked) {
        document.body.classList.add("dark-mode");
    } else {
        document.body.classList.remove("dark-mode");
    }

});


const hamburger = document.querySelector(".hamburger");
const navigation = document.querySelector(".hauptnav ul");

hamburger.addEventListener("click", function () {

    hamburger.classList.toggle("aktiv");
    navigation.classList.toggle("aktiv");

    const menuIstOffen = hamburger.classList.contains("aktiv");

    hamburger.setAttribute("aria-expanded", menuIstOffen);

    hamburger.setAttribute(
        "aria-label",
        menuIstOffen ? "Menü schliessen" : "Menü öffnen"
    );

});