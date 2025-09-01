// playlist -> Lista de musica, que se crea por lo general en spotify
class Playlist{
    constructor(nombre, genero, duracion_total, nro_seguidores){
        this.nombre = nombre // Nombre de la playlist
        this.genero = genero // Genero dominante de la playlist
        this.canciones = [] // Listado de canciones 
        this.duracion_total = duracion_total // Duracion en minutos de la playlist
        this.nro_seguidores = nro_seguidores // Cantidad de seguidores de la playlist
    }

    añadirCancion(cancion){
        this.canciones.push(cancion)
        console.log("Cancion agregada")
    }

    verCanciones(){
        console.log("Las canciones agregadas son: ")
        for(let i = 0; i < this.canciones.length; i++){
            console.log(this.canciones[i])
        }
    }

    eliminarCancion(cancion){
        let encontrar = false
        for(let i = 0; i < this.canciones.length; i++){
            if(this.canciones[i] == cancion){
                this.canciones.splice(i,1)
                console.log("\nCancion eliminada")
                encontrar = true
            }
        }

        if(encontrar == false){
            console.log("\nLa cancion no esta en la playlist")
        }
    }

    reproducirCancion(){
        let aleatorio = Math.floor(Math.random()*this.canciones.length)
        let cancion = this.canciones[aleatorio]
        console.log("\nLa cancion que se esta reproduciendo es: " + cancion)
        this.eliminarCancion(cancion)
    }
}

let miPlaylist = new Playlist("De todito", "Para todo publico", 100, 10)

miPlaylist.añadirCancion("Sentimiento Villero")
miPlaylist.añadirCancion("La flaca")
miPlaylist.añadirCancion("La costa del silencio")
miPlaylist.añadirCancion("Fiesta pagana")
miPlaylist.añadirCancion("Esclava")

miPlaylist.verCanciones()
miPlaylist.eliminarCancion("Fiesta pagana")
miPlaylist.verCanciones()
miPlaylist.reproducirCancion()