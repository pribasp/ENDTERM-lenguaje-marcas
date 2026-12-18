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


