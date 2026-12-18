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

/* === Filtro demo para sesiones por modalidad ===== */
const filtro = document.querySelector("#filtro");
const filas = document.querySelectorAll("#sesiones tr");

filtro.addEventListener("change", function () {
    const elegida = filtro.value;

    filas.forEach(function (fila) {
        if (elegida === "todas" || fila.dataset.modalidad === elegida) {
            fila.hidden = false;   /* se muestra */
        } else {
            fila.hidden = true;    /* se oculta */
        }
    });
});

/* === Open-Meteo: mostrar tiempo en club ===== */
// Busca los elementos club y estadoTiempo en index.html
const club = document.querySelector("#club");
const estadoTiempo = document.querySelector("#estado-tiempo");
//Club que elige el usuario en el desplegable
club.addEventListener("change", async function () {
    // Si no se ha elegido ningún club, no hacer nada
    if (club.value === "") {
        return;
    }

    // (en index.html se le ha dado coordenadas). Separar latitud y longitud, y montar la dirección de la API
    const coordenadas = club.value.split(",");
    const url = "https://api.open-meteo.com/v1/forecast?latitude=" + coordenadas[0] +
        "&longitude=" + coordenadas[1] +
        "&current=temperature_2m,wind_speed_10m,precipitation";

    // Mensaje mientras espera
    estadoTiempo.textContent = "Cargando el tiempo…";

    /*Pedir los datos y esperar la respuesta*/    
    try {
        const respuesta = await fetch(url);
        const datos = await respuesta.json();

        /*Mostrar los datos*/
        document.querySelector("#temperatura").textContent = datos.current.temperature_2m + " °C";
        document.querySelector("#viento").textContent = datos.current.wind_speed_10m + " km/h";
        document.querySelector("#lluvia").textContent = datos.current.precipitation + " mm";

        /*Quitar el mensaje de carga*/
        estadoTiempo.textContent = "";
    } catch (error) {
        /*En caso de error*/
        estadoTiempo.textContent = "No se ha podido cargar el tiempo.";
    }
});

/*Lista de espera: mensaje de confirmación al apuntarse */
const formulario = document.querySelector("#formulario");
 /*Al darle a apuntarse, submit escucha y si no hay error en ningun campo, envia el mensaje de confirmación */
formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();
    document.querySelector("#mensaje").textContent = "¡Gracias! Te avisaremos cuando la aplicación esté disponible.";
    /*vaciar formulario una vez se ha apuntado correctamente*/
    formulario.reset();
});