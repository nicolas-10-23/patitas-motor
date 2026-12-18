const Cola = require('../src/estructuras/Cola');

const turnos = [
    {
        mascota: "Lola",
        tutor: "Carlos",
        horaLlegada: "08:00",
        motivo: "Vacunación"
    },
    {
        mascota: "Toby",
        tutor: "María",
        horaLlegada: "08:10",
        motivo: "Control"
    },
    {
        mascota: "Mía",
        tutor: "Andrés",
        horaLlegada: "08:15",
        motivo: "Consulta general"
    },
    {
        mascota: "Max",
        tutor: "Laura",
        horaLlegada: "08:20",
        motivo: "Desparasitación"
    },
    {
        mascota: "Luna",
        tutor: "Pedro",
        horaLlegada: "08:30",
        motivo: "Revisión"
    }
];

const cola = new Cola();

console.log("===== PRUEBAS DE COLA =====");

// Encolar turnos
turnos.forEach(turno => cola.encolar(turno));

console.log("Tamaño:", cola.tamanio());
console.log("¿Está vacía?:", cola.estaVacia());
console.log("Primer turno:", cola.verFrente());

// Desencolar turnos
console.log("\n===== ATENCIÓN DE TURNOS =====");

while (!cola.estaVacia()) {
    const atendido = cola.desencolar();

    console.log(
        `Atendiendo a ${atendido.mascota} - ${atendido.motivo}`
    );
}

console.log("\n===== CASOS BORDE =====");

console.log("Tamaño final:", cola.tamanio());
console.log("¿Está vacía?:", cola.estaVacia());
console.log("Ver frente:", cola.verFrente());
console.log("Desencolar vacía:", cola.desencolar());

console.log("Frente:", cola.frente);
console.log("Final:", cola.final);

console.log("\n===== COMPARACIÓN DE RENDIMIENTO =====");

const cantidadTurnos = 100000;

// Prueba con Cola basada en nodos
const colaRendimiento = new Cola();

console.time("Cola - Encolar");
for (let i = 0; i < cantidadTurnos; i++) {
    colaRendimiento.encolar({ id: i });
}
console.timeEnd("Cola - Encolar");

console.time("Cola - Desencolar");
while (!colaRendimiento.estaVacia()) {
    colaRendimiento.desencolar();
}
console.timeEnd("Cola - Desencolar");

// Prueba con arreglo
const arreglo = [];

console.time("Arreglo - Push");
for (let i = 0; i < cantidadTurnos; i++) {
    arreglo.push({ id: i });
}
console.timeEnd("Arreglo - Push");

console.time("Arreglo - Shift");
while (arreglo.length > 0) {
    arreglo.shift();
}
console.timeEnd("Arreglo - Shift");