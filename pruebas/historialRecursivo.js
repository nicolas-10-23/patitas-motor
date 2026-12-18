const assert = require('node:assert/strict');
const ListaEnlazada = require('../src/estructuras/ListaEnlazada');
const registro = require('../src/reporte');

function comprobarHistorial(mascota, historial) {
    let cantidad = 0;
    let total = 0;
    historial.recorrer(atencion => {
        cantidad++;
        total += atencion.costo;
    });

    assert.equal(historial.tamanioRecursivo(), cantidad);
    assert.equal(historial.costoTotalRecursivo(), total);

    const esVacuna = atencion => atencion.motivo === 'Vacunación anual';
    assert.equal(historial.buscarRecursivo(esVacuna), historial.buscar(esVacuna));

    // Capturo la salida para compararla con la referencia iterativa.
    const impresas = [];
    const mostrar = console.log;
    try {
        console.log = atencion => impresas.push(atencion);
        historial.imprimirAlReves();
    } finally {
        console.log = mostrar;
    }
    assert.deepEqual(impresas, historial.aArreglo().reverse());
    console.log('OK', mascota, cantidad, total, impresas.map(atencion => atencion.fecha));
}

comprobarHistorial('Vacío', new ListaEnlazada());
for (const mascota of registro.obtenerMascotas()) {
    comprobarHistorial(mascota, registro.obtenerHistorial(mascota));
}

const larga = new ListaEnlazada();
for (let i = 1; i <= 100000; i++) {
    larga.agregarAlFinal({ id: i, costo: 1000 });
}

try {
    assert.equal(larga.tamanioRecursivo(), 100000);
    console.log('El entorno permitió contar los 100.000 nodos recursivamente.');
} catch (error) {
    if (!(error instanceof RangeError) || !error.message.includes('call stack')) {
        throw error;
    }
    console.log('100.000 nodos:', error.toString());
}

let visitas = 0;
larga.recorrer(() => visitas++);
assert.equal(visitas, 100000);
console.log('OK recorrido iterativo:', visitas);
