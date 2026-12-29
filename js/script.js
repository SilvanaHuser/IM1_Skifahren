/* ==========================================================
   DARKMODE
   ========================================================== */

const modeSwitch = document.querySelector("#mode-switch");

// Gespeicherten Modus auslesen
const gespeicherterModus = localStorage.getItem("darkmode");

// Darkmode beim Laden der Seite wiederherstellen
if (gespeicherterModus === "aktiv") {
    document.body.classList.add("dark-mode");

    if (modeSwitch) {
        modeSwitch.checked = true;
    }
}

// Darkmode beim Umschalten speichern
if (modeSwitch) {

    modeSwitch.addEventListener("change", function () {

        if (modeSwitch.checked) {
            document.body.classList.add("dark-mode");
            localStorage.setItem("darkmode", "aktiv");

        } else {
            document.body.classList.remove("dark-mode");
            localStorage.setItem("darkmode", "inaktiv");
        }

    });
}



/* ==========================================================
   HAMBURGER MENÜ
   ========================================================== */

const hamburger = document.querySelector(".hamburger");
const navigation = document.querySelector(".hauptnav ul");

if (hamburger && navigation) {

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

}