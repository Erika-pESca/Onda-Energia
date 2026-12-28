// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  // site: 'https://tu-dominio.com', // descoméntalo con el dominio real: sitemap y enlaces hreflang absolutos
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
      i18n: { defaultLocale: 'es', locales: { es: 'es-ES', ca: 'ca-ES', gl: 'gl-ES' } },
    }),
  ],
});
