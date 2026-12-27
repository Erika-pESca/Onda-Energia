/**
 * Repinta en el DOM los atributos y textos enlazados al estado.
 *   <div data-b data-b-style="max-height:{{mh0}}">   → actualiza style
 *   <span data-bt="Paso {{E_n}} de 5">                → actualiza el texto
 * Solo toca lo que cambia, así las transiciones CSS se disparan igual que en el original.
 */
import { rellenar } from './plantilla.js';

const PREFIJO = 'data-b-';

export function aplicarEnlaces(raiz, valores) {
  for (const el of raiz.querySelectorAll('[data-b]')) {
    const enlaces = [];
    for (const atributo of el.attributes) {
      if (atributo.name.startsWith(PREFIJO)) enlaces.push([atributo.name.slice(PREFIJO.length), atributo.value]);
    }
    for (const [nombre, plantilla] of enlaces) {
      const valor = rellenar(plantilla, valores);
      if (el.getAttribute(nombre) !== valor) el.setAttribute(nombre, valor);
    }
  }
  for (const el of raiz.querySelectorAll('[data-bt]')) {
    const valor = rellenar(el.getAttribute('data-bt'), valores);
    if (el.textContent !== valor) el.textContent = valor;
  }
}
