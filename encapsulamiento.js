/* El encapsulamiento se refiere a poder controlar el acceso de 
los metodos y de un objeto. Esto se logra por medio de siguiente:

-Publico: Significa que se puede acceder desde cualquier parte
-Protegido: Lo veremos en otra clase 
-Privado: Hace que los atributos y metodos solo puedan ser accedidos dentro de la misma clase y no fuera de ella.
*/

class CuentaBancaria {
    #contraseña //privado
    #cedula
    #saldo
    constructor(dueño, contraseña, cedula, correo, saldo){
        this.dueño = dueño              //Publico
        this.#contraseña = contraseña   //Privado
        this.#cedula = cedula           //Privado
        this.correo = correo            //Publico
        this.#saldo = saldo             //Privado
    }

    consultarSaldo(contraseña, cedula){
        if(this.#cedula == cedula && this.#contraseña == contraseña)
        {
            console.log("Su saldo es: " + this.#saldo)
        }else{
            console.log("Usted no tiene acceso a esa informacion")
        }
    }
}

// Objeto -> Instancia de la clase. (Hecho apartir de la clase)
let cuenta1 = new CuentaBancaria("Brahiam", 1234, 100100, "brahiam@gmail.com", 200000)

cuenta1.consultarSaldo(1234, 100100)
console.log(cuenta1.dueño)