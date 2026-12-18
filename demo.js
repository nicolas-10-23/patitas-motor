const { catalogo, listarCatalogo, buscarServicio, rutaDeServicio, precioPaquete } = require('./src/dominio/catalogo');
const { simularManana, calcularPromedio } = require('./src/simulacion');

console.log('Patitas v1.0');
console.log('\n1. Catálogo de servicios');
listarCatalogo(catalogo);

console.log('\n2. Simulación de la mañana');
const { resultados, correcciones, editor } = simularManana();
for (const turno of resultados) {
    console.log(`${turno.horaAtencion} | ${turno.mascota} | ${turno.tipo} | Espera: ${turno.espera} min`);
}
for (const tipo of ['Urgencia', 'General']) {
    console.log(`Espera promedio (${tipo}): ${calcularPromedio(resultados, tipo).toFixed(2)} min`);
}

console.log('\n3. Corrección con deshacer y rehacer');
console.log(correcciones.join('\n'));

console.log('\n4. Historiales finales');
for (const mascota of editor.registro.obtenerMascotas()) {
    const historial = editor.registro.obtenerHistorial(mascota);
    historial.recorrer(atencion => {
        console.log(`${mascota} | ${atencion.horaInicio} a ${atencion.horaFin} | ${atencion.motivo}`);
    });
}

console.log('\n5. Búsqueda de servicio y precio del paquete');
const servicio = buscarServicio(catalogo, 'Gata');
const cirugias = catalogo.subcategorias.find(categoria => categoria.nombre === 'Cirugías');
console.log(rutaDeServicio(catalogo, servicio.nombre).join(' → '));
console.log('Precio individual: $' + servicio.precio.toLocaleString('es-CO'));
console.log('Paquete de Cirugías con 10 % de descuento: $' + precioPaquete(cirugias).toLocaleString('es-CO'));
