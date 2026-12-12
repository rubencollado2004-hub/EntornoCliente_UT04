// export permite usar esta variable desde main.js. Su valor cambia al acertar.
export let sala1Superada = false;

// PREPARAR SALA 1: registra el formulario y muestra la pista de la llave.
export function iniciarSala1() {
  // Un objeto agrupa datos y funciones relacionados.
  const llaveOriginal = {
    nombre: "Llave del cajón", // String: texto.
    numero: 1,                // Number: número.
    encontrada: false,        // Boolean: verdadero o falso.
    detalles: { color: "azul" }, // Objeto anidado dentro de otro objeto.

    // Esta propiedad contiene una función (un método del objeto).
    obtenerPista: function () {
      // this se refiere al objeto que llama al método.
      return "En el cajón hay una llave de color " + this.detalles.color + ".";
    }
  };

  // Object.assign crea una copia superficial en un objeto nuevo.
  const llave = Object.assign({}, llaveOriginal);

  // Copiamos también el objeto anidado: así no comparte la misma referencia.
  // No es una clonación profunda genérica: basta para esta estructura sencilla.
  llave.detalles = Object.assign({}, llaveOriginal.detalles);
  llave.encontrada = true; // Solo cambia la copia; el original sigue en false.

  const formulario = document.getElementById("formulario");
  const respuesta = document.getElementById("respuesta");
  const mensaje = document.getElementById("mensaje");
  const comprobar = document.getElementById("comprobar");
  const continuar = document.getElementById("continuar");
  document.getElementById("pista").textContent = llave.obtenerPista();

  formulario.addEventListener("submit", function (evento) {
    // Evita que el formulario recargue la página al enviarse.
    evento.preventDefault();
    // IGNORAR ENVÍOS: una sala oculta o resuelta no vuelve a procesar respuestas.
    if (sala1Superada || document.getElementById("sala1").hidden) { return; }

    try {
      // trim elimina espacios en los extremos; toLowerCase pasa a minúsculas.
      const color = respuesta.value.trim().toLowerCase();

      if (color === "") {
        // throw lanza una excepción que se recoge en el catch de abajo.
        throw new Error("Escribe un color antes de abrir la puerta.");
      }

      if (color !== llave.detalles.color) {
        throw new Error("Ese color no es correcto. Vuelve a leer la pista.");
      }

      mensaje.textContent = "¡Puerta abierta! Primera sala superada.";
      comprobar.disabled = true;
      respuesta.disabled = true;
      sala1Superada = true;
      continuar.disabled = false; // El paso siguiente se habilita solo al acertar.
      continuar.focus();
    } catch (error) {
      // Mostramos el problema sin detener el juego: puedes volver a intentarlo.
      mensaje.textContent = error.message;
    }
  });
}
