import { sala2Superada } from "./sala2.js";

// IMPORTAR CLASE: la clase hija importa a su vez la clase base Puerta.
import { PuertaConClave } from "../clases/PuertaConClave.js";

// CREAR PUERTA FINAL: el constructor guarda la clave en su miembro privado.
const puerta = new PuertaConClave("La puerta final", "salida");
export let sala3Superada = false;

// PREPARAR SALA 3: registra el formulario una sola vez al iniciar el juego.
export function iniciarSala3() {
  document.getElementById("estadoPuerta").textContent = puerta.obtenerEstado();
  document.getElementById("formularioSala3").addEventListener("submit", comprobarPuerta);
}

// COMPROBAR PUERTA: la clase valida la respuesta y aquí mostramos el resultado.
function comprobarPuerta(evento) {
  evento.preventDefault();
  // BLOQUEAR RESPUESTAS: solo se comprueba la puerta cuando esta sala está activa.
  if (!sala2Superada || sala3Superada || document.getElementById("sala3").hidden) { return; }
  const respuesta = document.getElementById("respuestaSala3");
  const mensaje = document.getElementById("mensajeSala3");
  try {
    // abrir usa la validación estática y la clave privada de PuertaConClave.
    puerta.abrir(respuesta.value);
    sala3Superada = true;
    document.getElementById("terminar").disabled = false;
    document.getElementById("terminar").focus();
    respuesta.disabled = true;
    document.getElementById("comprobarSala3").disabled = true;
    // obtenerEstado es un método heredado de Puerta.
    document.getElementById("estadoPuerta").textContent = puerta.obtenerEstado();
    mensaje.textContent = "¡Tercera sala superada! Has abierto la puerta final.";
  } catch (error) {
    mensaje.textContent = error.message; // Permite corregir la clave y reintentar.
  }
}

// MOSTRAR SALA 3: oculta la segunda sala y lleva el foco al nuevo título.
export function mostrarSala3() {
  if (!sala2Superada || sala3Superada) { return; }
  document.getElementById("sala2").hidden = true;
  document.getElementById("sala3").hidden = false;
  document.getElementById("tituloSala3").focus();
}
