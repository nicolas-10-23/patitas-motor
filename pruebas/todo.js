const assert = require('node:assert/strict');
const Nodo = require('../src/estructuras/Nodo');
const ListaEnlazada = require('../src/estructuras/ListaEnlazada');
const Cola = require('../src/estructuras/Cola');
const Pila = require('../src/estructuras/Pila');
const RegistroClinico = require('../src/dominio/RegistroClinico');
const Recepcion = require('../src/dominio/Recepcion');
const Editor = require('../src/dominio/Editor');
const { catalogo, contarServicios, profundidad, rutaDeServicio, precioPaquete } = require('../src/dominio/catalogo');
const { simularManana } = require('../src/simulacion');

function probar(nombre, prueba) {
    try {
        prueba();
        console.log('OK -', nombre);
    } catch (error) {
        console.error('FALLA -', nombre, error);
        process.exitCode = 1;
    }
}

probar('Nodo enlazado y último nodo', () => {
    const primero = new Nodo('A');
    primero.siguiente = new Nodo('B');
    assert.equal(primero.siguiente.dato, 'B');
    assert.equal(primero.siguiente.siguiente, null);
});

probar('Lista enlazada con atenciones y lista vacía', () => {
    const lista = new ListaEnlazada();
    assert.equal(lista.tamanioRecursivo(), 0);
    assert.equal(lista.costoTotalRecursivo(), 0);
    assert.equal(lista.buscarRecursivo(() => true), null);
    lista.agregarAlFinal({ costo: 60000 });
    lista.agregarAlInicio({ costo: 45000 });
    assert.equal(lista.costoTotalRecursivo(), 105000);
    assert.equal(lista.tamanioRecursivo(), lista.obtenerTamanio());
    assert.equal(lista.buscarRecursivo(dato => dato.costo === 60000), lista.cola.dato);
    assert.throws(() => lista.insertarEnIndice(3, {}), RangeError);
});

probar('Cola en orden de llegada y cola vacía', () => {
    const cola = new Cola();
    cola.encolar('Lola');
    cola.encolar('Toby');
    assert.equal(cola.desencolar(), 'Lola');
    assert.equal(cola.desencolar(), 'Toby');
    assert.equal(cola.desencolar(), null);
    assert.equal(cola.final, null);
});

probar('Pila en orden inverso y pila vacía', () => {
    const pila = new Pila();
    pila.apilar('A');
    pila.apilar('B');
    assert.equal(pila.desapilar(), 'B');
    assert.equal(pila.desapilar(), 'A');
    assert.equal(pila.desapilar(), null);
});

probar('Registro clínico y mascota sin historial', () => {
    const registro = new RegistroClinico();
    registro.registrarAtencion('Lola', { motivo: 'Control' });
    assert.equal(registro.obtenerHistorial('Lola').cabeza.dato.motivo, 'Control');
    assert.equal(registro.obtenerHistorial('Toby'), undefined);
});

probar('Recepción con prioridad y sala vacía', () => {
    const recepcion = new Recepcion();
    recepcion.registrarLlegada({ mascota: 'Toby', tipo: 'General' });
    recepcion.registrarLlegada({ mascota: 'Luna', tipo: 'Urgencia' });
    assert.equal(recepcion.llamarSiguiente().mascota, 'Luna');
    assert.equal(recepcion.llamarSiguiente().mascota, 'Toby');
    assert.equal(recepcion.llamarSiguiente(), null);
});

probar('Editor con deshacer, rehacer y acción nueva', () => {
    const editor = new Editor();
    assert.equal(editor.deshacer(), null);
    editor.agregar('Lola', { motivo: 'Control' });
    const historial = editor.registro.obtenerHistorial('Lola');
    editor.deshacer();
    assert.equal(historial.obtenerTamanio(), 0);
    editor.rehacer();
    assert.equal(historial.obtenerTamanio(), 1);
    editor.deshacer();
    editor.agregar('Lola', { motivo: 'Vacuna' });
    assert.equal(editor.rehacer(), null);
    assert.equal(historial.cabeza.dato.motivo, 'Vacuna');
});

probar('Catálogo original, ruta inexistente y categoría vacía', () => {
    assert.equal(contarServicios(catalogo), 9);
    assert.equal(profundidad(catalogo), 3);
    assert.equal(rutaDeServicio(catalogo, 'Peluquería'), null);
    assert.equal(precioPaquete({ servicios: [], subcategorias: [] }), 0);
    require('./catalogo');
});

probar('Mañana completa y corrección sin registros duplicados', () => {
    const { resultados, editor, recepcion } = simularManana();
    assert.deepEqual(resultados.map(turno => turno.mascota),
        ['Toby', 'Luna', 'Kira', 'Rocky', 'Max', 'Simón', 'Nala']);
    assert.equal(recepcion.hayTurnos(), false);
    for (const turno of resultados) {
        const historial = editor.registro.obtenerHistorial(turno.mascota);
        assert.equal(historial.obtenerTamanio(), 1);
        assert.equal(historial.cabeza.dato.motivo, turno.motivo);
    }
});
