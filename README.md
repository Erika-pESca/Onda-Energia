# Onda Energía

Web de Onda Energía (luz y gas para pymes, grandes empresas, comunidades y hogares) hecha con [Astro](https://astro.build).
Es la recreación exacta del prototipo original: mismo diseño, textos, imágenes, animaciones y comportamiento.
Está disponible en **español, catalán y gallego**.

## Requisitos

- Node.js 22.12 o superior.

## Comandos

| Comando | Qué hace |
| --- | --- |
| `npm install` | Instala las dependencias |
| `npm run dev` | Servidor de desarrollo en `http://localhost:4321` |
| `npm run build` | Valida las traducciones, genera el sitio en `dist/` y comprueba idiomas y enlaces |
| `npm run preview` | Sirve `dist/` en local |
| `npm run check` | Comprueba los tipos con `astro check` |
| `npm run i18n:validar` | Comprueba que los tres idiomas tienen todos los textos y son coherentes |
| `npm run i18n:exportar` | Crea `traducciones/revision.csv` para que lo revisen hablantes nativos |
| `npm run i18n:importar` | Carga `traducciones/revision.csv` revisado en los diccionarios y los valida |
| `npm run i18n:comprobar` | Revisa `dist/`: idioma de cada página, hreflang, selector de idioma y enlaces |

## Idiomas y URLs

| Idioma | Ejemplo de URL |
| --- | --- |
| Español (por defecto) | `/pymes/luz/` |
| Catalán | `/ca/pymes/luz/` |
| Gallego | `/gl/pymes/luz/` |

- El selector **ES · CA · GL** de la cabecera lleva siempre a la misma página en el otro idioma.
- No hay redirección automática por el idioma del navegador: manda la URL.
- Cada página declara su idioma (`<html lang>`) y enlaza sus otras versiones con `hreflang`.

## Estructura

```text
public/
  favicon.svg                  Isotipo de Onda
src/
  pages/
    [...ruta].astro            Genera las 144 páginas (48 × 3 idiomas) a partir de src/data/paginas.js
    404.astro                  Página no encontrada en español (/404.html)
  vistas/                      Contenido de cada página (una por URL, para los tres idiomas)
    index.astro · pymes/ · grandes-empresas/ · comunidades/ · hogares/ · colaboradores/ · …
  i18n/
    es/ ca/ gl/                Diccionarios con las mismas claves en los tres idiomas
      paginas/<pagina>.json    Textos de cada página
      componentes/<nombre>.json  Textos de cabecera, pie, formularios, cookies…
      navegacion.json          Menú de la cabecera
      meta.json                Títulos de pestaña y descripción
      logica.json              Textos que genera el JavaScript (resultados, «Archivo: …»)
    idiomas.js                 Idiomas del sitio y cómo se deduce el idioma de la URL
    traductor.js               t('clave'): busca el texto (y detiene la compilación si falta)
    logica.js                  Textos de la lógica que se usan en el navegador
  layouts/
    BaseLayout.astro           <head> en el idioma de la página, datos para buscadores y ClientRouter
  components/
    comun/                     Cabecera, LogoOnda, PieDePagina, BotonContacto, Cookies
    formularios/               FormularioFactura, FormularioTejado, FormularioCaes, FormularioColaborar
    decoracion/                OlasHero, DefinicionesHero, SeparadorOnda, SeparadorLlama, IlustracionOndaDePuntos
    iconos/                    IsotipoOnda, IconoOnda, IconoLlama, IconoDesplegable…
    secciones/                 Secciones que se repiten (colaboradores, legal)
  imagenes/                    Fotos y logo, por temática (ver abajo)
  data/
    paginas.js                 Ruta, vista, variante de color y lógica de cada página; rutaDe(id, idioma)
    navegacion.js              Estructura de los menús de la cabecera
    temas.js                   Paletas «luz» (azul) y «gas» (naranja)
  scripts/
    app.js                     Arranque en el navegador (montaje/desmontaje por página)
    motor/                     Plantillas {{ }}, enlaces de estado, eventos, menú del móvil, ventanas y clase base
    logica/comun/              Cookies, formularios por pasos y efectos de ratón
    logica/paginas/            Estado de cada página (pestañas, acordeones, calculadoras…)
    animaciones/estela-logo.js Animación «la estela que enciende la marca»
  styles/
    base.css                   Estilos comunes
    temas/                     Estilos de cada familia de páginas (15 hojas)
herramientas/i18n/             Validar, exportar, importar y comprobar las traducciones
traducciones/                  Hoja de revisión para los nativos (revision.csv)
```

Alias de importación (en `tsconfig.json`): `@components`, `@layouts`, `@vistas`, `@i18n`, `@imagenes`, `@styles`, `@data`, `@scripts`.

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

1. **Una vista, tres idiomas.** Cada archivo de `src/vistas/` contiene el marcado de una página. Los textos se piden con
   `t('clave')` al diccionario del idioma de la URL (`src/i18n/<idioma>/paginas/<pagina>.json`). Los enlaces internos
   usan `enlace('id-de-pagina')`, que devuelve la URL en el mismo idioma.
2. **HTML estático.** Al compilar, `valoresIniciales(Logica, idioma)` ejecuta la lógica de la página y pinta el estado
   inicial: el HTML llega completo, sin esperar a JavaScript.
3. **Estado.** Los atributos que cambian con la interacción se escriben con ``{...b('style', `…{{clave}}…`)}``.
   Así se pinta el valor y se guarda la plantilla en `data-b-style`. Los textos usan `{...bt(…)}` y `{txt(…)}`.
4. **Interacción.** En el navegador, `scripts/app.js` carga la lógica de la página (`data-logica` en `#app`) en su idioma
   (`data-idioma`). Los elementos declaran sus manejadores con `data-ev-click`, `data-ev-mousemove`, etc. Cuando cambia
   el estado, `motor/enlaces.js` actualiza solo los atributos afectados, y así las transiciones CSS se disparan igual que
   en el original.
5. **Navegación.** `<ClientRouter />` cambia de página sin recargar (sin animación, como el original), y `prefetch`
   precarga al pasar el ratón. La estela del logo se reproduce al entrar en la web y al volver al inicio.
6. **Diseño adaptable.** El diseño es de 1440 px y se adapta a cualquier ancho. `styles/medidas.css` tiene los tamaños
   de letra (`--f-*`), espacios (`--e-*`) y alturas (`--h-*`), que crecen solos; `styles/adaptable.css`, los cambios de
   disposición en tablet y móvil. En las rejillas, `--cols` son las columnas de escritorio y `--red` cómo se reducen.

## Traducciones: cómo no fallar

- **Mismas claves en los tres idiomas.** `npm run build` valida antes de compilar y se detiene si falta un texto,
  si una traducción está vacía o si cambia una etiqueta HTML (`<strong>`, `<span …>`) o un marcador (`{{E_n}}`, `{nombre}`).
- **Después de compilar** revisa que cada página tiene su idioma, que ningún enlace saca al visitante de su idioma y que el
  selector lleva a la página equivalente.
- **Revisión por nativos:**
  1. `npm run i18n:exportar` crea `traducciones/revision.csv` (se abre con Excel): una fila por texto distinto,
     con español, catalán, gallego y dónde se usa.
  2. Los revisores corrigen **solo** las columnas `ca` y `gl`, sin tocar las etiquetas HTML ni los `{{…}}`.
  3. `npm run i18n:importar` carga los cambios en todos los sitios donde aparece cada texto y valida el resultado.
- Las traducciones actuales al catalán y al gallego son **borradores** pendientes de esa revisión.

## Tareas habituales

- **Cambiar un texto:** edítalo en `src/i18n/<idioma>/…` (en los tres idiomas). Las claves no cambian.
- **Añadir un texto nuevo:** añade la clave a los diccionarios de `es`, `ca` y `gl`, y úsala con `t('clave')` en la vista.
- **Cambiar un enlace del menú:** estructura en `src/data/navegacion.js`; texto en `src/i18n/<idioma>/navegacion.json`.
- **Cambiar una URL:** `ruta` en `src/data/paginas.js` (las de catalán y gallego se derivan solas).
- **Cambiar colores de luz/gas en los componentes comunes:** `src/data/temas.js`.
- **Sustituir una foto:** reemplaza el archivo en `src/imagenes/` manteniendo el nombre.
- **Publicar:** pon el dominio en `site` dentro de `astro.config.mjs`; así el sitemap y los enlaces `hreflang` usan
  URLs absolutas.

## Publicar

- **Web pública:** `SITE_URL=https://dominio.com npm run build` y se sube el contenido de `dist/`. Sin `SITE_URL` no hay sitemap ni URL canónicas.
- **Copia de revisión (no se indexa):** `npm run build:revision -- https://new.dominio.com`.
- **Teléfono y WhatsApp:** `src/data/contacto.js` (ahora son números de ejemplo).
- **Formularios:** envían a `public/api/enviar-formulario.php` (PHP 8.1+, Resend o SMTP). La configuración va fuera de
  `public_html`: copiar `config/onda-forms-config.example.php` como `onda-forms-config.php` y rellenarla. Nunca se sube
  al repositorio. Mientras no exista, el formulario avisa de que no se ha podido enviar.
- En `npm run dev` no hay PHP: los formularios muestran ese mismo aviso.
