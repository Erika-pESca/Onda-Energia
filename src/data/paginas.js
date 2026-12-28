/**
 * Todas las páginas del sitio (los títulos están en src/i18n/<idioma>/meta.json).
 *   ruta:     URL en español; en catalán y gallego se antepone /ca o /gl (ver rutaDe).
 *   vista:    archivo de src/vistas/ con el contenido de la página.
 *   variante: 'luz' (azul), 'gas' (naranja) o 'colaboradores' (fondo oscuro).
 *   seccion:  elemento del menú principal que se marca como activo.
 *   logica:   archivo de src/scripts/logica/paginas/ con el estado de la página.
 *
 * @typedef {{ ruta: string, vista: string, variante: 'luz' | 'gas' | 'colaboradores', seccion: string | null, logica: string }} Pagina
 */
import { idiomaPorDefecto } from '../i18n/idiomas.js';

/** @type {Record<string, Pagina>} */
export const paginas = {
  'inicio': { ruta: '/', vista: 'index', variante: 'luz', seccion: "inicio", logica: 'inicio' },
  'error-404': { ruta: '/404.html', vista: '404', variante: 'luz', seccion: null, logica: 'informativa' },
  'altas-luz-empresas': { ruta: '/altas-luz-empresas/', vista: 'altas-luz-empresas', variante: 'luz', seccion: "pymes", logica: 'altas-luz-empresas' },
  'atencion-al-cliente': { ruta: '/atencion-al-cliente/', vista: 'atencion-al-cliente', variante: 'luz', seccion: null, logica: 'informativa' },
  'colaboradores': { ruta: '/colaboradores/', vista: 'colaboradores/index', variante: 'colaboradores', seccion: null, logica: 'colaboradores' },
  'colaboradores-administradores-de-fincas': { ruta: '/colaboradores/administradores-de-fincas/', vista: 'colaboradores/administradores-de-fincas', variante: 'colaboradores', seccion: null, logica: 'colaboradores-administradores-de-fincas' },
  'colaboradores-agencias-de-marketing': { ruta: '/colaboradores/agencias-de-marketing/', vista: 'colaboradores/agencias-de-marketing', variante: 'colaboradores', seccion: null, logica: 'colaboradores-agencias-de-marketing' },
  'colaboradores-asesores-energeticos': { ruta: '/colaboradores/asesores-energeticos/', vista: 'colaboradores/asesores-energeticos', variante: 'colaboradores', seccion: null, logica: 'colaboradores-asesores-energeticos' },
  'colaboradores-empresas-de-servicios': { ruta: '/colaboradores/empresas-de-servicios/', vista: 'colaboradores/empresas-de-servicios', variante: 'colaboradores', seccion: null, logica: 'colaboradores-empresas-de-servicios' },
  'colaboradores-inmobiliarias': { ruta: '/colaboradores/inmobiliarias/', vista: 'colaboradores/inmobiliarias', variante: 'colaboradores', seccion: null, logica: 'colaboradores-inmobiliarias' },
  'comunidades': { ruta: '/comunidades/', vista: 'comunidades/index', variante: 'luz', seccion: "comunidades", logica: 'comunidades' },
  'comunidades-administradores-de-fincas': { ruta: '/comunidades/administradores-de-fincas/', vista: 'comunidades/administradores-de-fincas', variante: 'luz', seccion: "comunidades", logica: 'comunidades-administradores-de-fincas' },
  'comunidades-autoconsumo-colectivo': { ruta: '/comunidades/autoconsumo-colectivo/', vista: 'comunidades/autoconsumo-colectivo', variante: 'luz', seccion: "comunidades", logica: 'comunidades-autoconsumo-colectivo' },
  'comunidades-caes': { ruta: '/comunidades/caes/', vista: 'comunidades/caes', variante: 'luz', seccion: "comunidades", logica: 'comunidades-caes' },
  'comunidades-gas': { ruta: '/comunidades/gas/', vista: 'comunidades/gas', variante: 'gas', seccion: "comunidades", logica: 'comunidades-gas' },
  'comunidades-luz': { ruta: '/comunidades/luz/', vista: 'comunidades/luz', variante: 'luz', seccion: "comunidades", logica: 'comunidades-luz' },
  'gracias-autoconsumo': { ruta: '/gracias/autoconsumo/', vista: 'gracias/autoconsumo', variante: 'luz', seccion: null, logica: 'informativa' },
  'gracias-caes': { ruta: '/gracias/caes/', vista: 'gracias/caes', variante: 'luz', seccion: null, logica: 'informativa' },
  'gracias-colaboradores': { ruta: '/gracias/colaboradores/', vista: 'gracias/colaboradores', variante: 'luz', seccion: null, logica: 'informativa' },
  'gracias-energia': { ruta: '/gracias/energia/', vista: 'gracias/energia', variante: 'luz', seccion: null, logica: 'informativa' },
  'gracias-zona-onda': { ruta: '/gracias/zona-onda/', vista: 'gracias/zona-onda', variante: 'luz', seccion: null, logica: 'informativa' },
  'grandes-empresas': { ruta: '/grandes-empresas/', vista: 'grandes-empresas/index', variante: 'luz', seccion: "grandes-empresas", logica: 'grandes-empresas' },
  'grandes-empresas-auditoria-energetica': { ruta: '/grandes-empresas/auditoria-energetica/', vista: 'grandes-empresas/auditoria-energetica', variante: 'luz', seccion: "grandes-empresas", logica: 'grandes-empresas-auditoria-energetica' },
  'grandes-empresas-autoconsumo-industrial': { ruta: '/grandes-empresas/autoconsumo-industrial/', vista: 'grandes-empresas/autoconsumo-industrial', variante: 'luz', seccion: "grandes-empresas", logica: 'grandes-empresas-autoconsumo-industrial' },
  'grandes-empresas-caes': { ruta: '/grandes-empresas/caes/', vista: 'grandes-empresas/caes', variante: 'luz', seccion: "grandes-empresas", logica: 'grandes-empresas-caes' },
  'grandes-empresas-gas': { ruta: '/grandes-empresas/gas/', vista: 'grandes-empresas/gas', variante: 'gas', seccion: "grandes-empresas", logica: 'grandes-empresas-gas' },
  'grandes-empresas-luz': { ruta: '/grandes-empresas/luz/', vista: 'grandes-empresas/luz', variante: 'luz', seccion: "grandes-empresas", logica: 'grandes-empresas-luz' },
  'grandes-empresas-ppa': { ruta: '/grandes-empresas/ppa-agregado/', vista: 'grandes-empresas/ppa-agregado', variante: 'luz', seccion: "grandes-empresas", logica: 'grandes-empresas-ppa' },
  'hogares': { ruta: '/hogares/', vista: 'hogares/index', variante: 'luz', seccion: "hogares", logica: 'hogares' },
  'hogares-gas': { ruta: '/hogares/gas/', vista: 'hogares/gas', variante: 'gas', seccion: "hogares", logica: 'hogares-gas' },
  'hogares-kit-solar': { ruta: '/hogares/kit-solar/', vista: 'hogares/kit-solar', variante: 'luz', seccion: "hogares", logica: 'hogares-kit-solar' },
  'hogares-luz': { ruta: '/hogares/luz/', vista: 'hogares/luz', variante: 'luz', seccion: "hogares", logica: 'hogares-luz' },
  'legal-accesibilidad': { ruta: '/legal/accesibilidad/', vista: 'legal/accesibilidad', variante: 'luz', seccion: null, logica: 'legal' },
  'legal-aviso-legal': { ruta: '/legal/aviso-legal/', vista: 'legal/aviso-legal', variante: 'luz', seccion: null, logica: 'legal' },
  'legal-condiciones-de-contratacion': { ruta: '/legal/condiciones-de-contratacion/', vista: 'legal/condiciones-de-contratacion', variante: 'luz', seccion: null, logica: 'legal' },
  'legal-condiciones-de-tarifas': { ruta: '/legal/condiciones-de-tarifas/', vista: 'legal/condiciones-de-tarifas', variante: 'luz', seccion: null, logica: 'legal' },
  'legal-cookies': { ruta: '/legal/cookies/', vista: 'legal/cookies', variante: 'luz', seccion: null, logica: 'legal' },
  'legal-privacidad': { ruta: '/legal/privacidad/', vista: 'legal/privacidad', variante: 'luz', seccion: null, logica: 'legal' },
  'preguntas-frecuentes': { ruta: '/preguntas-frecuentes/', vista: 'preguntas-frecuentes', variante: 'luz', seccion: null, logica: 'preguntas-frecuentes' },
  'pymes': { ruta: '/pymes/', vista: 'pymes/index', variante: 'luz', seccion: "pymes", logica: 'pymes' },
  'pymes-auditoria-energetica': { ruta: '/pymes/auditoria-energetica/', vista: 'pymes/auditoria-energetica', variante: 'luz', seccion: "pymes", logica: 'pymes-auditoria-energetica' },
  'pymes-autoconsumo': { ruta: '/pymes/autoconsumo/', vista: 'pymes/autoconsumo', variante: 'luz', seccion: "pymes", logica: 'pymes-autoconsumo' },
  'pymes-caes': { ruta: '/pymes/caes/', vista: 'pymes/caes', variante: 'luz', seccion: "pymes", logica: 'pymes-caes' },
  'pymes-gas': { ruta: '/pymes/gas/', vista: 'pymes/gas', variante: 'gas', seccion: "pymes", logica: 'pymes-gas' },
  'pymes-luz': { ruta: '/pymes/luz/', vista: 'pymes/luz', variante: 'luz', seccion: "pymes", logica: 'pymes-luz' },
  'quienes-somos': { ruta: '/sobre-onda/quienes-somos/', vista: 'sobre-onda/quienes-somos', variante: 'luz', seccion: "sobre-onda", logica: 'quienes-somos' },
  'transparencia': { ruta: '/sobre-onda/transparencia/', vista: 'sobre-onda/transparencia', variante: 'luz', seccion: "sobre-onda", logica: 'transparencia' },
  'zona-onda': { ruta: '/zona-onda/', vista: 'zona-onda', variante: 'luz', seccion: "zona-onda", logica: 'zona-onda' },
};

/**
 * URL de una página en un idioma: /pymes/luz/ · /ca/pymes/luz/ · /gl/pymes/luz/
 * @param {string} id      clave de `paginas`
 * @param {string} [idioma] 'es' | 'ca' | 'gl'
 */
export function rutaDe(id, idioma = idiomaPorDefecto) {
  const pagina = paginas[id];
  if (!pagina) throw new Error(`Página desconocida: ${id}`);
  if (idioma === idiomaPorDefecto) return pagina.ruta;
  if (id === 'error-404') return `/${idioma}/404/`;
  return `/${idioma}${pagina.ruta}`;
}
