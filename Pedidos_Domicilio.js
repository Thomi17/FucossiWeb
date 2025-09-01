class Cliente{
    #nombre
    #direccion
    constructor(nombre, direccion){
        this.#nombre = nombre
        this.#direccion = direccion
    }

    getNombre(){
        return this.#nombre
    }

    getDireccion(){
        return this.#direccion
    }

    mostrarInfo(){
        return `Cliente: ${this.#nombre} - Direccion ${this.#direccion}`
    }
}

class Pedido{
    #cliente
    #producto
    #estado
    constructor(cliente){
        this.#cliente = cliente
        this.#producto = []
        this.#estado = "pendiente"

    }

    agregarProducto(nombre, cantidad){
        this.#producto.push(
            {
                "nombreProducto": nombre,
                "cantidad": cantidad
            }
        )
    }

    cambiarEstado(){
        this.#estado = "Entregado"
    }

    mostrarResumen(){
        console.log("Pedido:")
        console.log(this.#cliente.mostrarInfo())
        console.log("Productos:")
        for(let i = 0; i < this.#producto.length; i++){
            console.log(`Nombre: ${this.#producto[i].nombreProducto} x cantidad ${this.#producto[i].cantidad}`)
        }
        console.log("Estado actual: " + this.#estado)
        console.log("...")
    }
}

let cliente1 = new Cliente("Juan", "Barrio Caribe")
let pedido1 = new Pedido(cliente1)
pedido1.agregarProducto("Yogurt", 2)
pedido1.agregarProducto("Papas", 2)
pedido1.cambiarEstado()
pedido1.mostrarResumen()
pedido1.cambiarEstado()