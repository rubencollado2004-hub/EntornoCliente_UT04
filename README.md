# Escape de las tres salas — Unidad 4

Proyecto de preparación del examen práctico. Estado: en desarrollo.

## Idea
Tres salas consecutivas con pistas visibles y respuestas sencillas, sin temporizador, enemigos ni librerías. Se usarán HTML, CSS y JavaScript. Los comentarios explicarán qué hace cada bloque y por qué se utiliza.

1. Sala de la llave: escribir el color de la llave descrita por un objeto.
2. Sala de las pistas: ordenar tres números para descubrir un código mediante Array, Map y Set.
3. Sala de la puerta: abrir una puerta mediante clases y herencia.

## Requisitos y ubicación prevista
| Requisito | Aplicación |
| --- | --- |
| Propiedades simples, función y objeto anidado | Objeto llave de la sala 1 |
| Clonación | Copiar la llave y su objeto anidado con Object.assign |
| Tres métodos de Array | filter, sort y join en la sala 2 |
| Map y Set | Pistas numeradas y números sin repetir |
| Spread y desestructuración | Copiar pistas y extraer sus datos |
| Array.from | Convertir los valores del Map a un array |
| Herencia | PuertaConClave extiende Puerta |
| Miembros privados y estáticos | Clave privada y método estático de validación |
| Módulos | Cada clase en su propio archivo, export e import |
| Excepciones | try/catch y throw al comprobar respuestas |

## Desarrollo previsto: objetivo de 13 commits (máximo 14)
1. Definir idea, requisitos y plan (hecho).
2. Crear la primera sala jugable con objetos, copia y excepciones.
3. Añadir segunda pantalla y navegación secuencial.
4. Separar HTML, CSS y JavaScript por salas (hecho).
5. Incorporar pistas con Map y Set (hecho).
6. Resolver el código con métodos de Array, spread y desestructuración (hecho).
7. Crear la clase base Puerta en un módulo (hecho).
8. Crear PuertaConClave con herencia y miembros privados y estáticos (hecho).
9. Integrar la tercera sala (hecho).
10. Añadir pantalla de victoria y reinicio completo (hecho).
11. Controlar el acceso a las salas bloqueadas y revisar entradas inválidas y mensajes (hecho).
12. Completar la guía de defensa y la revisión final de requisitos y pruebas.
13. Reserva para correcciones reales si fueran necesarias; no crear commits vacíos.

El orden puede ajustarse según las pruebas. Cada commit debe aportar un cambio real. Se requiere al menos uno por semana desde la publicación del enunciado; la fecha de publicación es el 17/11/2026. El mínimo docente es de 10 cambios. El aviso sitúa el examen el 15 de diciembre a las 9:25 en el aula B.3. Aunque dice miércoles, el 15/12/2026 es martes; se toma el día 15 como límite conservador hasta aclararlo. No se modifican las fechas reales de los commits.

## Estructura de archivos
| Archivo | Función |
| --- | --- |
| `index.html` | Pantallas y controles del juego |
| `css/style.css` | Estilos |
| `js/main.js` | Inicio, navegación y reinicio |
| `js/salas/sala1.js` | Objeto llave, clonación y comprobación del color |
| `js/salas/sala2.js` | Pistas Map/Set y validación del código con arrays |
| `js/salas/sala3.js` | Puerta final con clases importadas y comprobación de la clave |
| `js/clases/Puerta.js` | Clase base: nombre, estado y apertura de una puerta |
| `js/clases/PuertaConClave.js` | Clase hija con clave privada y validación estática |

Los archivos están en la raíz de este repositorio, que es la carpeta del proyecto. Se mantiene la rama `main`.

## Cómo abrirlo
Con VS Code: abrir esta carpeta y ejecutar index.html con Live Server. El servidor es obligatorio porque ya usamos módulos JavaScript (import/export). No abrir index.html mediante doble clic. Alternativa si Python está instalado: ejecutar `python -m http.server 8000` en esta carpeta y abrir http://localhost:8000.

## Preparación del examen
El profesor pedirá modificar o explicar el código. Entender cada etapa, practicar un cambio pequeño y comprobar el resultado antes de continuar. El historial por sí solo no garantiza una nota.

## Avance del 1 de diciembre de 2026
La sala 2 permite examinar cuatro objetos con un botón. El Map asocia cada objeto
con su número (3, 1, 3, 2) y el Set conserva solo los distintos (3, 1, 2).
Todavía falta convertir y ordenar los datos con arrays y comprobar el código.
Para localizarlo con Ctrl+F: `EXAMINAR PISTAS`, `new Map` o `new Set` en `js/salas/sala2.js`.

## Avance del 3 de diciembre de 2026
La sala 2 ya comprueba el código: primero se examinan las pistas y después se
escriben los tres números distintos de menor a mayor (solución: `123`).
Se usan `Array.from`, `filter`, `sort`, `join`, spread y desestructuración.
El formulario acepta Intro, avisa si la respuesta está vacía o es incorrecta y
bloquea sus controles al acertar. La tercera sala sigue pendiente.
Para localizarlo con Ctrl+F: `CREAR CÓDIGO` y `COMPROBAR CÓDIGO`.

## Fechas previstas para los avances restantes
Objetivo: 13 commits en total, con un máximo absoluto de 14.
Tras el décimo commit, los avances restantes están previstos para el 12 y el 14
de diciembre. Se agrupan control de acceso y revisión de entradas en el avance 11.
La guía y revisión final forman el avance 12. Así se termina dentro del intervalo
solicitado de 12–14 commits; el 13 queda reservado para correcciones reales.
Objetivo de finalización: 14/12/2026, antes del examen.

## Avance del 4 de diciembre de 2026
Creada la clase base `Puerta` en `js/clases/Puerta.js`, exportada como módulo.
Cada objeto tiene su propio `nombre` y estado `abierta`, que comienza en `false`.
`abrir()` cambia ese estado y `obtenerEstado()` devuelve un mensaje legible.
La clase no depende del HTML: la clase hija añadirá la comprobación de la clave
antes de conectarla con la sala 3. Esa pantalla todavía no está implementada.

Para localizarlo con Ctrl+F: `CLASE PUERTA`, `CREAR PUERTA`, `ABRIR PUERTA`
y `CONSULTAR ESTADO`. Comprobado con Node: estado inicial cerrado, apertura,
apertura repetida y estados independientes entre dos puertas.

## Avance del 5 de diciembre de 2026
`PuertaConClave` importa y hereda de `Puerta` mediante `extends`.
`super(nombre)` prepara los datos heredados y `#clave` guarda la clave privada.
El método estático `PuertaConClave.esClaveValida()` comprueba que sea un texto
no vacío. Se usa tanto al construir la puerta como al comprobar la respuesta.
`abrir(respuesta)` acepta mayúsculas y espacios en los extremos; si hay un error,
lanza una excepción y la puerta sigue cerrada. Si acierta, llama a `super.abrir()`.

La clase está probada con Node: claves vacías, tipos incorrectos, respuesta
incorrecta, acierto, apertura repetida e independencia entre instancias.
Para Ctrl+F: `HERENCIA`, `CLAVE PRIVADA`, `MÉTODO ESTÁTICO` y `ABRIR CON CLAVE`.
La conexión con la pantalla de la sala 3 queda para la siguiente etapa.

## Avance del 7 de diciembre de 2026
La sala 3 ya es jugable después de resolver las dos primeras. Su formulario usa
`PuertaConClave`, que importa y hereda de `Puerta`. La pista indica la palabra
`salida`; se admiten mayúsculas y espacios en los extremos.
Los errores se muestran con `try/catch` sin abrir la puerta. Al acertar se
actualiza su estado y se bloquean los controles. La pantalla de victoria
se añadirá en la siguiente etapa.
Para Ctrl+F: `IR A SALA 3`, `CREAR PUERTA FINAL` y `COMPROBAR PUERTA`.

## Avance del 10 de diciembre de 2026
Añadida la pantalla de victoria. «Salir del juego» se habilita al abrir la puerta
final y comprueba que las tres salas estén superadas antes de mostrarla.
El botón de reinicio pasa a llamarse «Jugar otra vez» al ganar. Recarga la página
para crear de nuevo los objetos y variables; los formularios se limpian al inicio.
Para Ctrl+F: `MOSTRAR VICTORIA`, `REINICIAR JUEGO` y `LIMPIAR RESPUESTAS`.

## Avance del 12 de diciembre de 2026
Las salas comprueban el progreso antes de mostrar su pantalla o procesar respuestas.
Los eventos de pantallas ocultas y las respuestas repetidas después de acertar se
ignoran. Examinar otra vez las pistas ya no puede reactivar un formulario resuelto.
El código de la sala 2 distingue un formato inválido de una combinación incorrecta.
Al iniciar se restauran explícitamente los controles habilitados y bloqueados.
Para Ctrl+F: `BLOQUEAR ACCESO`, `BLOQUEAR RESPUESTAS`, `VALIDAR FORMATO`
y `RESTAURAR CONTROLES`. Son controles del juego local, no seguridad de servidor.
Quedan la guía de defensa y la revisión final previstas para el 14 de diciembre.
