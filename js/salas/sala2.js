// MAP: relaciona cada objeto de la sala (clave) con su número (valor).
const pistas = new Map([
  ["Cuadro", 3],
  ["Libro", 1],
  ["Reloj", 3],
  ["Caja", 2]
]);

// SET: guarda los números encontrados sin repetirlos.
// El 3 aparece en dos objetos, pero solo se añadirá una vez al Set.
const numerosEncontrados = new Set();

// PREPARAR SALA 2: registra el botón una sola vez al iniciar el juego.
export function iniciarSala2() {
  document.getElementById("examinarPistas").addEventListener("click", examinarPistas);
}

// EXAMINAR PISTAS: lee el Map y añade sus valores al Set.
function examinarPistas() {
  let textoPistas = "";
  // En un Map, forEach recibe primero el valor y después la clave.
  pistas.forEach(function (numero, objeto) {
    textoPistas += objeto + ": " + numero + ". ";
    numerosEncontrados.add(numero);
  });

  let textoNumeros = "Números sin repetir: ";
  // El Set conserva el orden de descubrimiento; todavía no los ordenamos.
  numerosEncontrados.forEach(function (numero) {
    textoNumeros += numero + " ";
  });

  // textContent muestra texto normal dentro de los párrafos del HTML.
  document.getElementById("pistasSala2").textContent = textoPistas.trim();
  document.getElementById("numerosSala2").textContent = textoNumeros.trim();
  document.getElementById("examinarPistas").disabled = true;
}

// MOSTRAR SALA 2: cambia de pantalla sin volver a registrar los eventos.
export function mostrarSala2() {
  document.getElementById("sala1").hidden = true;
  document.getElementById("sala2").hidden = false;
  // El foco en el título ayuda a quien navega con el teclado.
  document.getElementById("tituloSala2").focus();
}
