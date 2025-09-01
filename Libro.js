class Libro{
    constructor( titulo, tamaño, genero, autor, numero_de_hojas){
        this.titulo = titulo
        this.tamaño = tamaño
        this.genero = genero
        this.autor = autor
        this.numero_de_hojas = numero_de_hojas 
    }

    verInfo(){
        console.log(`El titulo del libro es: ${this.titulo} \n El tamaño del libro es: ${this.tamaño} \n El genero del libro es: ${this.genero}  \n El autor del libro es: ${this.autor} \n El numero de hojas del libro es: ${this.numero_de_hojas}`)
    }

    Golpear_a_alguien(nombre_persona){
        console.log("Estas golpenado a: " + nombre_persona + "Con el libro" + this.titulo)
    }

    Lee(){
        console.log("Estas leyendo el siguiente libro: " + this.titulo + "Del autor" + this.autor)
    }
}

let libro1 = new Libro("El futbol es mi pasion", "Daniel", "Pequeño", "Informativo", "Cristiano", 380)
libro1.verInfo()
libro1.Golpear_a_alguien()
libro1.Lee()

let libro2 = new Libro("Una tarta de manzanas", "Grande", "Romantico", "Cristian", 200)
libro2.verInfo()
libro2.Golpear_a_alguien()
libro2.Lee()

