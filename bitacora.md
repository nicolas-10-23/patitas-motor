# Bitácora: Listas Enlazadas Simples

## MINIRETO 1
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

Problemas que tuve y cómo los solucioné

- No sabía importar ni exportar. Al principio no entendía cómo traer un archivo desde otro y las pruebas me decían que no encontraban Nodo ni ListaEnlazada. Me di cuenta de que en Node se usa require para traer el archivo y module.exports para sacarlo. Lo arreglé escribiendo require('../src/Nodo') y require('../src/ListaEnlazada'), y poniendo module.exports = Nodo; y module.exports = ListaEnlazada; al final de cada archivo.
- El tamaño no siempre coincidía. A veces el tamanio no cuadraba con los nodos que veía. Lo encontré imprimiendo el tamaño después de cada uno de los seis casos y dejé el tamanio++ justo después de cada inserción.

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

Problemas que tuve y cómo los solucioné

- Me salía undefined en la consola. Imprimía el resultado de una función y aparecía undefined. Era porque en ese camino la función no tenía return. Revisé una por una: buscar devuelve el dato o null, insertarDespuesDe devuelve el dato nuevo o null, y eliminar devuelve el dato borrado o null (y "Lista vacia" si la lista está vacía). Así supe qué esperar de cada una.
- buscar me devolvía el nodo y no el dato. En la prueba me tocaba poner .dato al final. Lo noté porque en consola salía el nodo con su siguiente y no solo la cita. Lo arreglé devolviendo actual.dato dentro de la función.
- La cola se quedaba vieja al insertar al final. La cadena se veía bien, pero cola seguía en el nodo anterior. Lo vi al imprimir la cola después de la prueba y lo arreglé con un if que mueve cola cuando el encontrado era la cola.
- Tenía demasiados console.log. La consola quedaba difícil de leer, así que dejé solo los mensajes que sirven para ver cabeza, cola y tamaño en cada caso.
- Me aparecía any en el editor. Como JavaScript no me obliga a decir qué devuelve cada función, el editor no sabía si era nodo, dato o null. Por eso anoté qué devuelve cada método y revisé los return uno por uno.