class Cliente {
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
        return `Cliente ${this.#nombre} - Teléfono ${this.#telefono}`
    }
}

class Reserva {
    #cliente
    #hora
    #servicios
    #estado

    constructor(cliente, hora) {
        this.#cliente = cliente
        this.#hora = hora
        this.#servicios = []
        this.#estado = "pendiente"
    }

    agregarServicio(nombre, duracion) {
        this.#servicios.push(
            {
                "nombre":  nombre,
                "duracion": duracion
            }
        )
        
    }

    cambiarEstado(nuevoEstado) {
        this.#estado = "reservado"
    }

    mostrarResumen() {
        console.log("Pedidos:")
        console.log(this.#cliente.mostrarInfo())
        console.log("Hora:", this.#hora)
        console.log("Reservados:")
        for (let i = 0; i < this.#servicios.length; i++) {
            console.log(`"Nombre" ${this.#servicios[i].nombre} x "Duracion " ${this.#servicios[i].duracion}`)
        }
        console.log("Estado:" + this.#estado)
        console.log("....................................")
    }
}

let cliente1 = new Cliente("Thomas", 3127564476)
let reserva1 = new Reserva(cliente1, "10:00 am")
reserva1.agregarServicio("Corte de pelo", "40 min")
reserva1.cambiarEstado()
reserva1.mostrarResumen()

let cliente2 = new Cliente("Jose", 1234567891)
let reserva2 = new Reserva(cliente2, "11:00 pm")
reserva2.agregarServicio("Corte de pelo", "20 min")
reserva2.cambiarEstado()
reserva2.mostrarResumen()

let cliente3 = new Cliente("Daniel", 13579111345)
let reserva3 = new Reserva(cliente3, "12:00 am")
reserva3.agregarServicio("Corte de Barba", "50 min")
reserva3.cambiarEstado()
reserva3.mostrarResumen()
