# Bitácora: Listas Enlazadas Simples

# Minireto 1
## 1. Manejo de Nodos

Yo representé cada atención de Lola como un nodo. Cada nodo guarda dos cosas: la atención (`dato`) y quién viene después (`siguiente`). Al principio `siguiente` vale `null` porque todavía no está unido a nadie.

```text
  Cabeza
    |
    v
  Nodo 1                Nodo 2                Nodo 3
┌───────────────┐     ┌───────────────┐     ┌───────────────┐
│ dato1 | nodo2 │---->│ dato2 | nodo3 │---->│ dato3 | null  │
└───────────────┘     └───────────────┘     └───────────────┘
```

En `pruebas/nodos.js` uní los tres nodos a mano en orden de fecha y guardé el primero en `cabeza`. Después recorrí la cadena con un `while` e imprimí cada atención. Con otro `while` sumé los costos: 85.000 + 40.000 + 150.000 = 275.000.

## 2. Lo que pasó cuando perdí un enlace

Después probé a ponerle `null` al `siguiente` del primer nodo a propósito:

```text
  Cabeza
    |
    v
  Nodo 1                Nodo 2                Nodo 3
┌───────────────┐     ┌───────────────┐     ┌───────────────┐
│ dato1 | null  │  X  │ dato2 | nodo3 │---->│ dato3 | null  │
└───────────────┘     └───────────────┘     └───────────────┘
                            (ya no puedo llegar a estos dos)
```

Al recorrer de nuevo desde `cabeza`, solo salió la primera atención. El `while` se detuvo porque `actual` valía `null`. Como cada nodo solo sabe quién viene después, ya no hay camino hacia las otras dos atenciones y quedaron sueltas. Por eso hay que cuidar los enlaces. En el archivo hice primero el recorrido completo y después el del enlace perdido, para ver las dos situaciones.

# Minireto 2

## 3. Dibujos antes de programar las inserciones

Antes de escribir la clase dibujé qué referencias cambiaban en los seis casos.

### Agregar al final

Caso 1, lista vacía: `cabeza` y `cola` apuntan al mismo nodo nuevo.

```text
Antes:  cabeza -> null   cola -> null
Después:        cabeza
                  |
                  v
              cola -> [ Nodo 1 | null ]
```

Caso 2, lista con un nodo: dejo `cabeza` quieta, conecto el nodo nuevo detrás y muevo `cola`.

```text
cabeza                     cola
  |                          |
  v                          v
[ Nodo 1 | nodo2 ] ----> [ Nodo 2 | null ]
```

Caso 3, lista con varios nodos: no toco los nodos del medio, solo conecto uno más detrás de la cola y muevo `cola`.

```text
cabeza                                        cola
  |                                             |
  v                                             v
[ Nodo 1 | nodo2 ] --> [ Nodo 2 | nodo3 ] --> [ Nodo 3 | null ]
```

### Agregar al inicio

Caso 4, lista vacía: igual que antes, `cabeza` y `cola` apuntan al nodo nuevo.

```text
     cabeza
       |
       v
   cola -> [ Nuevo | null ]
```

Caso 5, lista con un nodo: dejo `cola` quieta, el nodo nuevo apunta al primero y `cabeza` se mueve.

```text
cabeza                     cola
  |                          |
  v                          v
[ Nuevo | nodo1 ] ----> [ Nodo 1 | null ]
```

Caso 6, lista con varios nodos: no toco `cola`, solo pongo el nodo nuevo de primero.

```text
cabeza                                        cola
  |                                             |
  v                                             v
[ Nuevo | nodo1 ] --> [ Nodo 1 | nodo2 ] --> [ Nodo 2 | null ]
```

## 4. La clase ListaEnlazada

Yo puse tres cosas en la clase: `cabeza`, `cola` y `tamanio`. Así sé por dónde empezar, por dónde terminar y cuántos nodos hay sin tener que contarlos.

- **`agregarAlFinal(dato)`**: creo el nodo y lo pongo detrás de `cola`. Si la lista está vacía, `cabeza` y `cola` apuntan al mismo nodo. Es O(1) porque no recorro.
- **`agregarAlInicio(dato)`**: creo el nodo, lo conecto con la `cabeza` y muevo `cabeza`. Es O(1) porque tampoco recorro.
- **`recorrer(callback)`**: voy de nodo en nodo y ejecuto la función que me dan con cada dato. Es O(n) porque visito todos.
- **`aArreglo()`**: hago lo mismo pero guardo los datos en un arreglo. Es O(n).
- **`estaVacia()`**: miro si `tamanio` es cero. Es O(1). También escribo un mensaje en pantalla.
- **`obtenerTamanio()`**: devuelvo `tamanio`. Es O(1).

En `pruebas/lista.js` probé los seis casos y miré la cabeza, la cola y el tamaño después de cada operación.

# Problemas que tuve y cómo los solucioné

- **No sabía importar ni exportar:** Al principio no entendía cómo traer un archivo desde otro y las pruebas me decían que no encontraban Nodo ni ListaEnlazada. Me di cuenta de que en Node se usa require para traer el archivo y module.exports para sacarlo. Lo arreglé escribiendo require('../src/Nodo') y require('../src/ListaEnlazada'), y poniendo module.exports = Nodo; y module.exports = ListaEnlazada; al final de cada archivo.
- **El tamaño no siempre coincidía:** A veces el tamanio no cuadraba con los nodos que veía. Lo encontré imprimiendo el tamaño después de cada uno de los seis casos y dejé el tamanio++ justo después de cada inserción.

# Minireto 3
## 5. Corregir el historial

Cumplí tres cosas nuevas:

- **`buscar(condicion)`**: recorro y devuelvo el primer dato que cumple la condición, o `null` si no está. Es O(n) porque en el peor caso recorro toda la lista.
- **`insertarDespuesDe(condicion, dato)`**: creo el nodo nuevo con el dato que me pasan y lo conecto después del nodo encontrado. Si ese nodo era la cola, muevo `cola` al nodo nuevo. Es O(n) por la búsqueda, aunque conectar sea rápido.
- **`eliminar(condicion)`**: quito el primer nodo que cumple y devuelvo su dato. Es O(n) por la búsqueda. Si no encuentro nada devuelvo `null` y la lista queda igual. Si la lista está vacía devuelvo `"Lista vacia"`.

### Dibujos de los tres casos de eliminación

Eliminar la cabeza: muevo `cabeza` al segundo nodo. Si era el único, `cabeza` y `cola` quedan en `null`.

```text
Antes:   cabeza --> [ Nodo 1 ] --> [ Nodo 2 ] --> [ Nodo 3 ]
Después:            [ Nodo 1 ] X   cabeza --> [ Nodo 2 ] --> [ Nodo 3 ]
```

Eliminar un nodo del medio: el anterior salta directo al siguiente.

```text
Antes:   [ Nodo 1 ] --> [ Nodo 2 ] --> [ Nodo 3 ]
Después: [ Nodo 1 ] -----------------> [ Nodo 3 ]
                          [ Nodo 2 ] X
```

Eliminar la cola: el penúltimo apunta a `null` y `cola` se mueve ahí.

```text
Antes:   [ Nodo 1 ] --> [ Nodo 2 ] --> [ Nodo 3 ]   cola
Después: [ Nodo 1 ] --> [ Nodo 2 ]   cola      [ Nodo 3 ] X
```

### ¿Por qué eliminar la cola requiere recorrer la lista?

Aunque tenga la cola a mano, cada nodo solo conoce al que viene después. No sé quién está justo antes de la cola, así que tengo que empezar en `cabeza` y avanzar hasta encontrarlo. Por eso eliminar la cola también es O(n).

### Casos borde que probé

- **Lista vacía**: `eliminar` devuelve `"Lista vacia"` y no pasa nada malo.
- **Un solo nodo**: al eliminarlo, `cabeza` y `cola` quedan en `null` y el tamaño baja a cero.
- **Cabeza**: `cabeza` se mueve al siguiente nodo.
- **Cola**: la nueva cola tiene `siguiente` igual a `null`.
- **Condición que no existe**: devuelve `null` y la lista no se modifica.
- **Insertar después de la cola**: uso un dato nuevo, la cola se mueve al nodo insertado y el tamaño sube a 4. En la prueba anterior inserté un dato distinto para no volver a usar el mismo nodo y dejar la cadena cortada.

# Problemas que tuve y cómo los solucioné

- **Me salía undefined en la consola:** Imprimía el resultado de una función y aparecía undefined. Era porque en ese camino la función no tenía return. Revisé una por una: buscar devuelve el dato o null, insertarDespuesDe devuelve el dato nuevo o null, y eliminar devuelve el dato borrado o null (y "Lista vacia" si la lista está vacía). Así supe qué esperar de cada una.
- **buscar me devolvía el nodo y no el dato:** En la prueba me tocaba poner .dato al final. Lo noté porque en consola salía el nodo con su siguiente y no solo la cita. Lo arreglé devolviendo actual.dato dentro de la función.
- **La cola se quedaba vieja al insertar al final:** La cadena se veía bien, pero cola seguía en el nodo anterior. Lo vi al imprimir la cola después de la prueba y lo arreglé con un if que mueve cola cuando el encontrado era la cola.
- **Tenía demasiados console.log:** La consola quedaba difícil de leer, así que dejé solo los mensajes que sirven para ver cabeza, cola y tamaño en cada caso.
- **Me aparecía any en el editor:** Como JavaScript no me obliga a decir qué devuelve cada función, el editor no sabía si era nodo, dato o null. Por eso anoté qué devuelve cada método y revisé los return uno por uno.

# Minireto 4

## 6. Comparar ListaEnlazada vs Arreglo

Realicé una comparación entre la lista enlazada y los arreglos, teniendo en cuenta la complejidad temporal de las operaciones solicitadas.

| Operación | Lista enlazada | Arreglo |
|---|---|---|
| Agregar al final | O(1) | O(1)  |
| Agregar al inicio | O(1) | O(n) |
| Acceder a la atención número k | O(n) | O(1) |
| Buscar un elemento | O(n) | O(n) |
| Eliminar el primero | O(1) | O(n) |

**Análisis de las operaciones**

- **Agregar al final:** en la lista enlazada es O(1) porque puedo utilizar la referencia a la cola. En un arreglo dinámico es O(1) amortizado, aunque puede requerir redimensionamiento.
- **Agregar al inicio:** en la lista enlazada es O(1) porque solamente actualizo la cabeza. En un arreglo es O(n) porque debo desplazar los elementos.
- **Acceder a la posición k:** en la lista enlazada es O(n) porque debo recorrer los nodos hasta encontrar la posición. En un arreglo es O(1) porque puedo acceder directamente mediante el índice.
- **Buscar:** ambas estructuras tienen complejidad O(n), porque en el peor caso debo revisar todos los elementos.
- **Eliminar el primero:** en la lista enlazada es O(1) porque actualizo la cabeza al siguiente nodo. En un arreglo es O(n) porque debo desplazar los elementos restantes.

**Conclusión**

Comprendí que ninguna estructura es mejor en todas las operaciones. La lista enlazada facilita las inserciones y eliminaciones al inicio, mientras que los arreglos permiten acceder directamente a cualquier posición. La elección depende de las operaciones que necesite realizar.

## 7. README del proyecto

Actualicé el README.md para explicar el propósito del proyecto, su organización, las estructuras de datos utilizadas y los pasos necesarios para ejecutarlo.

Documenté los siguientes elementos:

- La clase `ListaEnlazada`, encargada de almacenar los datos mediante nodos.
- La clase `RegistroClinico`, que administra los historiales de las mascotas.
- El uso de `Map` para relacionar cada mascota con su respectivo historial.
- Los objetos utilizados para representar las atenciones clínicas.
- El archivo `reporte.js`, encargado de cargar la información y generar los reportes.

También agregué las instrucciones para ejecutar el programa utilizando Node.js.

# Problemas que tuve y que podían presentarse

- **Orden de impresión del reporte:** tuve confusión al revisar el orden en que aparecían los encabezados y los totales. Revisé la ubicación de los `console.log()` dentro del recorrido para entender el orden de ejecución.

- **Formato de los costos:** No sabía como mostar precios y la ia me dijo que se podia usar `toLocaleString("es-CO")` para mostrar los costos con el formato numérico colombiano, pero al final lo deje como estaba para seguir con la misma estructura de los anteriores dias, pero lo implemnetare en los proximos proyectos.

- **Creación de historiales:** debía evitar crear varias listas para una misma mascota. Lo solucioné verificando primero si la mascota ya existía en el `Map` antes de crear su historial.

- **Orden cronológico:** las atenciones debían registrarse respetando el orden de las fechas. Utilicé `agregarAlFinal()` para conservar el orden de inserción de los datos proporcionados.

- **Complejidad de las operaciones:** debía diferenciar entre el costo de buscar un elemento y el de modificar los enlaces de un nodo. Aunque eliminar un nodo encontrado puede ser O(1), encontrarlo mediante una búsqueda es O(n).

## Cambio de repositorio

El proyecto se trabajó al principio dentro de un repositorio en conjunto con otros trabajos de la materia. No me fijé bien al configurar los permisos y terminé con colaboradores que no correspondían, además de otros problemas en el historial por las versiones que se subían desde distintos lugares. Como las indicaciones pedían un repositorio por semana, separé lo que estaba en `Algorithms-2` y dejé cada proyecto en su repositorio respectivo. Patitas Motor quedó en el suyo y Cafe Origen Analítica en el suyo. El historial de este proyecto se rearmó con los commits que corresponden al trabajo y la versión final se subió como un commit nuevo, sin arrastrar los problemas anteriores.

# Minireto 5

## 8. Implementación de una cola basada en nodos

En este minireto implementé una estructura de datos tipo cola utilizando nodos y el principio FIFO (First In, First Out), donde el primer elemento que ingresa es el primero en salir.

Para construirla reutilicé la clase `Nodo.js` y trabajé con dos referencias principales:

- **frente:** apunta al primer elemento de la cola.
- **final:** apunta al último elemento de la cola.

Implementé los métodos `encolar()`, `desencolar()`, `verFrente()`, `estaVacia()` y `tamanio()`.

### Funcionamiento

Al encolar a Lola, Toby y Mía, la estructura queda de la siguiente manera:

```text
frente                         final
   |                              |
   v                              v
[Lola] ------> [Toby] ------> [Mía] ------> null
```

Después de desencolar una vez, Lola sale y Toby pasa a ser el nuevo frente.

```text
frente                  final
   |                       |
   v                       v
[Toby] -------------> [Mía] ------> null
```

### Casos especiales

También comprobé los siguientes casos:

- Desencolar una cola vacía devuelve `null`.
- Consultar el frente de una cola vacía devuelve `null`.
- Al eliminar el último elemento, las referencias `frente` y `final` quedan en `null`.
- El tamaño disminuye correctamente después de cada eliminación.

### Pruebas realizadas

Creé `pruebas/cola.js` para probar cinco turnos con las propiedades mascota, tutor, horaLlegada y motivo.

Comprobé que los turnos fueran atendidos respetando el orden de llegada: Lola, Toby, Mía, Max y Luna.

También prob===== 1. Agregar A =====
Historial: [ 'A' ]
Deshacer: agregar A
Rehacer: Vacía

===== 2. Agregar B =====
Historial: [ 'A', 'B' ]
Deshacer: agregar B -> agregar A
Rehacer: Vacía

===== 3. Eliminar A =====
Historial: [ 'B' ]
Deshacer: eliminar A -> agregar B -> agregar A
Rehacer: Vacía

===== 4. Deshacer =====
Historial: [ 'A', 'B' ]
Deshacer: agregar B -> agregar A
Rehacer: eliminar A

===== 5. Deshacer =====
Historial: [ 'A' ]
Deshacer: agregar A
Rehacer: agregar B -> eliminar A

===== 6. Rehacer =====
Historial: [ 'A', 'B' ]
Deshacer: agregar B -> agregar A
Rehacer: eliminar A

===== 7. Agregar C =====
Historial: [ 'A', 'B', 'C' ]
Deshacer: agregar C -> agregar B -> agregar A
Rehacer: Vacía

Resultado del último rehacer: null

===== 8. Rehacer después de agregar C =====
Historial: [ 'A', 'B', 'C' ]
Deshacer: agregar C -> agregar B -> agregar A
Rehacer: Vacía

===== CASOS ESPECIALES =====
Deshacer vacío: null
Rehacer vacío: nullé el comportamiento de la cola cuando queda vacía.

### Resultados de rendimiento

Realicé una comparación entre mi cola basada en nodos y un arreglo utilizando 100.000 elementos.

Los resultados obtenidos fueron:

| Operación | Tiempo obtenido |
|---|---:|
| Cola - Encolar | 16.823 ms |
| Cola - Desencolar | 1.39 ms |
| Arreglo - Push | 2.116 ms |
| Arreglo - Shift | 648.166 ms |

### Análisis de resultados

Al comparar los resultados observé que el arreglo fue más rápido al agregar elementos mediante `push()`, mientras que mi cola basada en nodos tuvo un mejor rendimiento al retirar elementos.

La diferencia más notable apareció en `desencolar()` y `shift()`. Mi implementación tardó 1.39 ms, mientras que el arreglo tardó 648.166 ms.

Esto ocurre porque mi cola solamente actualiza la referencia al siguiente nodo, mientras que `shift()` debe reorganizar los elementos restantes del arreglo.

Con esta comparación comprobé experimentalmente la ventaja de utilizar una cola enlazada cuando se necesitan realizar muchas operaciones de eliminación al inicio.

### Complejidad temporal

| Operación | Cola con nodos | Arreglo |
|---|---|---|
| Encolar / Push | O(1) | O(1) amortizado |
| Desencolar / Shift | O(1) | O(n) |
| Ver frente | O(1) | O(1) |
| Está vacía | O(1) | O(1) |
| Tamaño | O(1) | O(1) |

### Conclusión

Comprendí que una cola basada en nodos permite agregar y retirar elementos sin necesidad de desplazar los demás. La principal diferencia frente a los arreglos está en la operación de eliminación, ya que `shift()` requiere reorganizar los elementos restantes, mientras que mi implementación solamente actualiza las referencias.

Con este ejercicio reforcé el manejo de nodos, referencias y estructuras FIFO, además de comprender mejor la importancia de analizar la complejidad temporal de las operaciones.

# Minireto 6

## 9. Sistema de recepción con prioridad

En este minireto implementé un sistema de recepción veterinaria utilizando dos colas independientes: una para urgencias y otra para consultas generales.

El objetivo fue administrar los turnos teniendo en cuenta que las urgencias tienen prioridad, pero conservando el orden de llegada dentro de cada categoría.

### Implementación de Recepcion

Creé la clase `Recepcion.js`, donde reutilicé la clase `Cola` del minireto anterior.

Implementé los siguientes métodos:

- `registrarLlegada(turno)`: clasifica cada mascota según su tipo de atención.
- `llamarSiguiente()`: selecciona primero las urgencias y después las consultas generales.
- `hayTurnos()`: comprueba si todavía existen mascotas esperando.

### Cálculo manual de la simulación

Antes de programar, calculé el orden de atención teniendo en cuenta que cada consulta dura 20 minutos y que solamente existe un consultorio.

| Orden | Mascota | Tipo | Llegada | Inicio de atención | Espera |
|---|---|---|---|---|---|
| 1 | Toby | General | 8:00 | 8:00 | 0 min |
| 2 | Luna | Urgencia | 8:10 | 8:20 | 10 min |
| 3 | Kira | Urgencia | 8:25 | 8:40 | 15 min |
| 4 | Rocky | Urgencia | 9:00 | 9:00 | 0 min |
| 5 | Max | General | 8:05 | 9:20 | 75 min |
| 6 | Simón | General | 8:20 | 9:40 | 80 min |
| 7 | Nala | General | 8:40 | 10:00 | 80 min |

### Simulación por eventos

Creé el archivo `simulacion.js` para representar el funcionamiento de la recepción durante la mañana.

Convertí las horas a minutos para facilitar los cálculos y utilicé eventos para identificar las llegadas y la finalización de cada atención.

También implementé una función para convertir nuevamente los minutos al formato de hora.

### Resultados esperados

| Mascota | Tipo | Tiempo de espera |
|---|---|---:|
| Toby | General | 0 min |
| Luna | Urgencia | 10 min |
| Kira | Urgencia | 15 min |
| Rocky | Urgencia | 0 min |
| Max | General | 75 min |
| Simón | General | 80 min |
| Nala | General | 80 min |

### Promedios de espera

Para calcular los promedios utilicé acumuladores y separé los resultados según el tipo de atención.

| Categoría | Promedio |
|---|---:|
| Urgencias | 8.33 minutos |
| Generales | 58.75 minutos |

### Comparación y análisis

Al comparar el cálculo manual con el resultado esperado de la simulación, comprobé que la prioridad de las urgencias modifica el orden de atención, incluso cuando algunas consultas generales llegaron primero.

Un caso importante fue el de Rocky, quien llegó a las 9:00, justo cuando terminó la atención de Kira. Por esta razón, debía registrarse su llegada antes de seleccionar al siguiente paciente, permitiendo que recibiera prioridad.

### Conclusión

Con este ejercicio aprendí a combinar dos colas para administrar prioridades sin perder el principio FIFO dentro de cada categoría.

También reforcé el manejo de eventos, conversiones de tiempo, acumuladores y cálculos de promedios.

Comprendí que una estructura de datos puede combinarse con otras para resolver problemas más complejos, como la administración de turnos en un sistema de recepción veterinaria como en este caso.

**Nota** : El intervalo de tiempo reducido entre este commit y el anterior se debe a una corrección en la configuración de las credenciales locales de Git (usuario y correo) y la actualización de la marca de tiempo del historial.

# Minireto 7

## Implementación de una pila y sistema de deshacer y rehacer

En este minireto implementé una estructura de datos tipo pila utilizando nodos y el principio LIFO (Last In, First Out).

Decidí utilizar nodos porque permiten agregar y retirar elementos desde el tope sin desplazar los demás elementos.

### Implementación de Pila

Creé el archivo `Pila.js` con los siguientes métodos:

- `apilar(dato)`: agrega un elemento al tope.
- `desapilar()`: retira y devuelve el elemento superior.
- `verTope()`: consulta el elemento superior.
- `estaVacia()`: comprueba si la pila está vacía.
- `tamanio()`: devuelve la cantidad de elementos.

Todas las operaciones principales de la pila tienen complejidad O(1).

### Sistema de deshacer y rehacer

Creé la clase `Editor.js`, donde utilicé dos pilas:

- Pila de deshacer: almacena las acciones realizadas.
- Pila de rehacer: almacena las acciones que fueron deshechas.

Implementé los métodos `agregar()`, `eliminar()`, `deshacer()` y `rehacer()`.

Cada acción almacena la información necesaria para poder revertirla o ejecutarla nuevamente.

Para las eliminaciones también conservé la posición original de la atención, permitiendo recuperar el orden del historial clínico.

### Prueba de funcionamiento

Realicé la siguiente secuencia de operaciones:

1. Agregar A.
2. Agregar B.
3. Eliminar A.
4. Deshacer.
5. Deshacer.
6. Rehacer.
7. Agregar C.
8. Rehacer.

### Traza de las operaciones

La primera acción de cada pila corresponde al tope.

| Paso | Operación | Historial | Deshacer | Rehacer |
|---|---|---|---|---|
| 1 | Agregar A | A | Agregar A | Vacía |
| 2 | Agregar B | A, B | Agregar B, A | Vacía |
| 3 | Eliminar A | B | Eliminar A, Agregar B, Agregar A | Vacía |
| 4 | Deshacer | A, B | Agregar B, Agregar A | Eliminar A |
| 5 | Deshacer | A | Agregar A | Agregar B, Eliminar A |
| 6 | Rehacer | A, B | Agregar B, Agregar A | Eliminar A |
| 7 | Agregar C | A, B, C | Agregar C, Agregar B, Agregar A | Vacía |
| 8 | Rehacer | A, B, C | Agregar C, Agregar B, Agregar A | Vacía |

### Casos especiales

También contemplé las situaciones en las que se intenta deshacer o rehacer cuando las pilas están vacías. En estos casos las operaciones devuelven `null` sin generar errores.

Comprobé además que realizar una acción nueva después de deshacer limpia la pila de rehacer, evitando recuperar acciones anteriores que ya no corresponden al historial actual.

### Complejidad

| Operación | Complejidad |
|---|---|
| Apilar | O(1) |
| Desapilar | O(1) |
| Ver tope | O(1) |
| Está vacía | O(1) |
| Tamaño | O(1) |

Las operaciones de búsqueda y eliminación dentro del historial pueden requerir recorrer la lista enlazada, por lo que su complejidad depende de la cantidad de atenciones almacenadas.

### Verificación final

Ejecuté las ocho operaciones solicitadas y comprobé que los resultados coincidieran con la traza manual. Las dos pilas conservaron el orden correcto de las acciones y el historial clínico se actualizó correctamente después de cada operación.

También comprobé que, después de agregar una nueva atención, la pila de rehacer quedara vacía. Finalmente, ejecuté rehacer nuevamente y verifiqué que devolviera `null` sin modificar el historial.

### Conclusión

Con este ejercicio aprendí a implementar una pila utilizando nodos y a combinar dos pilas para desarrollar un sistema de deshacer y rehacer.

Comprendí cómo almacenar acciones junto con la información necesaria para revertirlas y cómo controlar la pila de rehacer cuando se realiza una operación nueva.

También reforcé el uso de listas enlazadas y la importancia de conservar la posición original de los elementos al restaurarlos.

# Minireto 8

## Integración completa del motor Patitas — versión v0.2

En este minireto integré las estructuras de datos desarrolladas anteriormente para simular una mañana completa de atención veterinaria.

### Integración de la simulación

Actualicé `src/simulacion.js` para utilizar las clases `Recepcion` y `Editor`. La recepción administra los turnos mediante dos colas: una para urgencias y otra para consultas generales. Las urgencias se atienden primero y cada cola conserva el orden de llegada.

La simulación trabaja por eventos. Registra las llegadas y detecta cuándo termina una consulta. Es en el momento de finalización cuando se agrega la atención al historial clínico correspondiente mediante `editor.agregar()`.

Cada registro contiene la hora de llegada, la hora de inicio, la hora de finalización, el motivo, el tipo de atención y el tiempo de espera.

### Corrección de un registro equivocado

Para comprobar el funcionamiento del editor, simulé que la atención de Luna se guardaba por error en el historial de Toby.

Después ejecuté `editor.deshacer()` para retirar ese registro y volví a agregar la atención en el historial de Luna. De esta manera, el error no quedó almacenado y la atención terminó asociada a la mascota correcta.

### Reporte de la mañana

La simulación muestra el orden de atención, el tipo de consulta, el motivo, las horas de llegada, inicio y finalización, y el tiempo de espera de cada mascota. También calcula los promedios de espera para urgencias y consultas generales.

Con una duración fija de 20 minutos por consulta, los resultados de la simulación son:

| Orden | Mascota | Tipo | Llegada | Inicio | Finalización | Espera |
|---:|---|---|---|---|---|---:|
| 1 | Toby | General | 08:00 | 08:00 | 08:20 | 0 min |
| 2 | Luna | Urgencia | 08:10 | 08:20 | 08:40 | 10 min |
| 3 | Kira | Urgencia | 08:25 | 08:40 | 09:00 | 15 min |
| 4 | Rocky | Urgencia | 09:00 | 09:00 | 09:20 | 0 min |
| 5 | Max | General | 08:05 | 09:20 | 09:40 | 75 min |
| 6 | Simón | General | 08:20 | 09:40 | 10:00 | 80 min |
| 7 | Nala | General | 08:40 | 10:00 | 10:20 | 80 min |

Promedio de espera de urgencias: 8,33 minutos.

Promedio de espera de consultas generales: 58,75 minutos.

### Tabla de estructuras y complejidades

Las complejidades corresponden a las implementaciones del proyecto. Para las operaciones de `Map`, se indica la complejidad promedio esperada.

| Estructura | Principio | Uso en Patitas | Operaciones principales y complejidad |
|---|---|---|---|
| Cola | FIFO | Mantener el orden de llegada de los turnos de una misma categoría. | `encolar`: O(1); `desencolar`: O(1); `verFrente`: O(1); `estaVacia`: O(1); `tamanio`: O(1). |
| Pila | LIFO | Guardar las acciones para deshacer y rehacer. | `apilar`: O(1); `desapilar`: O(1); `verTope`: O(1); `estaVacia`: O(1); `tamanio`: O(1). |
| Lista enlazada | Secuencial | Almacenar las atenciones de cada mascota. | `agregarAlFinal`: O(1); `agregarAlInicio`: O(1); `buscar`: O(n); `eliminar`: O(n); `insertarEnIndice`: O(n); `recorrer`: O(n). |
| Registro clínico | Acceso por clave y almacenamiento secuencial | Relacionar cada mascota con su lista de atenciones mediante un `Map`. | `registrarAtencion`: O(1) promedio; `obtenerHistorial`: O(1) promedio; `obtenerMascotas`: O(1) para obtener el iterador. |
| Recepción | FIFO con prioridad | Separar urgencias y consultas generales, atendiendo primero las urgencias. | `registrarLlegada`: O(1); `llamarSiguiente`: O(1); `hayTurnos`: O(1). |
| Editor | LIFO mediante dos pilas | Registrar cambios en historiales y permitir deshacerlos o rehacerlos. | `agregar`: O(1) promedio si no hay acciones que limpiar en rehacer; `deshacer` una adición: O(n); `rehacer` una adición: O(1) promedio; `eliminar`: O(n); `deshacer` una eliminación: O(n); `limpiarRehacer`: O(r), donde r es la cantidad de acciones pendientes en esa pila. |

### Validación de sala vacía

Modifiqué `Recepcion.llamarSiguiente()` para mostrar un mensaje cuando no hay turnos pendientes y devolver `null`. También agregué una prueba en `pruebas/recepcion.js` para comprobar la sala vacía, la prioridad de las urgencias y el comportamiento después de atender todos los turnos.

### Verificación

Ejecuté la simulación con `node src/simulacion.js` y comprobé que se completaran las siete atenciones, que el registro equivocado se deshiciera y que los historiales conservaran las atenciones correctas.

También ejecuté `node pruebas/recepcion.js` para verificar el caso de sala vacía y el orden de prioridad.

### Conclusión

Con este minireto integré colas, pilas y listas enlazadas en un mismo flujo de trabajo. Comprendí la importancia de registrar las atenciones cuando terminan, conservar la prioridad de los turnos y utilizar el sistema de deshacer para corregir errores sin dejar información inconsistente.

Esta versión representa la integración del motor Patitas y la actualización de su documentación a la versión v0.2.

# Minireto 9

## Recorrido recursivo del catálogo de servicios de Patitas

En este minireto me propuse contar los servicios, mostrar el catálogo con sus precios y calcular cuántos niveles tiene. Antes de programar, revisé la estructura de las categorías y definí cómo iba a resolver cada función.

### Diseño de las funciones recursivas

Para las tres funciones identifiqué el mismo caso base. Cuando una categoría tiene el arreglo de subcategorías vacío, el ciclo `for...of` no se ejecuta y la función termina sin hacer más llamadas recursivas.

| Función | Caso base | Reducción | Combinación |
|---|---|---|---|
| `contarServicios(categoria)` | Devuelvo la cantidad de servicios propios. | Llamo a la función con cada subcategoría. | A la cantidad de servicios propios le sumo el total que me devuelve cada llamada. |
| `listarCatalogo(categoria, nivel)` | Imprimo la categoría y sus servicios con sus respectivos precios. | Paso cada subcategoría a la función y aumento el nivel en uno. | Primero muestro la categoría y sus servicios. Después imprimo cada rama en orden con la sangría correspondiente. |
| `profundidad(categoria)` | Devuelvo 1 porque cuento la categoría actual como un nivel. | Calculo la profundidad de cada subcategoría. | Conservo la mayor profundidad que obtuve y le sumo 1 por la categoría actual. |

Para la sangría decidí empezar en el nivel 0 con Patitas. Para medir la profundidad conté a Patitas como el primer nivel. Por eso, aunque el nombre de la clínica se imprime sin espacios al inicio, la ruta Patitas → Consultas → Especializada tiene 3 niveles.

### Implementación del catálogo

Guardé el catálogo en `src/catalogo.js` y utilicé un ciclo `for...of` para recorrer las subcategorías en cada función. Para mostrar la jerarquía utilicé `"  ".repeat(nivel)` y dejé dos espacios adicionales para diferenciar cada servicio de la categoría a la que pertenece.

### Traza de la pila de llamadas

Para hacer la traza de `contarServicios()` elegí la categoría Cirugías. Empecé con un total de 0 porque Cirugías no tiene servicios propios. En la tabla escribí la pila desde la base hasta el tope.

| Paso | Operación | Pila de llamadas | Resultado |
|---:|---|---|---|
| 1 | Entré a Cirugías | Cirugías | Inicié el total en 0. |
| 2 | Llamé a Esterilización | Cirugías → Esterilización | Conté 2 servicios, Gata y Perra. |
| 3 | Regresé a Cirugías | Cirugías | Sumé 0 + 2 y obtuve 2. |
| 4 | Llamé a Limpieza dental | Cirugías → Limpieza dental | Conté 1 servicio, Con anestesia. |
| 5 | Regresé a Cirugías | Cirugías | Sumé 2 + 1 y obtuve 3. |
| 6 | Terminé la llamada de Cirugías | Vacía | Devolví 3 servicios. |

### Verificación

Ejecuté `node src/catalogo.js` y revisé el listado original. Después agregué Oftalmología dentro de Especializada con un servicio llamado Consulta oftalmológica y le asigné un precio de ejemplo de $120000. Volví a ejecutar las tres funciones sin modificar su código.

| Catálogo | Cantidad de servicios | Profundidad |
|---|---:|---:|
| Original | 9 | 3 |
| Con Oftalmología | 10 | 4 |

Comprobé que Oftalmología quedó un nivel debajo de Especializada y que la consulta apareció con su precio. También revisé que Cirugías volviera a quedar a la misma altura que Consultas al terminar el recorrido de la primera rama.

### Conclusión

Con este ejercicio comprendí por qué tenía que revisar las subcategorías incluso cuando una categoría no tenía servicios propios. Si hubiera terminado el recorrido al encontrar el arreglo de servicios vacío en Cirugías, habría dejado por fuera los tres servicios que encontré en la traza.

# Minireto 10

## Rutas y paquetes del catálogo de servicios

En este minireto retomé el catálogo de Patitas porque al buscar el servicio Gata necesitaba saber cuánto costaba y a qué tipo de cirugía pertenecía.

### Búsqueda de un servicio y construcción de la ruta

En `buscarServicio()` revisé primero los servicios de la categoría actual. Si encontraba el nombre, devolvía el objeto con su precio. Cuando una llamada recursiva me devolvía el servicio, lo retornaba de inmediato para evitar seguir buscando en las demás ramas.

En `rutaDeServicio()` guardé en un arreglo el nombre de cada categoría que visité. Si terminaba de revisar una rama sin encontrar el servicio, retiraba el último nombre con `pop()`.

### Traza de la búsqueda de Gata

| Paso | Operación | Ruta que conservé |
|---:|---|---|
| 1 | Entré al catálogo | Patitas |
| 2 | Revisé Consultas y Especializada | Patitas → Consultas → Especializada |
| 3 | Salí de Especializada y después de Consultas | Patitas |
| 4 | Entré a Cirugías | Patitas → Cirugías |
| 5 | Revisé Esterilización | Patitas → Cirugías → Esterilización |
| 6 | Encontré Gata por $280.000 | Patitas → Cirugías → Esterilización → Gata |

### Cálculo del paquete y error del descuento repetido

Para calcular el precio del paquete separé la suma del descuento. En `sumarPrecios()` acumulé los precios de todas las ramas y en `precioPaquete()` desconté el 10 % una sola vez.

Con Cirugías revisé qué pasaría si aplicara el descuento dentro de cada llamada recursiva.

| Categoría | Suma sin descuento | Resultado si descuento en cada llamada |
|---|---:|---:|
| Esterilización | $280.000 + $350.000 = $630.000 | $567.000 |
| Limpieza dental | $150.000 | $135.000 |
| Cirugías | $630.000 + $150.000 = $780.000 | ($567.000 + $135.000) × 0,90 = $631.800 |

Al sumar los dos valores ya descontados obtuve $702.000. Si volviera a descontar el 10 % al regresar a Cirugías, cobraría $70.200 de menos. Por eso calculé el descuento sobre los $780.000 originales y obtuve un precio final de $702.000.

### Verificación

Ejecuté `node pruebas/catalogo.js` con el catálogo original de 9 servicios. Comprobé que Consulta general estaba directamente en Consultas, que Gata aparecía en Esterilización y que al buscar Peluquería tanto el servicio como la ruta devolvían `null`. También probé la búsqueda con una rama que generaría un error si llegaba a recorrerla después de encontrar el servicio.

Con `serviciosEnRango()` incluí los dos límites del rango. Entre $80.000 y $150.000 encontré Consulta a domicilio, Dermatología, Cardiología, Con anestesia y Triple felina. Con una categoría vacía obtuve un arreglo vacío y un paquete de $0.

### Conclusión

Aprendí que para encontrar un servicio podía detener el recorrido con la primera coincidencia. En cambio, para calcular el precio de un paquete o reunir los servicios de un rango tuve que revisar todas las ramas. El ejemplo de Cirugías me ayudó a entender por qué debía terminar la suma antes de aplicar el descuento.

# Minireto 11

## Recorrido recursivo del historial clínico

En este minireto volví a trabajar con la lista enlazada que implementé el primer día. Esta vez tomé cada nodo como el inicio de un historial más pequeño y avancé pasando el nodo siguiente a una función auxiliar.

### Implementación de los métodos recursivos

En `tamanioRecursivo()` sumé 1 por cada nodo y en `costoTotalRecursivo()` sumé el costo de cada atención. Para ambos métodos devolví 0 al llegar a un nodo `null`.

En `buscarRecursivo()` devolví la primera atención que cumplía la condición. Si llegaba al final de la lista sin encontrarla, devolvía `null`.

### Traza de la pila de llamadas

Para entender cómo funcionaba `imprimirAlReves()` tomé el historial de Lola. Dejé la impresión después de la llamada recursiva para que cada atención quedara pendiente hasta terminar de recorrer el resto de la lista.

| Paso | Operación | Pila de llamadas desde la base | Atención que imprimí |
|---:|---|---|---|
| 1 | Entré al primer nodo | 02/02 | Ninguna |
| 2 | Avancé al segundo | 02/02 → 15/03 | Ninguna |
| 3 | Avancé al tercero | 02/02 → 15/03 → 20/05 | Ninguna |
| 4 | Llegué al caso base | 02/02 → 15/03 → 20/05 → null | Ninguna |
| 5 | Terminé la llamada del tercer nodo | 02/02 → 15/03 | Limpieza dental |
| 6 | Terminé la llamada del segundo nodo | 02/02 | Control de peso |
| 7 | Terminé la llamada del primer nodo | Vacía | Vacunación anual |

Como la última llamada pendiente fue la primera en continuar, pude mostrar las atenciones desde la más reciente sin crear otra pila ni guardar los datos en un arreglo dentro del método.

### Verificación de los historiales

Ejecuté `node pruebas/historialRecursivo.js` y comparé los resultados con los recorridos iterativos del mismo registro que utilicé en el reporte. Para la búsqueda usé como condición que el motivo fuera Vacunación anual.

| Mascota | Atenciones | Costo total | Vacunación anual | Fechas en orden inverso |
|---|---:|---:|---|---|
| Lola | 3 | $275.000 | 02/02 | 20/05, 15/03, 02/02 |
| Toby | 3 | $265.000 | 05/04 | 05/04, 12/01, 10/01 |
| Mía | 2 | $280.000 | Sin registro | 25/02, 18/02 |

Comprobé que los resultados coincidieran en los tres historiales. También probé una lista vacía y obtuve 0 atenciones, un costo de $0 y `null` en la búsqueda. Al imprimirla al revés no apareció ninguna atención.

### Prueba con 100.000 atenciones

Generé una lista de 100.000 nodos y al ejecutar `tamanioRecursivo()` obtuve el error `RangeError: Maximum call stack size exceeded`.

Cada llamada quedó esperando el resultado de la siguiente para poder sumar 1. La pila se llenó antes de llegar al final de la lista. Con el recorrido iterativo sí logré contar las 100.000 atenciones porque solo tuve que avanzar de un nodo al siguiente y actualizar el contador.

### Comparación de complejidades

Tomé n como la cantidad de atenciones y comparé el peor caso. Para la memoria conté únicamente el espacio adicional de cada operación.

| Operación | Tiempo iterativo | Memoria iterativa | Tiempo recursivo | Memoria recursiva |
|---|---|---|---|---|
| Contar recorriendo los nodos | O(n) | O(1) | O(n) | O(n) |
| Sumar los costos | O(n) | O(1) | O(n) | O(n) |
| Buscar una atención | O(n) | O(1) | O(n) | O(n) |
| Imprimir al revés | O(n) | O(n) con un arreglo | O(n) | O(n) en la pila |

### Decisión final y conclusión

Para consultar el tamaño decidí conservar `obtenerTamanio()` porque ya actualizo el contador al insertar y eliminar nodos. Así consulto la cantidad en O(1). Para sumar los costos elegí `recorrer()` y para buscar elegí `buscar()`, ya que ambos mantienen constante la memoria adicional.

Para mostrar historiales largos al revés prefiero recorrer desde el final el arreglo que obtengo con `aArreglo()`. Aunque también ocupa O(n), evito depender del límite de llamadas de JavaScript. Conservé los métodos recursivos para comparar las dos soluciones y entender cómo influye el tamaño del historial.

# Minireto 12

## Integración y lanzamiento del motor Patitas — versión v1.0

En este minireto reuní el trabajo de la semana en `demo.js` para mostrar en una sola ejecución cómo funciona la atención de las mascotas desde que llegan a recepción hasta que consulto sus historiales.

### Organización del proyecto

Separé las clases Nodo, ListaEnlazada, Cola y Pila en `src/estructuras/`. En `src/dominio/` agrupé el registro clínico, la recepción, el editor y el catálogo. Después actualicé las rutas de los módulos en los reportes y en las pruebas.

### Demostración del motor

Primero mostré el catálogo original con sus 9 servicios. Después reutilicé la simulación de la mañana para atender los 7 turnos. Aunque Max llegó antes que Luna, atendí primero a Luna porque su turno era una urgencia y la consulta de Toby ya había terminado.

Para comprobar la corrección, registré por error la atención de Luna en Toby y la retiré con `deshacer()`. Luego la guardé en Luna. Deshice esta última acción y la recuperé con `rehacer()`. Al revisar los historiales finales comprobé que Toby conservó su control de vacunas y Luna quedó con una sola atención por intoxicación.

Por último, busqué Gata y obtuve la ruta Patitas → Cirugías → Esterilización → Gata. Comparé los $280.000 del servicio individual con los $702.000 del paquete completo de Cirugías.

### Verificación final

Ejecuté `node demo.js` y revisé las cinco secciones. Con `node pruebas/todo.js` comprobé los casos normales y los casos borde de cada estructura. También verifiqué el orden de los turnos y que cada atención quedara registrada una sola vez en la mascota correspondiente.

### Resumen de los miniretos de la semana

| Minireto | Qué construí | Qué estructura elegí y por qué |
|---:|---|---|
| 1 | Representé las primeras atenciones y las conecté. | Utilicé nodos para guardar cada dato junto con la referencia al siguiente. |
| 2 | Implementé la lista enlazada y sus recorridos. | Conservé la cabeza y la cola para agregar atenciones en ambos extremos sin recorrer la lista. |
| 3 | Agregué la búsqueda, la inserción y la eliminación. | Trabajé con los enlaces entre nodos para modificar el historial sin desplazar los demás datos. |
| 4 | Construí el registro clínico y el reporte de costos. | Usé un Map para encontrar la lista de cada mascota por su nombre. |
| 5 | Implementé la cola de turnos. | Guardé el frente y el final para atender en orden de llegada. |
| 6 | Organicé la recepción con prioridad. | Separé los turnos en dos colas para dar prioridad a las urgencias y conservar el orden de cada grupo. |
| 7 | Implementé el editor de historiales. | Usé dos pilas para recuperar la última acción y conservar las que podía rehacer. |
| 8 | Simulé una mañana de atención y corregí un registro equivocado. | Combiné las colas de recepción, las listas de los historiales y las pilas del editor. |
| 9 | Conté los servicios, mostré el catálogo y calculé su profundidad. | Utilicé categorías anidadas y recursión porque cada rama podía tener una cantidad diferente de niveles. |
| 10 | Busqué servicios, construí rutas y calculé paquetes. | Guardé la ruta en un arreglo para poder retirar las categorías descartadas y sumé las ramas antes de descontar. |
| 11 | Comparé las operaciones recursivas e iterativas del historial. | Aproveché la pila de llamadas para imprimir al revés y elegí la iteración para recorrer historiales largos. |
| 12 | Integré la demostración, las pruebas y la documentación. | Reutilicé las estructuras anteriores para que la recepción y el editor trabajaran sobre los mismos registros que mostré al final. |

### Conclusión

Al terminar la semana entendí que el orden en que necesito recuperar los datos me ayuda a escoger la estructura. En recepción tuve que respetar el orden de llegada de cada grupo, mientras que para corregir el historial necesité recuperar primero el último cambio. La prueba de las 100.000 atenciones también me enseñó a tener en cuenta la memoria que utiliza cada solución.
