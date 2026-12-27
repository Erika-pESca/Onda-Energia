/**
 * Menús de la cabecera. Cada enlace apunta a un identificador de src/data/paginas.js.
 *   seccion:  se marca como activa cuando la página actual pertenece a esa sección.
 *   derecha:  el desplegable se alinea a la derecha (para que no se salga de la pantalla).
 *
 * @typedef {{ texto: string, pagina: string }} Enlace
 * @typedef {Enlace & { seccion?: string, derecha?: boolean, submenu?: Enlace[] }} EntradaMenu
 */

/** @type {EntradaMenu[]} */
export const menuPrincipal = [
  { texto: 'Inicio', pagina: 'inicio', seccion: 'inicio' },
  {
    texto: 'Sobre Onda', pagina: 'quienes-somos', seccion: 'sobre-onda',
    submenu: [
      { texto: 'Quiénes somos', pagina: 'quienes-somos' },
      { texto: 'Transparencia', pagina: 'transparencia' },
    ],
  },
  {
    texto: 'Hogares', pagina: 'hogares', seccion: 'hogares',
    submenu: [
      { texto: 'Todo hogares', pagina: 'hogares' },
      { texto: 'Tarifas de luz', pagina: 'hogares-luz' },
      { texto: 'Tarifas de gas', pagina: 'hogares-gas' },
      { texto: 'Kit solar', pagina: 'hogares-kit-solar' },
    ],
  },
  {
    texto: 'Comunidades', pagina: 'comunidades', seccion: 'comunidades',
    submenu: [
      { texto: 'Todo comunidades', pagina: 'comunidades' },
      { texto: 'Tarifas de luz', pagina: 'comunidades-luz' },
      { texto: 'Tarifas de gas', pagina: 'comunidades-gas' },
      { texto: 'Autoconsumo colectivo', pagina: 'comunidades-autoconsumo-colectivo' },
      { texto: 'Administradores de fincas y multipunto', pagina: 'comunidades-administradores-de-fincas' },
      { texto: 'Certificados de ahorro (CAEs)', pagina: 'comunidades-caes' },
    ],
  },
  {
    texto: 'Pymes', pagina: 'pymes', seccion: 'pymes',
    submenu: [
      { texto: 'Todo pymes', pagina: 'pymes' },
      { texto: 'Tarifas de luz', pagina: 'pymes-luz' },
      { texto: 'Tarifas de gas', pagina: 'pymes-gas' },
      { texto: 'Auditoría energética', pagina: 'pymes-auditoria-energetica' },
      { texto: 'Autoconsumo', pagina: 'pymes-autoconsumo' },
      { texto: 'Certificados de ahorro (CAEs)', pagina: 'pymes-caes' },
      { texto: 'Altas de luz', pagina: 'altas-luz-empresas' },
    ],
  },
  {
    texto: 'Grandes empresas', pagina: 'grandes-empresas', seccion: 'grandes-empresas', derecha: true,
    submenu: [
      { texto: 'Todo grandes empresas', pagina: 'grandes-empresas' },
      { texto: 'Tarifas de luz', pagina: 'grandes-empresas-luz' },
      { texto: 'Tarifas de gas', pagina: 'grandes-empresas-gas' },
      { texto: 'Auditoría energética', pagina: 'grandes-empresas-auditoria-energetica' },
      { texto: 'Autoconsumo industrial', pagina: 'grandes-empresas-autoconsumo-industrial' },
      { texto: 'Certificados de ahorro (CAEs)', pagina: 'grandes-empresas-caes' },
      { texto: 'PPA agregado', pagina: 'grandes-empresas-ppa' },
      { texto: 'Altas de luz', pagina: 'altas-luz-empresas' },
    ],
  },
  { texto: 'Zona Onda', pagina: 'zona-onda', seccion: 'zona-onda' },
];

/**
 * Desplegable «Colabora» (a la derecha de la cabecera).
 * @type {EntradaMenu & { submenu: Enlace[] }}
 */
export const menuColabora = {
  texto: 'Colabora', pagina: 'colaboradores', derecha: true,
  submenu: [
    { texto: 'Colaboradores', pagina: 'colaboradores' },
    { texto: 'Asesores energéticos', pagina: 'colaboradores-asesores-energeticos' },
    { texto: 'Administradores de fincas', pagina: 'colaboradores-administradores-de-fincas' },
    { texto: 'Inmobiliarias', pagina: 'colaboradores-inmobiliarias' },
    { texto: 'Empresas de servicios', pagina: 'colaboradores-empresas-de-servicios' },
    { texto: 'Agencias de marketing', pagina: 'colaboradores-agencias-de-marketing' },
  ],
};

/** Selector de idioma (de momento todos apuntan a la página actual en español). */
export const idiomas = [
  { codigo: 'es', texto: 'ES', titulo: 'Español' },
  { codigo: 'ca', texto: 'CA', titulo: 'Català' },
  { codigo: 'gl', texto: 'GL', titulo: 'Galego' },
];
