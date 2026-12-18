const ListaEnlazada = require('../src/estructuras/ListaEnlazada');
const { dato1, dato2, dato3 } = require('./nodos');

const citaUrgencia = {
    fecha : "31/31" ,
    motivo: "urgencia",
    veterinario: "Dra.Rios",
    costo : 200000,
};

const citaDespuesCola = {
    fecha : "01/06" ,
    motivo: "control",
    veterinario: "Dr.Gomez",
    costo : 30000,
};

function mostrarLista(lista) {
    if (!lista.estaVacia()) {
        console.log(
            "=== Estado de lista ===\nTamaño:", lista.obtenerTamanio(),
            "\nCabeza:", lista.cabeza.dato,
            "\nCola:", lista.cola.dato
        );
        return "\nFin Estado Lista";
    } else {
        return "Vacia";
    }
}

console.log("\n======= Seis casos =======");

const finalVacio = new ListaEnlazada();
finalVacio.agregarAlFinal(dato1.dato);
console.log("Final en lista vacía:", mostrarLista(finalVacio));

const finalUno = new ListaEnlazada();
finalUno.agregarAlFinal(dato1.dato);
finalUno.agregarAlFinal(dato2.dato);
console.log("Final con un nodo:", mostrarLista(finalUno));

const finalVarios = new ListaEnlazada();
finalVarios.agregarAlFinal(dato1.dato);
finalVarios.agregarAlFinal(dato2.dato);
finalVarios.agregarAlFinal(dato3.dato);
console.log("Final con varios nodos:", mostrarLista(finalVarios));

const inicioVacio = new ListaEnlazada();
inicioVacio.agregarAlInicio(dato1.dato);
console.log("Inicio en lista vacía:", mostrarLista(inicioVacio));

const inicioUno = new ListaEnlazada();
inicioUno.agregarAlFinal(dato1.dato);
inicioUno.agregarAlInicio(dato2.dato);
console.log("Inicio con un nodo:", mostrarLista(inicioUno));

const inicioVarios = new ListaEnlazada();
inicioVarios.agregarAlFinal(dato1.dato);
inicioVarios.agregarAlFinal(dato2.dato);
inicioVarios.agregarAlInicio(dato3.dato);
console.log("Inicio con varios nodos:", mostrarLista(inicioVarios));
console.log("Orden con agregarAlInicio:", inicioVarios.aArreglo());

const lista = new ListaEnlazada();
    // Proceso llenar "lista"
    lista.agregarAlFinal(dato1.dato);
    lista.agregarAlFinal(dato2.dato);
    lista.agregarAlFinal(dato3.dato);

function mostrarDatosEnLaLista(lista)
{
    console.log("\n========Prueba de funciones========");
    console.log("Datos contenidos de la lista:", lista.aArreglo());
    console.log("Está vacía:",lista.estaVacia());
    console.log("El dato con veterinario 'Dr.Gomez' es:", lista.buscar(dato => dato.veterinario === "Dr.Gomez"));
    console.log("La nueva cita después del 15/03 es:", lista.insertarDespuesDe(dato => dato.fecha === "15/03", citaUrgencia));
    console.log("El dato eliminado con veterinario 'Dra.Rios' es:", lista.eliminar(dato => dato.veterinario === "Dra.Rios"));
}

mostrarLista(lista);
mostrarDatosEnLaLista(lista);

//Pruebas Casos Borde

    const listavacia = new ListaEnlazada();

    const listadeuno = new ListaEnlazada();
    listadeuno.agregarAlFinal(dato1.dato);

    const listasinCabeza = new ListaEnlazada();
    // Proceso llenar "listasinCabeza"
    listasinCabeza.agregarAlFinal(dato1.dato);
    listasinCabeza.agregarAlFinal(dato2.dato);
    listasinCabeza.agregarAlFinal(dato3.dato);

    const listasinCola = new ListaEnlazada();
    // Proceso llenar "listasinCola"
    listasinCola.agregarAlFinal(dato1.dato);
    listasinCola.agregarAlFinal(dato2.dato);
    listasinCola.agregarAlFinal(dato3.dato);

    Pruebas();
function Pruebas () {

    console.log("\n=======Prueba Casos Borde =======");
    console.log(" \n ====== Eliminar en lista vacia====== : ", listavacia.eliminar(dato => dato.veterinario === "Dra.Rios"));
    console.log("lista vacia ", mostrarLista(listavacia));
    console.log("\n ====== Unico nodo en eliminar ====== :", listadeuno.eliminar(dato=> dato.veterinario === "Dra.Rios" ));
    console.log("lista de un elemento ", mostrarLista(listadeuno));
    console.log("\n ====== Cabeza eliminada ====== : ", listasinCabeza.eliminar(dato => dato === listasinCabeza.cabeza.dato));
    console.log("lista sin cabeza = ", mostrarLista(listasinCabeza));
    console.log("\n ====== Cola eliminada ====== : ", listasinCola.eliminar(dato => dato === listasinCola.cola.dato));
    console.log("siguiente de la nueva cola:", listasinCola.cola.siguiente);
    console.log("lista sin cola ", mostrarLista(listasinCola));
    console.log("\n ====== Condicion inexistente ====== : ", lista.eliminar(dato => dato.fecha === "99/99"));
    console.log("lista sin encontrar condicion", mostrarLista(lista));
    console.log("\n ====== Insertar despues de la cola ====== :", lista.insertarDespuesDe(dato => dato.fecha === "20/05", citaDespuesCola)); // 20/05 actual cola
    console.log("lista insertar despes de cola", mostrarLista(lista));
}
