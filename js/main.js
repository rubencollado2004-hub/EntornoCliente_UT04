// import trae las funciones y la variable que exportan los archivos de las salas.
import { iniciarSala1, sala1Superada } from "./salas/sala1.js";
import { iniciarSala2, mostrarSala2, sala2Superada } from "./salas/sala2.js";

import { iniciarSala3, mostrarSala3 } from "./salas/sala3.js";

// INICIAR JUEGO: prepara los botones y formularios de las salas.
iniciarSala1();
iniciarSala2();
iniciarSala3();

// CAMBIAR DE SALA: solo dejamos avanzar después de acertar.
document.getElementById("continuar").addEventListener("click", function () {
  // La variable importada refleja el valor actual, no una copia del inicial.
  if (!sala1Superada) {
    return;
  }
  mostrarSala2();
});

// IR A SALA 3: el botón solo permite pasar tras resolver las dos primeras salas.
document.getElementById("continuarSala2").addEventListener("click", function () {
  if (!sala1Superada || !sala2Superada) { return; }
  mostrarSala3();
});

// REINICIAR JUEGO: recargar restaura controles y variables desde cero.
document.getElementById("reiniciar").addEventListener("click", function () {
  window.location.reload();
});
