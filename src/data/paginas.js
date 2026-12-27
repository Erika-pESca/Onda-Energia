/**
 * Todas las páginas del sitio.
 *   ruta:     URL pública.
 *   titulo:   título de la pestaña (se añade « · Onda Energía»).
 *   variante: 'luz' (azul), 'gas' (naranja) o 'colaboradores' (fondo oscuro).
 *   seccion:  elemento del menú principal que se marca como activo.
 *   logica:   archivo de src/scripts/logica/paginas/ con el estado de la página.
 */
/**
 * @typedef {{ ruta: string, titulo: string, variante: 'luz' | 'gas' | 'colaboradores', seccion: string | null, logica: string }} Pagina
 */

/** @type {Record<string, Pagina>} */
export const paginas = {
  'inicio': { ruta: '/', titulo: "Inicio", variante: 'luz', seccion: "inicio", logica: 'inicio' },
  'error-404': { ruta: '/404.html', titulo: "404 · página no encontrada", variante: 'luz', seccion: null, logica: 'informativa' },
  'altas-luz-empresas': { ruta: '/altas-luz-empresas/', titulo: "Altas de luz para empresas", variante: 'luz', seccion: "pymes", logica: 'altas-luz-empresas' },
  'atencion-al-cliente': { ruta: '/atencion-al-cliente/', titulo: "Atención al cliente", variante: 'luz', seccion: null, logica: 'informativa' },
  'colaboradores': { ruta: '/colaboradores/', titulo: "Colaboradores (principal)", variante: 'colaboradores', seccion: null, logica: 'colaboradores' },
  'colaboradores-administradores-de-fincas': { ruta: '/colaboradores/administradores-de-fincas/', titulo: "Colaboradores · Administradores de fincas", variante: 'colaboradores', seccion: null, logica: 'colaboradores-administradores-de-fincas' },
  'colaboradores-agencias-de-marketing': { ruta: '/colaboradores/agencias-de-marketing/', titulo: "Colaboradores · Agencias de marketing", variante: 'colaboradores', seccion: null, logica: 'colaboradores-agencias-de-marketing' },
  'colaboradores-asesores-energeticos': { ruta: '/colaboradores/asesores-energeticos/', titulo: "Colaboradores · Asesores energéticos", variante: 'colaboradores', seccion: null, logica: 'colaboradores-asesores-energeticos' },
  'colaboradores-empresas-de-servicios': { ruta: '/colaboradores/empresas-de-servicios/', titulo: "Colaboradores · Empresas de servicios", variante: 'colaboradores', seccion: null, logica: 'colaboradores-empresas-de-servicios' },
  'colaboradores-inmobiliarias': { ruta: '/colaboradores/inmobiliarias/', titulo: "Colaboradores · Inmobiliarias", variante: 'colaboradores', seccion: null, logica: 'colaboradores-inmobiliarias' },
  'comunidades': { ruta: '/comunidades/', titulo: "Comunidades", variante: 'luz', seccion: "comunidades", logica: 'comunidades' },
  'comunidades-administradores-de-fincas': { ruta: '/comunidades/administradores-de-fincas/', titulo: "Administradores de fincas y multipunto", variante: 'luz', seccion: "comunidades", logica: 'comunidades-administradores-de-fincas' },
  'comunidades-autoconsumo-colectivo': { ruta: '/comunidades/autoconsumo-colectivo/', titulo: "Comunidades · Autoconsumo colectivo", variante: 'luz', seccion: "comunidades", logica: 'comunidades-autoconsumo-colectivo' },
  'comunidades-caes': { ruta: '/comunidades/caes/', titulo: "Comunidades · CAEs", variante: 'luz', seccion: "comunidades", logica: 'comunidades-caes' },
  'comunidades-gas': { ruta: '/comunidades/gas/', titulo: "Comunidades · Tarifas de gas", variante: 'gas', seccion: "comunidades", logica: 'comunidades-gas' },
  'comunidades-luz': { ruta: '/comunidades/luz/', titulo: "Comunidades · Tarifas de luz", variante: 'luz', seccion: "comunidades", logica: 'comunidades-luz' },
  'gracias-autoconsumo': { ruta: '/gracias/autoconsumo/', titulo: "Gracias · autoconsumo", variante: 'luz', seccion: null, logica: 'informativa' },
  'gracias-caes': { ruta: '/gracias/caes/', titulo: "Gracias · CAEs", variante: 'luz', seccion: null, logica: 'informativa' },
  'gracias-colaboradores': { ruta: '/gracias/colaboradores/', titulo: "Gracias · colaboradores", variante: 'luz', seccion: null, logica: 'informativa' },
  'gracias-energia': { ruta: '/gracias/energia/', titulo: "Gracias · energía", variante: 'luz', seccion: null, logica: 'informativa' },
  'gracias-zona-onda': { ruta: '/gracias/zona-onda/', titulo: "Gracias · Zona Onda", variante: 'luz', seccion: null, logica: 'informativa' },
  'grandes-empresas': { ruta: '/grandes-empresas/', titulo: "Grandes empresas", variante: 'luz', seccion: "grandes-empresas", logica: 'grandes-empresas' },
  'grandes-empresas-auditoria-energetica': { ruta: '/grandes-empresas/auditoria-energetica/', titulo: "Grandes empresas · Auditoría energética", variante: 'luz', seccion: "grandes-empresas", logica: 'grandes-empresas-auditoria-energetica' },
  'grandes-empresas-autoconsumo-industrial': { ruta: '/grandes-empresas/autoconsumo-industrial/', titulo: "Grandes empresas · Autoconsumo industrial", variante: 'luz', seccion: "grandes-empresas", logica: 'grandes-empresas-autoconsumo-industrial' },
  'grandes-empresas-caes': { ruta: '/grandes-empresas/caes/', titulo: "Grandes empresas · CAEs", variante: 'luz', seccion: "grandes-empresas", logica: 'grandes-empresas-caes' },
  'grandes-empresas-gas': { ruta: '/grandes-empresas/gas/', titulo: "Grandes empresas · Tarifas de gas", variante: 'gas', seccion: "grandes-empresas", logica: 'grandes-empresas-gas' },
  'grandes-empresas-luz': { ruta: '/grandes-empresas/luz/', titulo: "Grandes empresas · Tarifas de luz", variante: 'luz', seccion: "grandes-empresas", logica: 'grandes-empresas-luz' },
  'grandes-empresas-ppa': { ruta: '/grandes-empresas/ppa-agregado/', titulo: "Grandes empresas · PPA agregado", variante: 'luz', seccion: "grandes-empresas", logica: 'grandes-empresas-ppa' },
  'hogares': { ruta: '/hogares/', titulo: "Hogares", variante: 'luz', seccion: "hogares", logica: 'hogares' },
  'hogares-gas': { ruta: '/hogares/gas/', titulo: "Hogares · Tarifas de gas", variante: 'gas', seccion: "hogares", logica: 'hogares-gas' },
  'hogares-kit-solar': { ruta: '/hogares/kit-solar/', titulo: "Hogares · Kit solar", variante: 'luz', seccion: "hogares", logica: 'hogares-kit-solar' },
  'hogares-luz': { ruta: '/hogares/luz/', titulo: "Hogares · Tarifas de luz", variante: 'luz', seccion: "hogares", logica: 'hogares-luz' },
  'legal-accesibilidad': { ruta: '/legal/accesibilidad/', titulo: "Declaración de accesibilidad", variante: 'luz', seccion: null, logica: 'legal' },
  'legal-aviso-legal': { ruta: '/legal/aviso-legal/', titulo: "Aviso legal", variante: 'luz', seccion: null, logica: 'legal' },
  'legal-condiciones-de-contratacion': { ruta: '/legal/condiciones-de-contratacion/', titulo: "Condiciones generales de contratación", variante: 'luz', seccion: null, logica: 'legal' },
  'legal-condiciones-de-tarifas': { ruta: '/legal/condiciones-de-tarifas/', titulo: "Condiciones y fichas de tarifas", variante: 'luz', seccion: null, logica: 'legal' },
  'legal-cookies': { ruta: '/legal/cookies/', titulo: "Política de cookies", variante: 'luz', seccion: null, logica: 'legal' },
  'legal-privacidad': { ruta: '/legal/privacidad/', titulo: "Política de privacidad", variante: 'luz', seccion: null, logica: 'legal' },
  'preguntas-frecuentes': { ruta: '/preguntas-frecuentes/', titulo: "Preguntas frecuentes", variante: 'luz', seccion: null, logica: 'preguntas-frecuentes' },
  'pymes': { ruta: '/pymes/', titulo: "Pymes", variante: 'luz', seccion: "pymes", logica: 'pymes' },
  'pymes-auditoria-energetica': { ruta: '/pymes/auditoria-energetica/', titulo: "Pymes · Auditoría energética", variante: 'luz', seccion: "pymes", logica: 'pymes-auditoria-energetica' },
  'pymes-autoconsumo': { ruta: '/pymes/autoconsumo/', titulo: "Pymes · Autoconsumo", variante: 'luz', seccion: "pymes", logica: 'pymes-autoconsumo' },
  'pymes-caes': { ruta: '/pymes/caes/', titulo: "Pymes · CAEs", variante: 'luz', seccion: "pymes", logica: 'pymes-caes' },
  'pymes-gas': { ruta: '/pymes/gas/', titulo: "Pymes · Tarifas de gas", variante: 'gas', seccion: "pymes", logica: 'pymes-gas' },
  'pymes-luz': { ruta: '/pymes/luz/', titulo: "Pymes · Tarifas de luz", variante: 'luz', seccion: "pymes", logica: 'pymes-luz' },
  'quienes-somos': { ruta: '/sobre-onda/quienes-somos/', titulo: "Sobre Onda · Quiénes somos", variante: 'luz', seccion: "sobre-onda", logica: 'quienes-somos' },
  'transparencia': { ruta: '/sobre-onda/transparencia/', titulo: "Sobre Onda · Transparencia", variante: 'luz', seccion: "sobre-onda", logica: 'transparencia' },
  'zona-onda': { ruta: '/zona-onda/', titulo: "Zona Onda", variante: 'luz', seccion: "zona-onda", logica: 'zona-onda' },
};

/**
 * Ruta pública de una página a partir de su identificador.
 * @param {string} id
 */
export function rutaDe(id) {
  const pagina = paginas[id];
  if (!pagina) throw new Error(`Página desconocida: ${id}`);
  return pagina.ruta;
}
