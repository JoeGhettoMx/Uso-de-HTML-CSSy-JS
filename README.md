# Uso-de-HTML-CSSy-JS
El objetivo de esta actividad es que el estudiante desarrolle una página web adaptable (landing page) que funcione correctamente en diferentes dispositivos (móvil, tableta y escritorio), aplicando técnicas de Flexbox, Grid y media queries, usando HTML semántico y buenas prácticas de CSS.

# Portafolio Personal — Caribe Telecom Mx

Proyecto entregable para el curso **Páginas Web**. Sitio web funcional e interactivo
construido con HTML5, CSS3 y JavaScript, con integración de la **API de Canvas**,
**Forms API** (validación) y **Web Storage** (`localStorage`).

##  Estructura de carpetas

```
portafolio-caribe-telecom/
├── index.html          → estructura semántica de todo el sitio
├── css/
│   └── styles.css      → hoja de estilos externa (todo el diseño vive aquí)
├── js/
│   └── main.js          → interactividad: menú, Canvas, validación y Storage
├── img/
│   └── favicon.svg      → ícono del sitio
└── README.md
```

Para verlo, abre `index.html` directamente en el navegador (doble clic), o súbelo
a CodePen/VS Code + Live Server. No requiere servidor ni instalación de nada.



**1. Secciones del Portafolio Personal**
- `#inicio` — presentación general con hero y "tarjeta de señal" animada.
- `#sobre-mi` — usa `<article>`, `<figure>` + `<figcaption>` y `<address>` tal como pide la rúbrica.
- `#proyectos` — usa la **API de Canvas**: lienzo interactivo donde el usuario dibuja una
  topología de red haciendo clic (evento `click` + `getContext('2d')`, `arc`, `lineTo`, etc.).
- `#contacto` — formulario con **Forms API**: atributos `required`, `pattern`, `type="email"`,
  `minlength`, validación en tiempo real con `checkValidity()` y mensajes de error personalizados.
- **Web Storage**: cada mensaje enviado se guarda con `localStorage.setItem()` y se
  lista de nuevo al recargar la página con `localStorage.getItem()`.

**2. Estructura del proyecto**
- Etiquetas semánticas: `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`,
  `<figure>`, `<figcaption>`, `<address>`, `<aside>`, `<footer>`.
- CSS externo en `css/styles.css` (nada de estilos en línea).
- Efectos CSS3: `box-shadow` (tarjetas), `border-radius` (tarjetas y botones),
  `transform` (hover en tarjetas y botones), `transition` (todas las interacciones).
- JavaScript con eventos DOM: `click`, `submit`, `blur`, `input`, `DOMContentLoaded`.
- Carpetas separadas: `css/`, `js/`, `img/`.
- 3 puntos de quiebre responsive (`max-width: 480px` implícito como base,
  `min-width: 481px` para tablet, `min-width: 769px` para escritorio).

##  Identidad visual

- **Paleta:** navy profundo (`#071b26`), señal turquesa (`#2fe0c0`), acento coral (`#ff7a5c`),
  arena cálida (`#f4ede1`) — referencia al Caribe + estética técnica de redes.
- **Tipografía:** Space Grotesk (encabezados), Inter (texto), Roboto Mono (datos/etiquetas técnicas).
- **Elemento distintivo:** la "tarjeta de señal" animada en el hero y el lienzo de
  topología de red interactivo en Proyectos.

##  Personalización rápida

- Cambia nombre/correo en `<address>` (sección Sobre mí) y en el footer.
- Ajusta los textos de `#proyectos > .projects-grid` por tus proyectos reales.
- Los colores están centralizados como variables CSS al inicio de `styles.css` (`:root`),
  así que puedes cambiar toda la paleta editando solo esas líneas.
