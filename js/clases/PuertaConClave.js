// IMPORTAR CLASE: usamos la puerta común definida en otro módulo.
import { Puerta } from "./Puerta.js";

// HERENCIA: conserva el nombre, el estado y obtenerEstado() de Puerta.
export class PuertaConClave extends Puerta {
  // CLAVE PRIVADA: solo se puede leer o cambiar dentro de esta clase.
  #clave;

  constructor(nombre, clave) {
    super(nombre); // Inicializa los datos de la clase padre antes de usar this.
    if (!PuertaConClave.esClaveValida(clave)) {
      throw new Error("La clave debe ser un texto que no esté vacío.");
    }
    this.#clave = clave.trim().toLowerCase();
  }

  // MÉTODO ESTÁTICO: se llama desde la clase, sin crear una puerta.
  // && evita usar trim si el valor no es un texto.
  static esClaveValida(clave) {
    return typeof clave === "string" && clave.trim() !== "";
  }

  // ABRIR CON CLAVE: sustituye abrir() del padre para comprobar la respuesta.
  abrir(respuesta) {
    if (this.abierta) { return; } // Una puerta abierta no necesita abrirse otra vez.
    if (!PuertaConClave.esClaveValida(respuesta)) {
      throw new Error("Escribe una clave antes de abrir la puerta.");
    }
    if (respuesta.trim().toLowerCase() !== this.#clave) {
      throw new Error("Clave incorrecta. Vuelve a leer la pista.");
    }
    super.abrir(); // Solo después de acertar usamos la apertura del padre.
  }
}
