# Patitas Motor v1.0

Patitas simula una mañana de atención veterinaria. Recibe turnos, da prioridad a las urgencias, registra cada consulta al finalizar y permite corregir historiales. También consulta los servicios de la clínica y calcula paquetes con un 10 % de descuento.

## Ejecución desde cero

Necesitas Git y Node.js 18 o posterior. El proyecto usa módulos de Node.js y no requiere instalar dependencias.

```bash
git clone https://github.com/nicolas-10-23/patitas-motor.git
cd patitas-motor
node demo.js
node pruebas/todo.js
```

La demostración utiliza datos de ejemplo en memoria. Al ejecutarla de nuevo, comienza con los historiales vacíos.

1. **Catálogo de servicios.** Muestra las categorías, los nueve servicios originales y sus precios en pesos colombianos.
2. **Simulación de la mañana.** Atiende siete turnos de 20 minutos. Las urgencias esperan a que termine la consulta en curso y pasan antes que las consultas generales pendientes.
3. **Corrección.** Retira del historial de Toby una atención de Luna, la registra en Luna y comprueba que se puede deshacer y rehacer.
4. **Historiales finales.** Muestra la hora de inicio, la hora de fin y el motivo de cada atención.
5. **Búsqueda y paquete.** Encuentra Gata en Cirugías → Esterilización por $280.000. El paquete de toda la categoría Cirugías cuesta $702.000.

## Pruebas y ejemplos

El comando `node pruebas/todo.js` muestra `OK` o `FALLA` por grupo de pruebas. Si alguna falla, el proceso termina con código 1.

| Comando | Qué permite revisar |
|---|---|
| `node pruebas/catalogo.js` | Retorno temprano, rutas, descuentos y límites de precios. |
| `node pruebas/historialRecursivo.js` | Historiales de Lola, Toby y Mía. La prueba de 100.000 nodos captura el desbordamiento esperado de la pila. |
| `node src/reporte.js` | Costos y vacunaciones de las tres mascotas de ejemplo. |
| `node src/simulacion.js` | Detalle de las llegadas, esperas y atenciones de la mañana. |
| `node src/dominio/catalogo.js` | Catálogo antes y después de agregar Oftalmología. El ejemplo no cambia los datos de la demostración. |

## Organización

- `src/estructuras/` contiene Nodo, ListaEnlazada, Cola y Pila.
- `src/dominio/` contiene RegistroClinico, Recepcion, Editor y el catálogo.
- `src/simulacion.js` exporta `simularManana()` y `calcularPromedio()` para reutilizar la simulación en `demo.js`.
- `src/reporte.js` exporta el registro clínico de ejemplo que utilizan las pruebas de recursión.
- `pruebas/` reúne las pruebas individuales y la verificación final.
- `bitacora.md` conserva el diseño, las trazas y los resultados de los doce miniretos.

## Estructuras y complejidades

La tabla indica tiempo en el peor caso, salvo el acceso promedio a Map. Se supone que evaluar una condición cuesta O(1). En los historiales, n es la cantidad de atenciones de una mascota y r la cantidad de acciones por rehacer. En el catálogo, c cuenta categorías, s servicios y L los caracteres impresos, incluida la sangría.

| Estructura | Uso en Patitas | Operaciones y tiempo |
|---|---|---|
| Nodo | Guarda un dato y el enlace al siguiente. | Crear, leer o cambiar el enlace en O(1). |
| Lista enlazada simple | Conserva el orden de las atenciones. | `agregarAlInicio`, `agregarAlFinal`, `obtenerTamanio` y `estaVacia` en O(1). `buscar`, `eliminar`, `insertarDespuesDe`, `insertarEnIndice`, `recorrer` y `aArreglo` en O(n). |
| Lista enlazada recursiva | Permite comparar recorridos sobre nodos. | `tamanioRecursivo`, `costoTotalRecursivo`, `buscarRecursivo` e `imprimirAlReves` en O(n), con O(n) de pila. |
| Cola FIFO | Mantiene el orden de llegada dentro de cada grupo. | `encolar`, `desencolar`, `verFrente`, `estaVacia` y `tamanio` en O(1). |
| Pila LIFO | Recupera la última acción del editor. | `apilar`, `desapilar`, `verTope`, `estaVacia` y `tamanio` en O(1). |
| Registro clínico con Map | Asocia cada mascota con su lista. | `registrarAtencion` y `obtenerHistorial` en O(1) promedio. `obtenerMascotas` crea el iterador en O(1). Recorrer m mascotas cuesta O(m). |
| Recepción con dos colas | Separa urgencias y consultas generales. | `registrarLlegada`, `llamarSiguiente` y `hayTurnos` en O(1). |
| Editor con dos pilas | Revierte acciones y restaura posiciones. | `limpiarRehacer` en O(r + 1), `agregar` en O(r + 1) y `eliminar` en O(n + r + 1). `deshacer` en O(n). `rehacer` una adición en O(1) promedio y una eliminación en O(n). |
| Catálogo en árbol | Organiza servicios en categorías anidadas. | `contarServicios` y `profundidad` en O(c). `listarCatalogo` en O(L). `buscarServicio`, `rutaDeServicio`, `precioPaquete` y `serviciosEnRango` en O(c + s). |

El catálogo necesita una llamada pendiente por nivel. En historiales largos conviene usar el contador de la lista y los recorridos iterativos para evitar agotar la pila de JavaScript.
