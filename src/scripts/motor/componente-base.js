/**
 * Clase base de la lógica de cada página (src/scripts/logica/paginas/*.js).
 * Cada página define `state` y `renderVals()`; setState() guarda los cambios y
 * avisa al motor (app.js) para que repinte en el siguiente fotograma.
 */
export class ComponenteBase {
  constructor(props) {
    this.props = props || {};
    this.state = {};
    /** Lo asigna app.js: programa un repintado. */
    this.alCambiar = null;
  }

  setState(cambios) {
    Object.assign(this.state, cambios || {});
    if (this.alCambiar) this.alCambiar();
  }
}
