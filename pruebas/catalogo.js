const assert = require('node:assert/strict');
const {
    catalogo, buscarServicio, rutaDeServicio, precioPaquete, serviciosEnRango
} = require('../src/dominio/catalogo');

const [consultas, cirugias] = catalogo.subcategorias;
const vacia = { nombre: 'Vacía', servicios: [], subcategorias: [] };

assert.equal(buscarServicio(catalogo, 'Consulta general'), consultas.servicios[0]);
assert.deepEqual(rutaDeServicio(catalogo, 'Consulta general'),
    ['Patitas', 'Consultas', 'Consulta general']);
assert.deepEqual(buscarServicio(catalogo, 'Gata'), { nombre: 'Gata', precio: 280000 });
assert.deepEqual(rutaDeServicio(catalogo, 'Gata'),
    ['Patitas', 'Cirugías', 'Esterilización', 'Gata']);
assert.equal(buscarServicio(catalogo, 'Peluquería'), null);
assert.equal(rutaDeServicio(catalogo, 'Peluquería'), null);
assert.equal(buscarServicio(vacia, 'Gata'), null);
assert.equal(rutaDeServicio(vacia, 'Gata'), null);

// Si la búsqueda continúa después de encontrar el servicio, la prueba falla.
const otraRama = {
    get servicios() {
        throw new Error('Se recorrió una rama innecesaria');
    }
};
const ejemplo = { ...catalogo, subcategorias: [consultas, otraRama] };
assert.equal(buscarServicio(ejemplo, 'Consulta general'), consultas.servicios[0]);

assert.equal(precioPaquete(consultas), 351000);
assert.equal(precioPaquete(cirugias), 702000);
assert.equal(precioPaquete(cirugias.subcategorias[0]), 567000);
assert.equal(precioPaquete(vacia), 0);

const servicios = serviciosEnRango(catalogo, 80000, 150000);
assert.deepEqual(servicios.map(servicio => servicio.nombre), [
    'Consulta a domicilio', 'Dermatología', 'Cardiología', 'Con anestesia', 'Triple felina'
]);
assert.deepEqual(serviciosEnRango(catalogo, 60000, 60000), [consultas.servicios[0]]);
assert.deepEqual(serviciosEnRango(catalogo, 280000, 280000), [buscarServicio(catalogo, 'Gata')]);
assert.deepEqual(serviciosEnRango(catalogo, 0, 1000), []);
assert.deepEqual(serviciosEnRango(vacia, 80000, 150000), []);

console.log('OK: búsqueda, rutas, paquetes y servicios en rango');
