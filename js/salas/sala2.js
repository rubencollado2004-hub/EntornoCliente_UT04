import { sala1Superada } from "./sala1.js";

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
export let sala2Superada = false;
let codigoCorrecto = "";

// PREPARAR SALA 2: registra el botón una sola vez al iniciar el juego.
export function iniciarSala2() {
  document.getElementById("examinarPistas").addEventListener("click", examinarPistas);
  document.getElementById("formularioSala2").addEventListener("submit", comprobarCodigo);
}

// EXAMINAR PISTAS: lee el Map y añade sus valores al Set.
function examinarPistas() {
  // BLOQUEAR PISTAS: solo se examinan una vez y dentro de esta sala.
  if (!sala1Superada || sala2Superada || codigoCorrecto !== "" || document.getElementById("sala2").hidden) { return; }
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
  codigoCorrecto = crearCodigo();
  document.getElementById("respuestaSala2").disabled = false;
  document.getElementById("comprobarSala2").disabled = false;
  document.getElementById("respuestaSala2").focus();
}

// MOSTRAR SALA 2: cambia de pantalla sin volver a registrar los eventos.
export function mostrarSala2() {
  // BLOQUEAR ACCESO: no se salta la primera sala ni se retrocede tras resolver esta.
  if (!sala1Superada || sala2Superada) { return; }
  document.getElementById("sala1").hidden = true;
  document.getElementById("sala2").hidden = false;
  // El foco en el título ayuda a quien navega con el teclado.
  document.getElementById("tituloSala2").focus();
}

// CREAR CÓDIGO: transformamos los valores del Map en una respuesta de texto.
function crearCodigo() {
  // Array.from convierte el iterador de valores del Map en un array.
  const numeros = Array.from(pistas.values());
  // filter conserva solo la primera aparición de cada número.
  const sinRepetir = numeros.filter(function (numero, posicion) {
    return numeros.indexOf(numero) === posicion;
  });
  // Spread copia el array: sort modifica la copia, no sinRepetir.
  const ordenados = [...sinRepetir];
  ordenados.sort(function (a, b) { return a - b; });
  // Desestructuración: extrae las tres cifras en variables separadas.
  const [primero, segundo, tercero] = ordenados;
  // join une las cifras sin separador: por ejemplo, 1, 2, 3 se convierte en "123".
  return [primero, segundo, tercero].join("");
}

// COMPROBAR CÓDIGO: permite reintentar sin recargar la página.
function comprobarCodigo(evento) {
  evento.preventDefault();
  if (!sala1Superada || sala2Superada || document.getElementById("sala2").hidden) { return; }
  const respuesta = document.getElementById("respuestaSala2");
  const mensaje = document.getElementById("mensajeSala2");
  try {
    if (codigoCorrecto === "") {
      throw new Error("Examina las pistas antes de escribir el código.");
    }
    const codigo = respuesta.value.trim();
    if (codigo === "") {
      throw new Error("Escribe el código antes de abrir la puerta.");
    }
    // VALIDAR FORMATO: exactamente tres cifras, sin espacios interiores.
    if (!/^[0-9]{3}$/.test(codigo)) {
      throw new Error("El código debe tener exactamente tres cifras, sin espacios interiores.");
    }
    if (codigo !== codigoCorrecto) {
      throw new Error("Código incorrecto. Ordena los números sin repetir de menor a mayor.");
    }
    sala2Superada = true;
    respuesta.disabled = true;
    document.getElementById("comprobarSala2").disabled = true;
    document.getElementById("continuarSala2").disabled = false;
    document.getElementById("continuarSala2").focus();
    mensaje.textContent = "¡Puerta abierta! Segunda sala superada. Puedes pasar a la sala 3.";
  } catch (error) {
    mensaje.textContent = error.message;
  }
}
