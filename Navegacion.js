const sections = document.querySelectorAll(".page-section");
const links = document.querySelectorAll('a[href^="#"]');

function showSection(id) {
    const selectedSection = document.getElementById(id);

    if (!selectedSection || !selectedSection.classList.contains("page-section")) {
        return;
    }

    sections.forEach(function (section) {
        section.classList.remove("active");
    });

    selectedSection.classList.add("active");
    window.scrollTo(0, 0);
}

links.forEach(function (link) {
    link.addEventListener("click", function (event) {
        const id = link.getAttribute("href").slice(1);
        const target = document.getElementById(id);

        if (target && target.classList.contains("page-section")) {
            event.preventDefault();
            showSection(id);
            history.pushState(null, "", "#" + id);
        }
    });
});

window.addEventListener("popstate", function () {
    const id = window.location.hash.slice(1) || "inicio";
    showSection(id);
});

const initialSection = window.location.hash.slice(1) || "inicio";
showSection(initialSection);

const tarjetasMenu = document.querySelectorAll("#metodos .card");
tarjetasMenu.forEach((tarjeta) => {
    tarjeta.addEventListener("click", () => {
        const yaEstabaAbierta = tarjeta.classList.contains("expanded");

        tarjetasMenu.forEach((otraTarjeta) => {
            otraTarjeta.classList.remove("expanded");
        });

        if (!yaEstabaAbierta) {
            tarjeta.classList.add("expanded");
        }
    });
});

let tazasDisponibles = 100;

const botonReservar = document.querySelector(".hero-button.primary");
const numeroTazas = document.querySelector("#tazas-disponibles");

botonReservar.addEventListener("click", function () {
    if (tazasDisponibles > 0) {
        tazasDisponibles = tazasDisponibles - 1;
        numeroTazas.textContent = tazasDisponibles + " tazas";
    } else {
        botonReservar.textContent = "Sin cupos";
        botonReservar.disabled = true;
    }
});