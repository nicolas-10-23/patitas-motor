const Cola = require('../estructuras/Cola');

class Recepcion {
    constructor() {
        this.urgencias = new Cola();
        this.generales = new Cola();
    }

    registrarLlegada(turno) {
        if (turno.tipo.toLowerCase() === 'urgencia') {
            this.urgencias.encolar(turno);
        } else if (turno.tipo.toLowerCase() === 'general') {
            this.generales.encolar(turno);
        } else {
            throw new Error('Tipo de atención no válido');
        }
    }

    llamarSiguiente() {
        if (!this.urgencias.estaVacia()) {
            return this.urgencias.desencolar();
        }

        if (!this.generales.estaVacia()) {
            return this.generales.desencolar();
        }

        console.log('No hay mascotas pendientes en la sala de espera.');
        return null;
    }

    hayTurnos() {
        return !this.urgencias.estaVacia() || !this.generales.estaVacia();
    }
}

module.exports = Recepcion;