// MOSTRAR SALA 2: por ahora contiene la pantalla; el reto se añadirá después.
export function mostrarSala2() {
  document.getElementById("sala1").hidden = true;
  document.getElementById("sala2").hidden = false;
  // El foco en el título ayuda a quien navega con el teclado.
  document.getElementById("tituloSala2").focus();
}
