# solène interiors

> **Every empty room is a beginning.**

Hero de una sola pantalla para un estudio de interiorismo ficticio. Ves una habitación vacía y, al mover el puntero, un foco suave revela la misma habitación amueblada.

**Autor:** Ivan Requena Puig

## Capturas

> Son capturas de maquetación: el **gris** sustituye a la foto de la sala vacía y el **verde azulado** a la amueblada. Para generarlas con las fotos reales, ejecuta `python docs/capturas.py`.

### Escritorio (1440 × 900)
![Escritorio](docs/capturas/escritorio.png)

### Tablet (820 × 1000)
![Tablet](docs/capturas/tablet.png)

| Móvil | Menú móvil |
|---|---|
| ![Móvil](docs/capturas/movil.png) | ![Menú](docs/capturas/menu-movil.png) |

## Funcionalidades

- **Foco que sigue al cursor:** máscara radial de 420 px con seis paradas y movimiento suavizado (lerp 0.10).
- **Soporte táctil:** el foco sigue el dedo y empieza centrado.
- **Entrada animada:** zoom de la foto, titular que se enfoca, y botón y párrafo que suben. Después se limpia sola.
- **Menú a pantalla completa:** aparición escalonada; se cierra con el fondo, con un enlace o con `Escape`.
- **Diseño adaptable:** pensado primero para móvil, con cortes en 640, 768 y 1080 px.
- **Accesibilidad:** `prefers-reduced-motion`, foco visible, `aria-expanded` y enlaces del menú cerrado fuera del tabulador (`inert`).
- **Sin destello blanco** al cargar.

## Stack tecnológico

| Capa | Tecnología |
|---|---|
| Estructura | HTML5 semántico |
| Estilos | CSS3: variables, `mask-image`, `clamp()`, `backdrop-filter`, keyframes |
| Lógica | JavaScript sin frameworks: Pointer Events, `requestAnimationFrame` |
| Tipografía | Jost (Google Fonts). Syne y Playfair Display se cargan pero no se usan, según la especificación |
| Compilación | Ninguna |
| Capturas | Python + Playwright (opcional) |

## Estructura

```
solene-interiors/
├── index.html        Marcado
├── css/styles.css    Tokens, componentes, responsive y animaciones
├── js/head.js        Activa la entrada antes de pintar (bloqueante)
├── js/main.js        Entrada, menú y foco
├── docs/capturas.py  Generador de capturas
├── docs/capturas/    Imágenes del README
└── README.md
```

## Cómo ejecutarlo

Abre `index.html` en el navegador, o levanta un servidor local:

```bash
python -m http.server 8000
# http://localhost:8000
```

Necesita conexión a internet para las fuentes y las dos fotos (`media.kolpusites.com`).

## Personalización

| Qué | Dónde |
|---|---|
| Tamaño del foco | `SPOTLIGHT_R` en `js/main.js` y el `420px` de la máscara inicial en el CSS |
| Suavizado | `SMOOTHING` en `js/main.js` |
| Colores | Variables `:root` en `css/styles.css` |
| Fotos | `.layer-empty` y `.layer-reveal` (misma cámara y encuadre) |

## Diferencias con la especificación original

- Archivos separados en lugar de un único `index.html`.
- En móvil (<640 px) el botón está a `150px` del borde inferior, no a `80px`, porque el párrafo lo tapaba.
- El menú cerrado usa `inert`, y la página usa `100dvh` como altura mínima para evitar scroll en móviles.

## Limitaciones

- En pantallas de menos de 560 px de alto (móvil en horizontal) habrá scroll, por la altura mínima del hero.
- Los botones de navegación y «Book a consultation» no llevan a ningún destino todavía.
- Sin JavaScript, el foco queda fijo en el centro.

---

© 2026 Ivan Requena Puig
