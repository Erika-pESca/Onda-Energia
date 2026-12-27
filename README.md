# Onda Energía

Web de Onda Energía (luz y gas para pymes, grandes empresas, comunidades y hogares) hecha con [Astro](https://astro.build).
Es la recreación exacta del prototipo original: mismo diseño, textos, imágenes, animaciones y comportamiento.

## Requisitos

- Node.js 22.12 o superior.

## Comandos

| Comando | Qué hace |
| --- | --- |
| `npm install` | Instala las dependencias |
| `npm run dev` | Servidor de desarrollo en `http://localhost:4321` |
| `npm run build` | Genera el sitio estático en `dist/` |
| `npm run preview` | Sirve `dist/` en local |
| `npm run check` | Comprueba los tipos con `astro check` |

## Estructura

```text
public/
  favicon.svg                  Isotipo de Onda
src/
  pages/                       Una página .astro por URL (48 páginas)
    index.astro                /                       Inicio
    404.astro                  /404.html               Página no encontrada
    pymes/ grandes-empresas/ comunidades/ hogares/ colaboradores/
    sobre-onda/ legal/ gracias/
    zona-onda.astro · preguntas-frecuentes.astro · atencion-al-cliente.astro · altas-luz-empresas.astro
  layouts/
    BaseLayout.astro           <head>, fuentes, ClientRouter y lienzo de 1440 px
  components/
    comun/                     Cabecera, LogoOnda, PieDePagina, BotonContacto, Cookies
    formularios/               FormularioFactura, FormularioTejado, FormularioCaes, FormularioColaborar
    decoracion/                OlasHero, DefinicionesHero, SeparadorOnda, SeparadorLlama, IlustracionOndaDePuntos
    iconos/                    IsotipoOnda, IconoOnda, IconoLlama, IconoDesplegable…
    secciones/                 Secciones que se repiten (colaboradores, legal)
  imagenes/                    Fotos y logo, por temática (ver abajo)
  data/
    paginas.js                 Rutas, títulos, variante de color y lógica de cada página
    navegacion.js              Menús de la cabecera
    temas.js                   Paletas «luz» (azul) y «gas» (naranja)
  scripts/
    app.js                     Arranque en el navegador (montaje/desmontaje por página)
    motor/                     Plantillas {{ }}, enlaces de estado, eventos, escala y clase base
    logica/comun/              Cookies, formularios por pasos y efectos de ratón
    logica/paginas/            Estado de cada página (pestañas, acordeones, calculadoras…)
    animaciones/estela-logo.js Animación «la estela que enciende la marca»
  styles/
    base.css                   Estilos comunes
    temas/                     Estilos de cada familia de páginas (15 hojas)
```

Alias de importación (en `tsconfig.json`): `@components`, `@layouts`, `@imagenes`, `@styles`, `@data`, `@scripts`.

## Imágenes

Todas están en `src/imagenes/`, agrupadas por temática y con nombres descriptivos:

| Carpeta | Contenido |
| --- | --- |
| `marca/` | Logotipo |
| `paisajes/` | Costa de Vigo y Barcelona (cierres de página, Sobre Onda) |
| `negocios/` | Comercios, hostelería, talleres, oficinas (pymes) |
| `industria/` | Plantas, naves y subestaciones (grandes empresas) |
| `energia-solar/` | Paneles y autoconsumo |
| `instalaciones/` | Técnicos, cuadros eléctricos, calderas, climatización |
| `comunidades/` | Edificios, portales y vecinos |
| `hogares/` | Viviendas y familias |
| `equipo/` | Atención al cliente, reuniones, informes |
| `colaboradores/` | Inmobiliarias, agencias, asesores, administradores |

Cada imagen existe **una sola vez**. Si se usa en varias páginas, cada página la importa desde el mismo archivo, por ejemplo
`import costaDeVigoYBarcelonaAlAtardecer from '@imagenes/paisajes/costa-de-vigo-y-barcelona-al-atardecer.jpg'`.
Astro la publica una única vez en `dist/_astro/` con un nombre con hash (caché permanente).

## Cómo funciona

1. **HTML estático.** Cada página `.astro` contiene su marcado. Al compilar, `valoresIniciales(Logica)` ejecuta la lógica
   de la página y pinta el estado inicial: el HTML llega completo, sin esperar a JavaScript.
2. **Estado.** Los atributos que cambian con la interacción se escriben con ``{...b('style', `…{{clave}}…`)}``.
   Así se pinta el valor y se guarda la plantilla en `data-b-style`. Los textos usan `{...bt(…)}` y `{txt(…)}`.
3. **Interacción.** En el navegador, `scripts/app.js` carga la lógica de la página (`data-logica` en `#app`). Los elementos
   declaran sus manejadores con `data-ev-click`, `data-ev-mousemove`, etc. Cuando cambia el estado, `motor/enlaces.js`
   actualiza solo los atributos afectados, y así las transiciones CSS se disparan igual que en el original.
4. **Navegación.** `<ClientRouter />` cambia de página sin recargar (sin animación, como el original), y `prefetch`
   precarga al pasar el ratón. La estela del logo se reproduce al entrar en la web y al volver al inicio.
5. **Escala.** El diseño está maquetado a 1440 px y se escala con `zoom` al ancho de la ventana.

## Tareas habituales

- **Cambiar un texto:** edítalo en la página de `src/pages/…`, o en el componente si es común (cabecera, pie, formularios…).
- **Cambiar un enlace del menú:** `src/data/navegacion.js`.
- **Cambiar una URL:** `ruta` en `src/data/paginas.js` (y renombra el archivo de `src/pages/`).
- **Cambiar colores de luz/gas en los componentes comunes:** `src/data/temas.js`.
- **Sustituir una foto:** reemplaza el archivo en `src/imagenes/` manteniendo el nombre.
- **Publicar con sitemap:** pon el dominio en `site` dentro de `astro.config.mjs`.
