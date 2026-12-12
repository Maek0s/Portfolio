# Portfolio · Marcos Zahonero

<h3><a href="https://maek0s.github.io/Portfolio/">https://maek0s.github.io/Portfolio/</a></h3>

Mi portfolio personal como desarrollador especializado en **Kotlin y Jetpack Compose**, con experiencia en aplicaciones y **APIs REST en C#**. Recoge mi stack, mi experiencia, mis proyectos y mi formación.

<!-- TODO: añadir una captura de la web, p. ej. ![Captura del portfolio](src/imgs/captura.png) -->

## Características

- Modo claro y oscuro con interruptor. Recuerda tu elección y, si no eliges, sigue la preferencia del sistema.
- Diseño responsive pensado primero para móvil, con menú desplegable en pantallas pequeñas.
- La sección visible se resalta en el menú mientras haces scroll.
- Accesible: HTML semántico, navegación por teclado, enlace para saltar al contenido, contraste AA y avisos para lectores de pantalla.
- Respeta `prefers-reduced-motion`.
- Botón para copiar el correo al portapapeles.

## Tecnologías

- HTML, CSS y JavaScript vanilla, sin frameworks ni paso de build.
- Tipografías [Inter](https://rsms.me/inter/) y [JetBrains Mono](https://www.jetbrains.com/lp/mono/) desde Google Fonts.
- Logos de tecnologías de [Devicon](https://devicon.dev/) e iconos SVG en línea (estilo [Lucide](https://lucide.dev/)).
- Desplegado en GitHub Pages.

## Ver en local

No hace falta instalar nada: abre `index.html` en el navegador, o sírvelo con cualquier servidor estático:

```bash
npx serve .
```

## Estructura

```
index.html        Página principal (incluye el sprite de iconos SVG)
styles/index.css  Estilos: tokens de diseño y temas claro/oscuro en :root
js/index.js       Tema, menú móvil, sección activa, animaciones y copiar correo
src/imgs/         Logos de empresas y proyectos
```
