/**
 * Envío de los formularios emergentes a /api/enviar-formulario.php (public/api/).
 * Solo se da por enviado si el servidor confirma con {"ok":true}; si no, devuelve el motivo
 * (clave «formularios.error-…» de src/i18n/<idioma>/logica.json) y los datos se quedan en pantalla.
 */
const DESTINO = '/api/enviar-formulario.php';
const TIPOS = { E: 'factura', A: 'tejado', C: 'caes', K: 'colaborar' };
const MAX_ARCHIVO = 10 * 1024 * 1024;

/** Preguntas y opciones elegidas, tal como las ha visto la persona: «¿Qué quieres revisar?: Luz». */
function respuestas(ventana) {
  return [...ventana.querySelectorAll('[aria-pressed="true"]')].map((boton) => {
    let paso = boton.parentElement;
    while (paso && paso !== ventana && !paso.querySelector('h2')) paso = paso.parentElement;
    const pregunta = paso && paso !== ventana ? paso.querySelector('h2').textContent.trim() : '';
    return `${pregunta}: ${boton.textContent.replace(/\s+/g, ' ').trim()}`;
  }).join('\n');
}

/**
 * @param {'E'|'A'|'C'|'K'} formulario
 * @param {HTMLElement} ventana
 * @returns {Promise<string>} '' si se ha enviado; si no, la clave del error
 */
export async function enviarFormulario(formulario, ventana, idioma = 'es') {
  const datos = new FormData();
  for (const campo of ventana.querySelectorAll('input[name],textarea[name]')) {
    if (campo.type === 'file') { if (campo.files[0]) datos.append(campo.name, campo.files[0]); }
    else if (campo.type === 'checkbox') { if (campo.checked) datos.append(campo.name, 'sí'); }
    else if (campo.value.trim()) datos.append(campo.name, campo.value.trim());
  }
  const valor = (nombre) => /** @type {HTMLInputElement|null} */ (ventana.querySelector(`[name="${nombre}"]`));
  const fallo = (clave, nombre) => { valor(nombre)?.focus(); return clave; };

  if (!datos.get('nombre')) return fallo('nombre', 'nombre');
  const telefono = String(datos.get('telefono') || '');
  const telefonoValido = /^[0-9+()\s.-]+$/.test(telefono) && telefono.replace(/\D/g, '').length >= 6;
  if ((!datos.get('email') && !telefono) || (datos.get('email') && !valor('email').checkValidity())) return fallo('contacto', 'email');
  if (telefono && !telefonoValido) return fallo('contacto', 'telefono');
  if (!datos.get('consentimiento')) return fallo('privacidad', 'consentimiento');
  const archivo = datos.get('factura');
  if (archivo instanceof File && archivo.size > MAX_ARCHIVO) return 'archivo';

  datos.append('tipo', TIPOS[formulario]);
  datos.append('respuestas', respuestas(ventana));
  datos.append('idioma', idioma);
  datos.append('pagina', location.pathname);
  datos.append('te', String(Math.round(performance.now())));
  try {
    const respuesta = await fetch(DESTINO, { method: 'POST', body: datos, headers: { Accept: 'application/json' } });
    const cuerpo = await respuesta.json().catch(() => null);
    if (respuesta.ok && cuerpo && cuerpo.ok === true) return '';
    return { limite: 'limite', archivo: 'archivo', payload_demasiado_grande: 'archivo' }[cuerpo && cuerpo.error] || 'envio';
  } catch (e) {
    return 'envio';
  }
}
