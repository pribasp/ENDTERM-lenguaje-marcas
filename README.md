# Tirómetro

![Logo de Tirómetro](assets/logo.svg)

El proyecto presenta una página web para anunciar una futura aplicación que saldrá al mercado, destinada a los tiradores deportivos, como diario para registrar sus entrenamientos y competiciones. 

**Página publicada**: [tirometro.vercel.app](https://tirometro.vercel.app)

## Planificación y roadmap
El desarrollo del proyecto endterm se ha dividido en las siguientes fases:

### Fase 1: Diseño y estructura (estado:completado)
- [OK] Definición de la temática, el público objetivo y el alcance.
- [OK] Logo, paleta de colores y tipografías.
- [OK] Bocetos de las versiones móvil y escritorio.
- [OK] Repositorio en GitHub con la estructura de carpetas.
- [OK] Estructura HTML semántica: menú, secciones, tabla y formulario.
- [OK] Diseño CSS adaptado a móvil y escritorio.

### Fase 2: Interactividad (estado: en proceso)
- [OK] Publicación en Vercel
- [OK] Menú desplegable en el móvil y marca de la sección activa.
- [OK] Modo claro y oscuro.
- [OK] Filtro de sesiones por modalidad.
- [OK] Consulta del tiempo con la API de Open-Meteo.
- [OK] Mensaje de confirmación del formulario.

### Fase 3: Mejoras (estado: pendiente de definir)
- [ ] Prueba piloto

## Esquemas / Bocetos

### Móvil
![Boceto para la versión móvil](assets/boceto-mobile.jpg)

### Desktop
![Boceto para la versión de escritorio](assets/boceto-escritorio.jpg)

## Ficha técnica
| Requisitos | Descripción del requisito | Respuesta |
|---|---|---|
| **Temática** | Define de manera clara la temática sobre la que desarrollarás tu web. | Web de presentación de Tirómetro, una futura aplicación móvil que servirá a los tiradores deportivos como diario para registrar entrenamientos y competiciones. |
| **Objetivo** | Establece los objetivos funcionales que esperas alcanzar con tu aplicación interactiva. | Dar a conocer la aplicación antes de su lanzamiento. En la web, el usuario podrá llevar a cabo las siguientes acciones:<br>1. Conocer la herramienta y sus funcionalidades principales.<br>2. Probar una pequeña demo con datos de ejemplo (filtrar sesiones por modalidad, resultados de registros, consultar el tiempo en la ubicación de clubs).<br>3. Apuntarse a la lista de espera mediante formulario, indicando si es tirador, club o empresa del sector, para recibir información y novedades de la aplicación. |
| **Target** | Público objetivo (edad, sector profesional, intereses, etc.). | El público objetivo principal son tiradores deportivos de cualquier modalidad (tiro con arco, armas de aire comprimido, armas de fuego…), aficionados o de competición, con la edad que exija la normativa de cada modalidad.<br>El target secundario son clubs y empresas del sector. |
| **Alcance** | Determina el alcance conceptual del proyecto (local, nacional o mundial). | Alcance nacional. La web está en español y se dirige a tiradores y clubs ubicados en España. |
| **Nombre del sitio** | Define un título comercial y atractivo para tu aplicación. | Tirómetro, tu diario de tiro. |
| **Logo del sitio** | Elige o diseña un logotipo que represente la identidad visual de tu web. | ![Logo de Tirómetro](assets/logo.svg)<br>Archivo: `assets/logo.svg` |
| **Paleta de colores** | Define tu paleta de colores. Se recomienda usar la herramienta https://www.materialpalette.com/. | Color primario: gris `#616161`<br>Color de acento: naranja `#FF9800`<br>Texto `#212121`, fondo `#F5F5F5`, superficie `#FFFFFF`, bordes `#757575`, avisos `#E8E8E8`, divisor `#BDBDBD`<br>Validación: correcto `#2E7D32`, error `#C62828`<br>![Paleta de colores de Tirómetro](assets/paleta-colores.png) |
| **Nombre y URL API externa** | Endpoint o servicio API público que consumirá la aplicación. Añadir el nombre y la URL del endpoint que usaréis en vuestro código. | API para obtener datos del tiempo (para la demo de la funcionalidad: consultar el tiempo en la ubicación de clubs).<br>Open-Meteo: `https://api.open-meteo.com/v1/forecast` |
| **Tipografía principal** | Elegir la tipografía para los títulos y encabezados (fuente y tamaños sugeridos). | Título 1: Montserrat 32px<br>Título 2: Montserrat 24px<br>Título 3: Montserrat 18px |
| **Tipografía secundaria** | Elegir la tipografía para los textos de párrafo y cuerpo de contenido. Su tamaño mínimo recomendado debe ser de 16px (1rem). | Texto: Open Sans 16px (1rem), en normal (400) y seminegrita (600). |
| **Repositorio GitHub** | Enlace URL del repositorio público en GitHub. | https://github.com/pribasp/ENDTERM-lenguaje-marcas |
| **Despliegue Vercel** | Enlace URL público de la aplicación operativa en Vercel (tarea 5). | https://tirometro.vercel.app |

## Funcionamiento de la web
Tirómetro es una web de una sola página, divida en cinco secciones (inicio, funciones, demo, lista de espera, quiénes somos), que presenta una futura aplicación móvil. A continuación, se detallan las secciones.

![Web versión escritorio](assets/capturas/escritorio.png)

### Menú inicial
- **Menú de navegación**: enlaces de las diferentes secciones dentro de la página.
- **Menú de navegación móvil**: en el formato móvil, se define un botón "Menú", dentr del cual se ubican las diferentes secciones. Cuando está abierto, el botón cambia a "Cerrar", para facilitar la salida de menú desde dispositivos móviles en caso de no seleccionar ninguna sección. Si se selecciona una sección, el menú se cierra solo.
- **Modo oscuro**: el menú dispone también de un botón para modificar la apariencia de la página a oscuro. El claro es por defecto. En el modo oscuro, el botón cambia a "Modo claro" para permitir volver a la visibilidad en claro.

Comportamientos interactivos: 
- Al pasar el ratón por un enlace, botón o tarjeta -> cambio de fondo o sombra.
- Al pulsar el enlace del menú -> en el menú, se indica con una linea en naranja y se va a la sección directamente.
- Al pulsar "Menú/Cerrar" en dispositivo móvil -> se despliega/recoge el menú.
- Al pulsar "Modo oscuro/Modo claro" -> se cambia los colores de toda la página.

![Menú desplegado en el móvil](assets/capturas/menu-movil-desplegado.png)
![Página en modo oscuro](assets/capturas/movil-menu-oscuro.png)
![Página en modo claro](assets/capturas/movil-menu-claro.png)

### Inicio
Se presenta la aplicación, con una breve descripción y una imagen. El botón "Apuntate a la lista de espera y no te pierdas ninguna novedad" redirige al formulario (sección: lista de espera).

![Inicio en móvil](assets/capturas/inicio-movil.png)
![Inicio en escritorio](assets/capturas/inicio-escritorio.png)

Comportamientos interactivos (botón "Apuntate..."):
- Al pasar el ratón por un enlace, botón o tarjeta -> cambio de fondo o sombra.

### Funciones
Se presentan, en formato tarjeta, las cuatro funcionalidades principales que permitirá la aplicación en su primera versión:
1. Registrar sesiones
2. Guardar competiciones
3. Ver estadísticas
4. Consultar clubs.

![Funciones](assets/capturas/funciones-escritorio.png)

Comportamientos interactivos:
- Al pasar el ratón por un enlace, botón o tarjeta -> cambio de fondo o sombra.

### Demo
La sección demo muestra dos de las funciones de la futura aplicación con datos de ejemplo: registros y tiempo.

#### Registros
Tabla de registros que muestra las sesiones de entrenamiento y competición que se podrán registrar. No se ha incluido la opción que el usuario pueda añadir datos manualmente. Sólo muestra cómo quedan los registros recogidos. Permite filtrar por modalidades.

#### Tiempo
Se muestra el tiempo al ejegir un club. Para la demo se han incluido datos de prueba de ciudades, no de clubes específicos. Se consultan los datos del tiempo a Open-Meteo (API). Se muestran datos de temperatura, velocidad del viento y lluvia en ese momento.

![Tabla de sesiones filtrada por modalidad + Tiempo en Barcelona](assets/capturas/prueba-demo.png)

Comportamientos interactivos:
- Al elegir una modalidad en la tabla -> se filtra y se muestran sólo los resultados de esa modalidad.
- Al elegir un club -> se carga el tiempo desde Open-Meteo, con aviso de carga o de error.

### Lista de espera
Se presenta un formulario para apuntarse para recibir novedades sobre la aplicción. Pide tres datos: nombre, correo electrónico y categoría (tirador, club o empresa).

Características de formulario:
- **Validación de los datos**: al rellenar un campo, se marca en rojo si no se cumplen los requisitos mínimos.
- **Restricción de envío**: no se permite enviar el formulario hasta que los tres campos estan correctos (borde en verde).
- **Mensaje de confirmación**: al enviar el formulario, se devuelve un mensaje de confirmación del envío. 

Atención: al tratarse de un proyecto académico, los datos no se guardan ni se envían.

![Formulario con campos sin error](assets/capturas/formulario-correcto.png)
![Formulario con campos con error](assets/capturas/formulario-error.png)
![Mensaje de confirmación en formulario](assets/capturas/formulario-confirmacion.png)

Comportamientos interactivos:
- Al escribir en el formulario -> borde en verde si se cumplen los criterios o en rojo y mensaje de error.
- Al enviar el formulario -> aparece un mensaje de confirmació y se vacían los campos del formulario.


### Quiénes somos
Explica brevemente el origen del proyecto. 


## Tecnologías
**HTML**: estructura y contenido de la página
**CSS**: diseño isual y adaptación a móvil y escritorio
**Open-Meteo**: API con los datos del tiempo.
**Google Fonts**: tipografías a utilizar.
**JavaScript** : modo oscuro, filtro, tiempo y formulario.
**Git** / **GitHub**: control de versiones.
**Vercel**: publicación en la web. 


## Declaración Transparente de IA
Usos de la IA:
1. Asistencia en la creación y mejora de los bocetos y la paleta de colores (Canva / Claude)
2. Formato Markdown para la tabla de requisitos (Claude)
3. Creación de logo e imagenes para la página (Canva / Claude)
4. Ejemplos y explicaciones sobre HTML y CSS (Claude)
5. Corrección del código y su corrección (Claude)
6. Resolución de errores y explicación de éstos (Claude)
7. Ayuda en la configuración de la API Open-Meteo y resolución de fallos (Claude)


## Autoría
- **Alumna**: Paula Ribas.
- **Datos meteorológicos**: Open-Meteo.