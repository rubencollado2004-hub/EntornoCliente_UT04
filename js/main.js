// import trae las funciones y la variable que exportan los archivos de las salas.
import { iniciarSala1, sala1Superada } from "./salas/sala1.js";
import { iniciarSala2, mostrarSala2, sala2Superada } from "./salas/sala2.js";

import { iniciarSala3, mostrarSala3, sala3Superada } from "./salas/sala3.js";

// LIMPIAR RESPUESTAS: evita conservar texto restaurado por el navegador al recargar.
document.getElementById("formulario").reset();
document.getElementById("formularioSala2").reset();
document.getElementById("formularioSala3").reset();

// RESTAURAR CONTROLES: algunos navegadores conservan disabled al recargar.
for (const id of ["respuesta", "comprobar", "examinarPistas", "respuestaSala3", "comprobarSala3"]) {
  document.getElementById(id).disabled = false;
}
for (const id of ["continuar", "respuestaSala2", "comprobarSala2", "continuarSala2", "terminar"]) {
  document.getElementById(id).disabled = true;
}

// INICIAR JUEGO: prepara los botones y formularios de las salas.
iniciarSala1();
iniciarSala2();
iniciarSala3();

// CAMBIAR DE SALA: solo dejamos avanzar después de acertar.
document.getElementById("continuar").addEventListener("click", function () {
  // La variable importada refleja el valor actual, no una copia del inicial.
  if (!sala1Superada || document.getElementById("sala1").hidden) {
    return;
  }
  mostrarSala2();
});

// IR A SALA 3: el botón solo permite pasar tras resolver las dos primeras salas.
document.getElementById("continuarSala2").addEventListener("click", function () {
  if (!sala1Superada || !sala2Superada || document.getElementById("sala2").hidden) { return; }
  mostrarSala3();
});

// MOSTRAR VICTORIA: solo terminamos cuando están resueltas las tres salas.
document.getElementById("terminar").addEventListener("click", function () {
  if (!sala1Superada || !sala2Superada || !sala3Superada || document.getElementById("sala3").hidden) { return; }
  document.getElementById("sala1").hidden = true;
  document.getElementById("sala2").hidden = true;
  document.getElementById("sala3").hidden = true;
  document.getElementById("victoria").hidden = false;
  document.getElementById("reiniciar").textContent = "Jugar otra vez";
  document.getElementById("tituloVictoria").focus();
});

// REINICIAR JUEGO: recargar restaura controles y variables desde cero.
document.getElementById("reiniciar").addEventListener("click", function () {
  window.location.reload();
});
