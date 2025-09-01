/* el nombre de la clase debe inciar siempre en mayuscula */
class Proyector{
    /* constructor -> Es el metodo que creará el objeto */
    /* parametros -> lo que hay dentro de los parentesis */
    constructor(color, tamaño, forma, garantia, marca){
        /* Atributos -> Describen el objeto */
        this.color = color 
        this.tamaño = tamaño
        this.forma = forma
        this.garantia = garantia
        this.marca = marca

    }
    verEspecificaciones(){
        console.log(`Color: ${this.color}`)
        console.log(`Tamaño: ${this.tamaño}`)
        console.log(`Forma: ${this.forma}`)
        console.log(`Garantia: ${this.garantia}`)
        console.log(`Marca: ${this.marca}\n`)
    }

    /* otro metodo */
    encender(){
        console.log("Proyector encendido🔌. ")
    }

    apagar(){
        console.log("Proyector Apagado📴.")
    }
}
/* objeto ->instancia de una clase, es decir; hecho a partir de una clase */
let proyector1 = new Proyector("blanco", "grande", "cuadrado", false, "epson")
proyector1.verEspecificaciones()
proyector1.encender()

let proyector2 = new Proyector("negro", "mediano", "cilindrico", true, "samsung")
proyector2.verEspecificaciones()
proyector2.apagar()


