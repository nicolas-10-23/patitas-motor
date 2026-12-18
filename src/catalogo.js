const catalogo = {
    nombre: 'Patitas',
    servicios: [],
    subcategorias: [
        {
            nombre: 'Consultas',
            servicios: [
                { nombre: 'Consulta general', precio: 60000 },
                { nombre: 'Consulta a domicilio', precio: 90000 }
            ],
            subcategorias: [
                {
                    nombre: 'Especializada',
                    servicios: [
                        { nombre: 'Dermatología', precio: 110000 },
                        { nombre: 'Cardiología', precio: 130000 }
                    ],
                    subcategorias: []
                }
            ]
        },
        {
            nombre: 'Cirugías',
            servicios: [],
            subcategorias: [
                {
                    nombre: 'Esterilización',
                    servicios: [
                        { nombre: 'Gata', precio: 280000 },
                        { nombre: 'Perra', precio: 350000 }
                    ],
                    subcategorias: []
                },
                {
                    nombre: 'Limpieza dental',
                    servicios: [
                        { nombre: 'Con anestesia', precio: 150000 }
                    ],
                    subcategorias: []
                }
            ]
        },
        {
            nombre: 'Vacunas',
            servicios: [
                { nombre: 'Rabia', precio: 45000 },
                { nombre: 'Triple felina', precio: 85000 }
            ],
            subcategorias: []
        }
    ]
};

function contarServicios(categoria) {
    let total = categoria.servicios.length;

    for (const subcategoria of categoria.subcategorias) {
        total += contarServicios(subcategoria);
    }

    return total;
}

function listarCatalogo(categoria, nivel = 0) {
    const sangria = '  '.repeat(nivel);
    console.log(sangria + categoria.nombre);

    for (const servicio of categoria.servicios) {
        console.log(sangria + '  - ' + servicio.nombre + ': $' + servicio.precio);
    }

    for (const subcategoria of categoria.subcategorias) {
        listarCatalogo(subcategoria, nivel + 1);
    }
}

function profundidad(categoria) {
    let mayorProfundidad = 0;

    for (const subcategoria of categoria.subcategorias) {
        mayorProfundidad = Math.max(mayorProfundidad, profundidad(subcategoria));
    }

    return 1 + mayorProfundidad;
}

if (require.main === module) {
    console.log('Catálogo original');
    listarCatalogo(catalogo);
    console.log('Total de servicios:', contarServicios(catalogo));
    console.log('Profundidad:', profundidad(catalogo));

    const consultas = catalogo.subcategorias.find(categoria => categoria.nombre === 'Consultas');
    const especializada = consultas.subcategorias.find(categoria => categoria.nombre === 'Especializada');

    especializada.subcategorias.push({
        nombre: 'Oftalmología',
        servicios: [
            { nombre: 'Consulta oftalmológica', precio: 120000 }
        ],
        subcategorias: []
    });

    console.log('\nCatálogo actualizado');
    listarCatalogo(catalogo);
    console.log('Total de servicios:', contarServicios(catalogo));
    console.log('Profundidad:', profundidad(catalogo));
}

function buscarServicio(categoria, nombre) {
    for (const servicio of categoria.servicios) {
        if (servicio.nombre === nombre) {
            return servicio;
        }
    }

    for (const subcategoria of categoria.subcategorias) {
        const encontrado = buscarServicio(subcategoria, nombre);
        if (encontrado !== null) {
            return encontrado;
        }
    }

    return null;
}

function rutaDeServicio(categoria, nombre) {
    const ruta = [];

    function buscar(actual) {
        ruta.push(actual.nombre);

        if (actual.servicios.some(servicio => servicio.nombre === nombre)) {
            ruta.push(nombre);
            return true;
        }

        for (const subcategoria of actual.subcategorias) {
            if (buscar(subcategoria)) {
                return true;
            }
        }

        ruta.pop();
        return false;
    }

    return buscar(categoria) ? ruta : null;
}

function sumarPrecios(categoria) {
    let total = 0;

    for (const servicio of categoria.servicios) {
        total += servicio.precio;
    }

    for (const subcategoria of categoria.subcategorias) {
        total += sumarPrecios(subcategoria);
    }

    return total;
}

function precioPaquete(categoria) {
    const total = sumarPrecios(categoria);
    return total - total / 10;
}

function serviciosEnRango(categoria, min, max) {
    const encontrados = [];

    function recorrer(actual) {
        for (const servicio of actual.servicios) {
            if (servicio.precio >= min && servicio.precio <= max) {
                encontrados.push(servicio);
            }
        }

        for (const subcategoria of actual.subcategorias) {
            recorrer(subcategoria);
        }
    }

    recorrer(categoria);
    return encontrados;
}

module.exports = {
    catalogo, contarServicios, listarCatalogo, profundidad,
    buscarServicio, rutaDeServicio, precioPaquete, serviciosEnRango
};
