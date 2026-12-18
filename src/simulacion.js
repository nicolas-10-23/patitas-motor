const Recepcion = require('./Recepcion');

const recepcion = new Recepcion();

const TiempoCita = 20;

const turnos = [
    {
        horaLlegada: '8:00',
        mascota: 'Toby',
        tipo: 'General',
        motivo: 'Control de vacunas'
    },
    {
        horaLlegada: '8:05',
        mascota: 'Max',
        tipo: 'General',
        motivo: 'Revisión de piel'
    },
    {
        horaLlegada: '8:10',
        mascota: 'Luna',
        tipo: 'Urgencia',
        motivo: 'Intoxicación'
    },
    {
        horaLlegada: '8:20',
        mascota: 'Simón',
        tipo: 'General',
        motivo: 'Corte de uñas'
    },
    {
        horaLlegada: '8:25',
        mascota: 'Kira',
        tipo: 'Urgencia',
        motivo: 'Herida en pata'
    },
    {
        horaLlegada: '8:40',
        mascota: 'Nala',
        tipo: 'General',
        motivo: 'Desparasitación'
    },
    {
        horaLlegada: '9:00',
        mascota: 'Rocky',
        tipo: 'Urgencia',
        motivo: 'Dificultad para respirar'
    }
];

// Convertir una hora a minutos
function horaAMinutos(hora) {
    const [horas, minutos] = hora.split(':').map(Number);

    return horas * 60 + minutos;
}

// Convertir minutos a formato de hora
function minutosAHora(minutos) {
    const horas = Math.floor(minutos / 60);
    const restantes = minutos % 60;

    return `${String(horas).padStart(2, '0')}:${String(restantes).padStart(2, '0')}`;
}

// Preparar las llegadas
const llegadas = turnos.map(turno => ({
    ...turno,
    minutosLlegada: horaAMinutos(turno.horaLlegada)
}));

llegadas.sort((a, b) => a.minutosLlegada - b.minutosLlegada);

// Variables de simulación
let indiceLlegada = 0;
let tiempoActual = 0;

let finAtencion = null;
let turnoEnAtencion = null;

const resultados = [];

// Simulación por eventos
while (
    indiceLlegada < llegadas.length ||
    recepcion.hayTurnos() ||
    turnoEnAtencion !== null
) {

    const proximaLlegada = indiceLlegada < llegadas.length
        ? llegadas[indiceLlegada].minutosLlegada
        : Infinity;

    const finServicio = finAtencion !== null
        ? finAtencion
        : Infinity;

    tiempoActual = Math.min(proximaLlegada, finServicio);

    // Registrar las llegadas que ocurren en este momento
    if (proximaLlegada === tiempoActual) {
        while (
            indiceLlegada < llegadas.length &&
            llegadas[indiceLlegada].minutosLlegada === tiempoActual
        ) {
            recepcion.registrarLlegada(llegadas[indiceLlegada]);
            indiceLlegada++;
        }
    }

    // Comprobar si terminó la atención actual
    if (finAtencion !== null && finAtencion === tiempoActual) {
        turnoEnAtencion = null;
        finAtencion = null;
    }

    // Si el consultorio está libre, llamar al siguiente
    if (turnoEnAtencion === null) {
        const siguiente = recepcion.llamarSiguiente();

        if (siguiente !== null) {
            const espera = tiempoActual - siguiente.minutosLlegada;

            resultados.push({
                mascota: siguiente.mascota,
                tipo: siguiente.tipo,
                horaLlegada: siguiente.horaLlegada,
                horaAtencion: minutosAHora(tiempoActual),
                espera: espera
            });

            turnoEnAtencion = siguiente;
            finAtencion = tiempoActual + TiempoCita;
        }
    }
}

// Mostrar resultados
console.log('===== REPORTE DE ATENCIÓN =====');

resultados.forEach((resultado, indice) => {
    console.log(`\nAtención ${indice + 1}`);
    console.log(`Mascota: ${resultado.mascota}`);
    console.log(`Tipo: ${resultado.tipo}`);
    console.log(`Llegada: ${resultado.horaLlegada}`);
    console.log(`Atención: ${resultado.horaAtencion}`);
    console.log(`Espera: ${resultado.espera} minutos`);
});

// Calcular promedios
function calcularPromedio(tipo) {
    const grupo = resultados.filter(
        resultado => resultado.tipo === tipo
    );

    if (grupo.length === 0) {
        return 0;
    }

    const total = grupo.reduce(
        (acumulado, resultado) => acumulado + resultado.espera,
        0
    );

    return total / grupo.length;
}

console.log('\n===== PROMEDIOS DE ESPERA =====');

console.log(
    `Urgencias: ${calcularPromedio('Urgencia').toFixed(2)} minutos`
);

console.log(
    `Generales: ${calcularPromedio('General').toFixed(2)} minutos`
);