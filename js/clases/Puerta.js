// CLASE PUERTA: reúne los datos y acciones comunes de una puerta.
// export permite importarla desde otro módulo, incluida una clase hija.
export class Puerta {
  // CREAR PUERTA: constructor se ejecuta al usar new Puerta(nombre).
  constructor(nombre) {
    this.nombre = nombre; // this se refiere a la puerta que estamos creando.
    this.abierta = false; // Cada puerta comienza cerrada.
  }

  // ABRIR PUERTA: cambia el estado de esta puerta.
  // La futura clase hija comprobará la clave antes de llamar a este método.
  abrir() {
    this.abierta = true;
  }

  // CONSULTAR ESTADO: devuelve un texto sin modificar la puerta.
  obtenerEstado() {
    if (this.abierta) {
      return this.nombre + " está abierta.";
    }
    return this.nombre + " está cerrada.";
  }
}
