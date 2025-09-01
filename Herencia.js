// Clase padre
class Animal{
    constructor(nombre, edad){
        this.nombre = nombre
        this.edad = edad 
    }

    hacerSonido(){
        console.log(`${this.nombre} hace un sonido`);
    }
}

let animal1 = new Animal("Max", 2)
animal1.hacerSonido()

// Gato es una clase hija
class Gato extends Animal{
    constructor(nombre, edad, color) {
        super(nombre, edad)
        this.color = color
    }
    hacerSonido(){
        super.hacerSonido()
        console.log("Maullado.... 🐈")
    }
}

let gato1 = new Gato("Jhoset", 1, "blanco")
gato1.hacerSonido()

class Perro extends Animal{
    ladrar(){
        console.log("Ladrando.... 🐕‍🦺")
    }
}

let perro1 = new Perro("ronal", 1);
perro1.hacerSonido()
perro1.ladrar()