class Receta {
    #nombre
    #autor
    #tiempoPreparacion

    constructor(nombre, autor, tiempoPreparacion) {
        this.#nombre = nombre
        this.#autor = autor
        this.#tiempoPreparacion = tiempoPreparacion
    }

    get nombre() {
        return this.#nombre
    }

    set nombre(nuevoNombre) {
        this.#nombre = nuevoNombre
    }

    get tiempoPreparacion() {
        return this.#tiempoPreparacion
    }

    set tiempoPreparacion(nuevoTiempo) {
        this.#tiempoPreparacion = nuevoTiempo
    }

    mostrarResumen() {
        console.log(`Nombre: ${this.nombre} - Tiempo de preparación: ${this.tiempoPreparacion} min`)
    }
}

class RecetaPostre extends Receta {
    #ingredientes
    constructor(nombre, autor, tiempoPreparacion) {
        super(nombre, autor, tiempoPreparacion)
        this.#ingredientes = []
    }

    agregarIngrediente(ingrediente) {
        if (this.#ingredientes.includes(ingrediente)) {
            console.log("El ingrediente ya esta en la lista")
        } else {
            this.#ingredientes.push(ingrediente)
        }
    }

    verIngredientes() {
        return this.#ingredientes
    }
}

class RecetaSalada extends Receta {
    #pasosPreparacion
    constructor(nombre, autor, tiempoPreparacion){
        super(nombre, autor, tiempoPreparacion)
        this.#pasosPreparacion = []
    }

    agregarPasos(paso) {
        if (this.#pasosPreparacion.includes(paso)){
            console.log("El paso ya esta agregado")
        } else {
            this.#pasosPreparacion.push(paso)
        }
    }

    verPasos() {
        return this.#pasosPreparacion
    }
}

let recetaBase = new Receta("Pizza ", "Jose", 40)
recetaBase.mostrarResumen()
console.log(".....................................")

let postre = new RecetaPostre("Cheesecake", "Thomas", 50)
postre.agregarIngrediente("Queso crema")
postre.agregarIngrediente("Galletas")
postre.agregarIngrediente("Azúcar")
postre.mostrarResumen()
console.log(postre.verIngredientes())
console.log(".....................................")

let salada = new RecetaSalada("Tacos", "Daniel", 35)
salada.agregarPasos("Preparar la carne")
salada.agregarPasos("Calentar las tortillas")
salada.agregarPasos("Agregar la carne a las tortillas")
salada.mostrarResumen()
console.log(salada.verPasos())
