class Usuario{
    #nombre
    #correo
    #contraseña
    constructor(nombre, correo, contraseña){
        this.nombre = nombre
        this.correo = correo
        this.contraseña = contraseña
    }

    get nombre(){
        return this.#nombre
    }

    set nombre(nuevoNombre){
        this.#nombre = nuevoNombre
    }

    get correo(){
        return this.#correo
    }

    set correo(nuevoCorreo){
        this.#correo = nuevoCorreo
    }

    verPerfil(){
        console.log(`Nombre: ${this.nombre} - Correo: ${this.correo}`)
    }
}

class Estudiante extends Usuario{
    #cursosInscritos
    constructor(nombre, correo, contraseña, cursosInscritos){
        super(nombre, correo, contraseña)
        this.#cursosInscritos = []
    }

    inscribirCurso(nombreCurso){
        if(this.#cursosInscritos.includes(nombreCurso)){
            console.log("El curso ya esta inscrito")
        }else{
            this.#cursosInscritos.push(nombreCurso)
        }
    }

    get cursosInscritos(){
        return this.#cursosInscritos
    }
}

class Docente extends Usuario{
    #asignaturasDictadas
    constructor(nombre, correo, contraseña){
        super(nombre, correo, contraseña)
        this.#asignaturasDictadas = []
    }

    agregarAsignatura(nombreAsignatura){
         if(this.#asignaturasDictadas.includes(nombreAsignatura)){
            console.log("La asignatura ya esta en tu lista")
        }else{
            this.#asignaturasDictadas.push(nombreAsignatura)
        }
    }

    get asignaturasDictadas(){
        return this.#asignaturasDictadas
    }
}

let estudiante = new Estudiante("Santi", "santi@gmail.com", "santi123")
estudiante.inscribirCurso("Matematicas")
estudiante.inscribirCurso("Programacion")
estudiante.inscribirCurso("Matematicas")
estudiante.verPerfil()
console.log(estudiante.cursosInscritos)
console.log(".....................................")

let profesor = new Docente("Antonio", "anto@gmail.com", "anto123")
profesor.agregarAsignatura("Ingles")
profesor.agregarAsignatura("Ingles")
profesor.agregarAsignatura("Ingles")
profesor.agregarAsignatura("Programacion")
profesor.verPerfil()
console.log(profesor.asignaturasDictadas)