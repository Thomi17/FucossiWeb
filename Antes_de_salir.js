class Producto{
    constructor(nombre, precio){
        this.nombre = nombre
        this.precio = precio
    }

    mostrarInfo(){
        console.log (`Nombre: ${this.nombre}- Precio: ${this.precio}`)
    }
}

class ProductoAlimenticio extends Producto{
    constructor(nombre, precio, fechaVencimiento){
        super(nombre, precio)
        this.fechaVencimiento = fechaVencimiento
    }

    verificarVencimiento(){
        if(this.fechaVencimiento >= 15){
            console.log("Vencido")
        }else{
            console.log("No esta vencido")
        }
    }
}

let ProductoAlimenticio1 = new ProductoAlimenticio("Yogurt Natural", 4500, 23)
ProductoAlimenticio1.mostrarInfo()
ProductoAlimenticio1.verificarVencimiento()

class ProductoElectronico extends Producto{
    constructor(nombre, precio, garantiaMeses){
        super(nombre, precio)
        this.garantiaMeses = garantiaMeses
    }

    mostrarGarantia(){
        console.log(`La garantia es: ${this.garantiaMeses} Meses`)
    }
}

let Productoelectronico1 = new ProductoElectronico("celular Xphone", 1200000, 12)
Productoelectronico1.mostrarInfo()
Productoelectronico1.mostrarGarantia()


