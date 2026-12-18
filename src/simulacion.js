const Recepcion = require('./dominio/Recepcion');
const Editor = require('./dominio/Editor');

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

// Convierte una hora en minutos.
function horaAMinutos(hora) {
    const [horas, minutos] = hora.split(':').map(Number);

    return horas * 60 + minutos;
}

// Convierte minutos a formato de hora.
function minutosAHora(minutos) {
    const horas = Math.floor(minutos / 60);
    const restantes = minutos % 60;

    return `${String(horas).padStart(2, '0')}:${String(restantes).padStart(2, '0')}`;
}

function simularManana() {
    const recepcion = new Recepcion();
    const editor = new Editor();

    // Ordenar las llegadas cronológicamente.
    const llegadas = turnos.map(turno => ({
        ...turno,
        minutosLlegada: horaAMinutos(turno.horaLlegada)
    }));

    llegadas.sort((a, b) => a.minutosLlegada - b.minutosLlegada);

    let indiceLlegada = 0;
    let tiempoActual = 0;
    let finAtencion = null;
    let turnoEnAtencion = null;
    let resultadoEnAtencion = null;
    const correcciones = [];

    const resultados = [];

    // Simulación de la mañana.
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

        // Registrar las mascotas que llegan en este momento.
        if (proximaLlegada === tiempoActual) {
            while (
                indiceLlegada < llegadas.length &&
                llegadas[indiceLlegada].minutosLlegada === tiempoActual
            ) {
                recepcion.registrarLlegada(llegadas[indiceLlegada]);
                indiceLlegada++;
            }
        }

        // Registrar la atención cuando termina.
        if (finAtencion !== null && finAtencion === tiempoActual) {
            const atencionTerminada = {
                horaLlegada: resultadoEnAtencion.horaLlegada,
                horaInicio: resultadoEnAtencion.horaAtencion,
                horaFin: minutosAHora(tiempoActual),
                motivo: resultadoEnAtencion.motivo,
                tipo: resultadoEnAtencion.tipo,
                tiempoEspera: resultadoEnAtencion.espera
            };

            // Simular un error y corregirlo con deshacer.
            if (
                correcciones.length === 0 &&
                resultadoEnAtencion.mascota === 'Luna'
            ) {
                editor.agregar('Toby', atencionTerminada);
                correcciones.push('Registré por error la atención de Luna en Toby.');

                const retirada = editor.deshacer();
                correcciones.push('Deshacer: retiré ' + retirada.atencion.motivo + ' de Toby.');

                editor.agregar('Luna', atencionTerminada);
                correcciones.push('Guardé la atención en el historial de Luna.');

                editor.deshacer();
                correcciones.push('Deshacer: retiré la atención de Luna para comprobar la corrección.');

                const restaurada = editor.rehacer();
                correcciones.push('Rehacer: restauré ' + restaurada.atencion.motivo + ' en Luna.');
            } else {
                editor.agregar(
                    resultadoEnAtencion.mascota,
                    atencionTerminada
                );
            }

            turnoEnAtencion = null;
            resultadoEnAtencion = null;
            finAtencion = null;
        }

        // Llamar al siguiente turno cuando no hay una consulta activa.
        if (turnoEnAtencion === null && recepcion.hayTurnos()) {
            const siguiente = recepcion.llamarSiguiente();

            if (siguiente !== null) {
                const espera = tiempoActual - siguiente.minutosLlegada;

                const resultado = {
                    mascota: siguiente.mascota,
                    tipo: siguiente.tipo,
                    motivo: siguiente.motivo,
                    horaLlegada: siguiente.horaLlegada,
                    horaAtencion: minutosAHora(tiempoActual),
                    espera
                };

                resultados.push(resultado);

                turnoEnAtencion = siguiente;
                resultadoEnAtencion = resultado;

                finAtencion = tiempoActual + TiempoCita;
            }
        }
    }

    return { resultados, correcciones, editor, recepcion };
}

// Calcular promedio de espera por tipo de atención.
function calcularPromedio(resultados, tipo) {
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

if (require.main === module) {
    const { resultados, correcciones, editor, recepcion } = simularManana();
    console.log('===== CORRECCIÓN DE ERROR =====');
    console.log(correcciones.join('\n'));

    // Mostrar el reporte.
    console.log('\n===== REPORTE DE ATENCIÓN =====');

    resultados.forEach((resultado, indice) => {
        const horaFin = minutosAHora(
            horaAMinutos(resultado.horaAtencion) + TiempoCita
        );

        console.log(`\nAtención ${indice + 1}`);
        console.log(`Mascota: ${resultado.mascota}`);
        console.log(`Tipo: ${resultado.tipo}`);
        console.log(`Motivo: ${resultado.motivo}`);
        console.log(`Llegada: ${resultado.horaLlegada}`);
        console.log(`Inicio: ${resultado.horaAtencion}`);
        console.log(`Finalización: ${horaFin}`);
        console.log(`Espera: ${resultado.espera} minutos`);
    });

    console.log('\n===== PROMEDIOS DE ESPERA =====');

    console.log(
        `Urgencias: ${calcularPromedio(resultados, 'Urgencia').toFixed(2)} minutos`
    );

    console.log(
        `Generales: ${calcularPromedio(resultados, 'General').toFixed(2)} minutos`
    );

    // Mostrar los historiales clínicos.
    console.log('\n===== HISTORIALES CLÍNICOS ACTUALIZADOS =====');

    for (const mascota of editor.registro.obtenerMascotas()) {
        const historial = editor.registro.obtenerHistorial(mascota);

        console.log(`\nMascota: ${mascota}`);

        historial.recorrer(atencion => {
            console.log(`  Motivo: ${atencion.motivo}`);
            console.log(`  Tipo: ${atencion.tipo}`);
            console.log(`  Llegada: ${atencion.horaLlegada}`);
            console.log(`  Inicio: ${atencion.horaInicio}`);
            console.log(`  Fin: ${atencion.horaFin}`);
            console.log(`  Espera: ${atencion.tiempoEspera} minutos`);
        });
    }

    console.log(`\nTotal de atenciones terminadas: ${resultados.length}`);

    // Comprobar el comportamiento cuando la sala está vacía.
    console.log('\n===== PRUEBA DE SALA VACÍA =====');

    const siguiente = recepcion.llamarSiguiente();

    if (siguiente === null) {
        console.log('Prueba superada: no hay turnos pendientes.');
    }
}

module.exports = { simularManana, calcularPromedio };
