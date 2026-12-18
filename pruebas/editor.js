const Editor = require('../src/dominio/Editor');

const editor = new Editor();

const mascota = 'Toby';

const atencionA = {
    id: 'A',
    motivo: 'Vacunación'
};

const atencionB = {
    id: 'B',
    motivo: 'Control general'
};

const atencionC = {
    id: 'C',
    motivo: 'Revisión'
};

// Mostrar el contenido de una pila desde el tope
function mostrarPila(pila) {
    const elementos = [];
    let actual = pila.tope;

    while (actual !== null) {
        elementos.push(`${actual.dato.tipo} ${actual.dato.atencion.id}`);
        actual = actual.siguiente;
    }

    return elementos.length > 0 ? elementos.join(' -> ') : 'Vacía';
}

// Mostrar el historial y las dos pilas
function mostrarEstado(paso) {
    const historial = editor.registro.obtenerHistorial(mascota);

    console.log(`\n===== ${paso} =====`);

    console.log(
        'Historial:',
        historial ? historial.aArreglo().map(a => a.id) : []
    );

    console.log(
        'Deshacer:',
        mostrarPila(editor.pilaDeshacer)
    );

    console.log(
        'Rehacer:',
        mostrarPila(editor.pilaRehacer)
    );
}

// 1. Agregar A
editor.agregar(mascota, atencionA);
mostrarEstado('1. Agregar A');

// 2. Agregar B
editor.agregar(mascota, atencionB);
mostrarEstado('2. Agregar B');

// 3. Eliminar A
editor.eliminar(mascota, atencion => atencion.id === 'A');
mostrarEstado('3. Eliminar A');

// 4. Deshacer
editor.deshacer();
mostrarEstado('4. Deshacer');

// 5. Deshacer
editor.deshacer();
mostrarEstado('5. Deshacer');

// 6. Rehacer
editor.rehacer();
mostrarEstado('6. Rehacer');

// 7. Agregar C
editor.agregar(mascota, atencionC);
mostrarEstado('7. Agregar C');

// 8. Rehacer
const resultado = editor.rehacer();

console.log('\nResultado del último rehacer:', resultado);
mostrarEstado('8. Rehacer después de agregar C');

// Comprobar operaciones con pilas vacías
console.log('\n===== CASOS ESPECIALES =====');

const editorVacio = new Editor();

console.log('Deshacer vacío:', editorVacio.deshacer());
console.log('Rehacer vacío:', editorVacio.rehacer());




console.log('\n===== PRUEBA EXTRA: ELIMINAR Y DESHACER =====');

const editorExtra = new Editor();

const atencionAExtra = { motivo: 'Vacunación' };
const atencionBExtra = { motivo: 'Revisión' };
const atencionCExtra = { motivo: 'Desparasitación' };

// Crear tres atenciones
editorExtra.agregar('Lola', atencionAExtra);
editorExtra.agregar('Lola', atencionBExtra);
editorExtra.agregar('Lola', atencionCExtra);

const mostrarHistorial = () => {
    const historial = editorExtra.registro.obtenerHistorial('Lola');
    console.log(historial.aArreglo());
};

// Mostrar historial inicial
console.log('Historial inicial:');
mostrarHistorial();

// Eliminar la atención del medio
editorExtra.eliminar('Lola', atencion => atencion === atencionBExtra);

console.log('Después de eliminar B:');
mostrarHistorial();

// Deshacer la eliminación
editorExtra.deshacer();

console.log('Después de deshacer:');
mostrarHistorial();