class Dueno {
    #nombre
    #telefono

    constructor(nombre, telefono) {
        this.#nombre = nombre
        this.#telefono = telefono
    }

    getNombre() {
        return this.#nombre
    }

    getTelefono() {
        return this.#telefono
    }

    mostrarInfo() {
        return `Dueño: ${this.#nombre} - Teléfono: ${this.#telefono}`
    }
}

class Mascota {
    #nombre
    #tipo
    #dueno

    constructor(nombre, tipo, dueno) {
        this.#nombre = nombre
        this.#tipo = tipo
        this.#dueno = dueno
    }

    getNombre() {
        return this.#nombre
    }

    getTipo() {
        return this.#tipo
    }

    getDueno() {
        return this.#dueno
    }

    mostrarInfo() {
        return `Mascota: ${this.#nombre} - Tipo: ${this.#tipo} - ${this.#dueno.mostrarInfo()}`
    }
}

class Veterinario {
    #nombre
    #especialidad

    constructor(nombre, especialidad) {
        this.#nombre = nombre
        this.#especialidad = especialidad
    }

    getNombre() {
        return this.#nombre
    }

    getEspecialidad() {
        return this.#especialidad
    }

    mostrarInfo() {
        return `Veterinario: ${this.#nombre} - Especialidad: ${this.#especialidad}`
    }
}

class Consulta {
    #mascota
    #veterinario
    #hora
    #estado

    constructor(mascota, veterinario, hora) {
        this.#mascota = mascota
        this.#veterinario = veterinario
        this.#hora = hora
        this.#estado = "pendiente"
    }

    cambiarEstado(nuevoEstado) {
        this.#estado = nuevoEstado
    }

    mostrarResumen() {
        console.log("Consulta:")
        console.log(this.#mascota.mostrarInfo())
        console.log(this.#veterinario.mostrarInfo())
        console.log("Hora:", this.#hora)
        console.log("Estado:", this.#estado)
        console.log("....................................")
    }
}

let dueno1 = new Dueno("Thomas", 3127564476)
let mascota1 = new Mascota("Firulais", "Perro", dueno1)
let vet1 = new Veterinario("Dra. Ana", "Cirugía")
let consulta1 = new Consulta(mascota1, vet1, "10:00 am")
consulta1.cambiarEstado("Atendida")
consulta1.mostrarResumen()

let dueno2 = new Dueno("José", 1234567891)
let mascota2 = new Mascota("Michi", "Gato", dueno2)
let vet2 = new Veterinario("Dr. Juan", "Dermatología")
let consulta2 = new Consulta(mascota2, vet2, "11:00 am")
consulta2.cambiarEstado("En proceso")
consulta2.mostrarResumen()

let dueno3 = new Dueno("Daniel", 987654321)
let mascota3 = new Mascota("Rex", "Perro", dueno3)
let vet3 = new Veterinario("Dra. Sofía", "Vacunación")
let consulta3 = new Consulta(mascota3, vet3, "12:00 pm")
consulta3.cambiarEstado("Pendiente")
consulta3.mostrarResumen()
