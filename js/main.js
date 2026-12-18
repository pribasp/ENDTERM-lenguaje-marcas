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


