const RegistroClinico = require('./RegistroClinico');
const Pila = require('../estructuras/Pila');

class Editor {
    constructor() {
        this.registro = new RegistroClinico();
        this.pilaDeshacer = new Pila();
        this.pilaRehacer = new Pila();
    }

    limpiarRehacer() {
        while (!this.pilaRehacer.estaVacia()) {
            this.pilaRehacer.desapilar();
        }
    }

    agregar(mascota, atencion) {
        this.registro.registrarAtencion(mascota, atencion);

        this.pilaDeshacer.apilar({
            tipo: 'agregar',
            mascota,
            atencion
        });

        this.limpiarRehacer();

        return atencion;
    }

    eliminar(mascota, condicion) {
        const historial = this.registro.obtenerHistorial(mascota);

        if (!historial) {
            return null;
        }

        let actual = historial.cabeza;
        let indice = 0;
        let posicion = -1;

        while (actual !== null) {
            if (condicion(actual.dato)) {
                posicion = indice;
                break;
            }

            actual = actual.siguiente;
            indice++;
        }

        if (posicion === -1) {
            return null;
        }

        const eliminada = historial.eliminar(condicion);

        this.pilaDeshacer.apilar({
            tipo: 'eliminar',
            mascota,
            atencion: eliminada,
            indice: posicion
        });

        this.limpiarRehacer();

        return eliminada;
    }

    deshacer() {
        if (this.pilaDeshacer.estaVacia()) {
            return null;
        }

        const accion = this.pilaDeshacer.desapilar();

        if (accion.tipo === 'agregar') {
            const historial = this.registro.obtenerHistorial(
                accion.mascota
            );

            if (historial) {
                historial.eliminar(
                    dato => dato === accion.atencion
                );
            }
        }

        if (accion.tipo === 'eliminar') {
            const historial = this.registro.obtenerHistorial(
                accion.mascota
            );

            historial.insertarEnIndice(
                accion.indice,
                accion.atencion
            );
        }

        this.pilaRehacer.apilar(accion);

        return accion;
    }

    rehacer() {
        if (this.pilaRehacer.estaVacia()) {
            return null;
        }

        const accion = this.pilaRehacer.desapilar();

        if (accion.tipo === 'agregar') {
            this.registro.registrarAtencion(
                accion.mascota,
                accion.atencion
            );
        }

        if (accion.tipo === 'eliminar') {
            const historial = this.registro.obtenerHistorial(
                accion.mascota
            );

            historial.eliminar(
                dato => dato === accion.atencion
            );
        }

        this.pilaDeshacer.apilar(accion);

        return accion;
    }
}

module.exports = Editor;