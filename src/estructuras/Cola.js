const Nodo = require('./Nodo');

class Cola {
    constructor() {
        this.frente = null;
        this.final = null;
        this.cantidad = 0;
    }

    encolar(dato) {
        const nuevoNodo = new Nodo(dato);

        if (this.estaVacia()) {
            this.frente = nuevoNodo;
            this.final = nuevoNodo;
        } else {
            this.final.siguiente = nuevoNodo;
            this.final = nuevoNodo;
        }

        this.cantidad++;
    }

    desencolar() {
        if (this.estaVacia()) {
            return null;
        }

        const datoEliminado = this.frente.dato;
        this.frente = this.frente.siguiente;

        if (this.frente === null) {
            this.final = null;
        }

        this.cantidad--;

        return datoEliminado;
    }

    verFrente() {
        if (this.estaVacia()) {
            return null;
        }

        return this.frente.dato;
    }

    estaVacia() {
        return this.cantidad === 0;
    }

    tamanio() {
        return this.cantidad;
    }
}

module.exports = Cola;