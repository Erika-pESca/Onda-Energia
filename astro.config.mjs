// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

if (process.env.SITE_NOINDEX) process.env.PUBLIC_SITE_NOINDEX = process.env.SITE_NOINDEX;

export default defineConfig({
  // Dominio público: hace falta para el sitemap, las URL canónicas y los enlaces entre idiomas.
  // Se pasa al compilar (SITE_URL=https://…) o se escribe aquí cuando esté decidido.
  site: process.env.SITE_URL || undefined,
  output: 'static',
  trailingSlash: 'always',
  // El diseño original depende de los espacios entre etiquetas (botones y textos en línea):
  // no se comprime el HTML para que se vea exactamente igual.
  compressHTML: false,
  // Con <ClientRouter /> las páginas se precargan al pasar el ratón por un enlace
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  // Español sin prefijo (/pymes/), catalán y gallego con prefijo (/ca/pymes/, /gl/pymes/)
  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'ca', 'gl'],
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    sitemap({
      filter: (pagina) => !/\/(gracias|404)\//.test(pagina),
      i18n: { defaultLocale: 'es', locales: { es: 'es-ES', ca: 'ca-ES', gl: 'gl-ES' } },
    }),
  ],
});
