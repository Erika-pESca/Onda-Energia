/**
 * Menús de la cabecera. Cada enlace apunta a un identificador de src/data/paginas.js y su texto
 * se busca por `clave` en src/i18n/<idioma>/navegacion.json.
 *   seccion:  se marca como activa cuando la página actual pertenece a esa sección.
 *   derecha:  el desplegable se alinea a la derecha (para que no se salga de la pantalla).
 *
 * @typedef {{ clave: string, pagina: string }} Enlace
 * @typedef {Enlace & { seccion?: string, derecha?: boolean, submenu?: Enlace[] }} EntradaMenu
 */

/** @type {EntradaMenu[]} */
export const menuPrincipal = [
  { clave: 'inicio', pagina: 'inicio', seccion: 'inicio' },
  {
    clave: 'sobre-onda', pagina: 'quienes-somos', seccion: 'sobre-onda',
    submenu: [
      { clave: 'quienes-somos', pagina: 'quienes-somos' },
      { clave: 'transparencia', pagina: 'transparencia' },
    ],
  },
  {
    clave: 'hogares', pagina: 'hogares', seccion: 'hogares',
    submenu: [
      { clave: 'todo-hogares', pagina: 'hogares' },
      { clave: 'tarifas-luz', pagina: 'hogares-luz' },
      { clave: 'tarifas-gas', pagina: 'hogares-gas' },
      { clave: 'kit-solar', pagina: 'hogares-kit-solar' },
    ],
  },
  {
    clave: 'comunidades', pagina: 'comunidades', seccion: 'comunidades',
    submenu: [
      { clave: 'todo-comunidades', pagina: 'comunidades' },
      { clave: 'tarifas-luz', pagina: 'comunidades-luz' },
      { clave: 'tarifas-gas', pagina: 'comunidades-gas' },
      { clave: 'autoconsumo-colectivo', pagina: 'comunidades-autoconsumo-colectivo' },
      { clave: 'administradores-fincas-multipunto', pagina: 'comunidades-administradores-de-fincas' },
      { clave: 'caes', pagina: 'comunidades-caes' },
    ],
  },
  {
    clave: 'pymes', pagina: 'pymes', seccion: 'pymes',
    submenu: [
      { clave: 'todo-pymes', pagina: 'pymes' },
      { clave: 'tarifas-luz', pagina: 'pymes-luz' },
      { clave: 'tarifas-gas', pagina: 'pymes-gas' },
      { clave: 'auditoria-energetica', pagina: 'pymes-auditoria-energetica' },
      { clave: 'autoconsumo', pagina: 'pymes-autoconsumo' },
      { clave: 'caes', pagina: 'pymes-caes' },
      { clave: 'altas-luz', pagina: 'altas-luz-empresas' },
    ],
  },
  {
    clave: 'grandes-empresas', pagina: 'grandes-empresas', seccion: 'grandes-empresas', derecha: true,
    submenu: [
      { clave: 'todo-grandes-empresas', pagina: 'grandes-empresas' },
      { clave: 'tarifas-luz', pagina: 'grandes-empresas-luz' },
      { clave: 'tarifas-gas', pagina: 'grandes-empresas-gas' },
      { clave: 'auditoria-energetica', pagina: 'grandes-empresas-auditoria-energetica' },
      { clave: 'autoconsumo-industrial', pagina: 'grandes-empresas-autoconsumo-industrial' },
      { clave: 'caes', pagina: 'grandes-empresas-caes' },
      { clave: 'ppa-agregado', pagina: 'grandes-empresas-ppa' },
      { clave: 'altas-luz', pagina: 'altas-luz-empresas' },
    ],
  },
  { clave: 'zona-onda', pagina: 'zona-onda', seccion: 'zona-onda' },
];

/**
 * Desplegable «Colabora» (a la derecha de la cabecera).
 * @type {EntradaMenu & { submenu: Enlace[] }}
 */
export const menuColabora = {
  clave: 'colabora', pagina: 'colaboradores', derecha: true,
  submenu: [
    { clave: 'colaboradores', pagina: 'colaboradores' },
    { clave: 'asesores-energeticos', pagina: 'colaboradores-asesores-energeticos' },
    { clave: 'administradores-fincas', pagina: 'colaboradores-administradores-de-fincas' },
    { clave: 'inmobiliarias', pagina: 'colaboradores-inmobiliarias' },
    { clave: 'empresas-servicios', pagina: 'colaboradores-empresas-de-servicios' },
    { clave: 'agencias-marketing', pagina: 'colaboradores-agencias-de-marketing' },
  ],
};
