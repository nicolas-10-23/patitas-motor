# Patitas Motor

## Descripción

Patitas Motor es un proyecto desarrollado para practicar estructuras de datos mediante JavaScript. En este MiniReto se implementa un sistema de registro clínico veterinario que permite administrar los historiales de diferentes mascotas, registrar sus atenciones y generar reportes con información sobre consultas, costos y vacunaciones.

## Estructura del proyecto

```text
Patitas-Motor/
│
├── src/
│   ├── Nodo.js
│   ├── ListaEnlazada.js
│   ├── Cola.js
│   ├── Pila.js
│   ├── Recepcion.js
│   ├── Editor.js
│   ├── RegistroClinico.js
│   ├── simulacion.js
│   └── reporte.js
│
├── pruebas/
│   ├── nodos.js
│   ├── lista.js
│   ├── cola.js
│   └── editor.js
│
    README.md
└── bitacora.md
```

## Estructuras de datos utilizadas

- **Lista enlazada:** permite almacenar las atenciones clínicas de cada mascota mediante nodos conectados.
- **Map:** permite administrar los diferentes historiales, utilizando el nombre de cada mascota como clave.
- **Objetos:** representan cada atención clínica mediante sus propiedades: fecha, motivo, veterinario y costo.
- **Cola:** estructura FIFO basada en nodos que permite administrar turnos respetando el orden de llegada.
- **Colas con prioridad:** se utilizan dos colas independientes para separar urgencias y consultas generales.

## Funcionamiento

El sistema permite:

- Registrar atenciones clínicas para diferentes mascotas.
- Crear automáticamente un historial cuando se registra una mascota por primera vez.
- Agregar nuevas atenciones al final de cada lista enlazada.
- Consultar los historiales clínicos.
- Generar reportes con el número de atenciones y el costo total.
- Consultar la vacunación registrada mediante el método `buscar()`.

## Ejecución

### Requisitos

- Node.js instalado.
- Proyecto descargado localmente.

### Ejecutar el reporte

Desde la carpeta raíz del proyecto, ejecutar:

```bash
node src/reporte.js
```

El programa muestra los historiales clínicos de las mascotas registradas, sus atenciones, el número de consultas, los costos totales y la última vacunación encontrada.

### Ejecutar las pruebas

Los archivos de prueba se encuentran dentro de la carpeta `pruebas/`.

Para ejecutar los archivos individualmente:

```bash
node pruebas/lista.js
```

```bash
node pruebas/nodos.js
```

### Ejecutar la simulación de recepción

```bash
node src/simulacion.js
```
## Objetivos del proyecto

- Aplicar composición de clases.
- Reutilizar estructuras de datos.
- Administrar múltiples listas enlazadas mediante un Map.
- Practicar recorridos y búsquedas.
- Analizar la complejidad temporal de las operaciones.
- Comparar listas enlazadas y arreglos.

## Versión

**v0.1** — Implementación inicial del registro clínico veterinario.