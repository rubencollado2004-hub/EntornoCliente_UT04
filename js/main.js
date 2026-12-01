// import trae las funciones y la variable que exportan los archivos de las salas.
import { iniciarSala1, sala1Superada } from "./salas/sala1.js";
import { iniciarSala2, mostrarSala2 } from "./salas/sala2.js";

// INICIAR JUEGO: prepara los botones y formularios de las salas.
iniciarSala1();
iniciarSala2();

// CAMBIAR DE SALA: solo dejamos avanzar después de acertar.
document.getElementById("continuar").addEventListener("click", function () {
  // La variable importada refleja el valor actual, no una copia del inicial.
  if (!sala1Superada) {
    return;
  }
  mostrarSala2();
});

// REINICIAR JUEGO: recargar restaura controles y variables desde cero.
document.getElementById("reiniciar").addEventListener("click", function () {
  window.location.reload();
});
