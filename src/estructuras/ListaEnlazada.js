const Nodo = require('./Nodo');

 class ListaEnlazada 
{
    constructor() 
    {
        this.cabeza = null;
        this.cola = null;
        this.tamanio = 0;
    }
    
    agregarAlFinal(dato) 
    {
        const nuevoNodo = new Nodo(dato);

        if (this.cabeza === null) {
            this.cabeza = nuevoNodo;
            this.cola = nuevoNodo;
        } else {
            this.cola.siguiente = nuevoNodo;
            this.cola = nuevoNodo;
        }

        this.tamanio++;

    }
   
    agregarAlInicio(dato) 
    {
        const nuevoNodo = new Nodo(dato);

        if (this.cabeza === null) {
            this.cabeza = nuevoNodo;
            this.cola = nuevoNodo;
        } else {
            nuevoNodo.siguiente = this.cabeza;
            this.cabeza = nuevoNodo;
        }

        this.tamanio++;
    }

    insertarEnIndice(indice, dato) {
    if (indice < 0 || indice > this.tamanio) {
        throw new RangeError('Índice fuera de los límites de la lista');
    }

    if (indice === 0) {
        this.agregarAlInicio(dato);
        return;
    }

    if (indice === this.tamanio) {
        this.agregarAlFinal(dato);
        return;
    }

    const nuevoNodo = new Nodo(dato);
    let actual = this.cabeza;

    for (let i = 0; i < indice - 1; i++) {
        actual = actual.siguiente;
    }

    nuevoNodo.siguiente = actual.siguiente;
    actual.siguiente = nuevoNodo;

    this.tamanio++;
}
     
    recorrer(callback) 
    {
        let actual = this.cabeza;

        while (actual !== null) {
            callback(actual.dato);
            actual = actual.siguiente;
        }

    }


     aArreglo()
    {
        const arreglo = [];
        let actual = this.cabeza;

        while (actual !== null) {
            arreglo.push(actual.dato);
            actual = actual.siguiente;
        }

        return arreglo;
    }

    estaVacia()
    { 
       if (this.tamanio === 0) {
        console.log("La lista está vacía.");
        return this.tamanio === 0;
       } 
       else {
        console.log("La lista no está vacía, tiene ", this.tamanio, " elementos.");
        return false;
       }
    }

    obtenerTamanio()
    {
        return this.tamanio;
    }
     
    tamanioRecursivo() {
        function contar(nodo) {
            if (nodo === null) {
                return 0;
            }

            return 1 + contar(nodo.siguiente);
        }

        return contar(this.cabeza);
    }

    costoTotalRecursivo() {
        function sumar(nodo) {
            if (nodo === null) {
                return 0;
            }

            return nodo.dato.costo + sumar(nodo.siguiente);
        }

        return sumar(this.cabeza);
    }

    buscarRecursivo(condicion) {
        function buscarNodo(nodo) {
            if (nodo === null) {
                return null;
            }

            if (condicion(nodo.dato)) {
                return nodo.dato;
            }

            return buscarNodo(nodo.siguiente);
        }

        return buscarNodo(this.cabeza);
    }

    imprimirAlReves() {
        function imprimir(nodo) {
            if (nodo === null) {
                return;
            }

            imprimir(nodo.siguiente);
            console.log(nodo.dato);
        }

        imprimir(this.cabeza);
    }

    buscar(condicion) {
        let actual = this.cabeza;
        while (actual !== null) {
            if (condicion(actual.dato)) 
            {
                return actual.dato;
            }
            actual = actual.siguiente;
        }
        return null;
    }
     
    insertarDespuesDe(condicion, dato) 
    {   
        const nuevoNodo = new Nodo(dato);
        let actual = this.cabeza;
        while (actual !== null) {
            if (condicion(actual.dato)) {
                nuevoNodo.siguiente = actual.siguiente;
                actual.siguiente = nuevoNodo;
                if (this.cola === actual) {
                    this.cola = nuevoNodo;
                }
                this.tamanio++;
                return nuevoNodo.dato;
            }
            actual = actual.siguiente;
        }
        return null;
    }

     
    eliminar(condicion)
    {   
        let actual = this.cabeza;

        if (actual === null) {
            return "Lista vacia"
        }

        let anterior = null;

        while (actual !== null) {
            if (condicion(actual.dato)) {
                const datoEliminado = actual.dato;
                if (anterior === null) {
                    this.cabeza = actual.siguiente;
                } else {
                    anterior.siguiente = actual.siguiente;
                }

                 if (this.cola === actual) {
                    this.cola = anterior;
                } 

                this.tamanio--;
                return datoEliminado;
            }

            anterior = actual;
            actual = actual.siguiente;
        }
        
        return null
    }
}


module.exports = ListaEnlazada;