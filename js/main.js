/* Modo Oscuro - Tirómetro - */ 
const botonTema = document.querySelector("#boton-tema");
const logo = document.querySelector("#logo");

botonTema.addEventListener("click", function () {
    document.body.classList.toggle("oscuro");

    if (document.body.classList.contains("oscuro")) {
        botonTema.textContent = "Modo claro";
        logo.src = "assets/logo-claro.svg";
    } else {
        botonTema.textContent = "Modo oscuro";
        logo.src = "assets/logo.svg";
    }
});

/* Menú desplegable */
const botonMenu = document.querySelector("#boton-menu");
const menu = document.querySelector("nav");

botonMenu.addEventListener("click", function () {
    menu.classList.toggle("abierto");

    if (menu.classList.contains("abierto")) {
        botonMenu.textContent = "Cerrar";
        botonMenu.setAttribute("aria-expanded", "true");
    } else {
        botonMenu.textContent = "Menú";
        botonMenu.setAttribute("aria-expanded", "false");
    }
});

/* Sección activa del menú: linea naranja por apartado que se está consultando*/
const enlaces = document.querySelectorAll("nav a");

enlaces.forEach(function (enlace) {
    enlace.addEventListener("click", function () {
        // Quitar la línea naranja de todos los enlaces
        enlaces.forEach(function (otro) {
            otro.classList.remove("activo");
        });

        // Ponerla en el enlace pulsado
        enlace.classList.add("activo");

        // Cerrar el menú en el móvil
        menu.classList.remove("abierto");
        botonMenu.textContent = "Menú";
        botonMenu.setAttribute("aria-expanded", "false");
    });
});


