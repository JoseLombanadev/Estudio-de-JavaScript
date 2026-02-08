

const fher = {
    nombre: 'Fernando',
    edad: 30,
    imprimir() {
        console.log(`nombre: ${ this.nombre } - edad: ${ this.edad} `);
    }
}


const pedro = {
    nombre: 'Pedro',
    edad: 15,
    imprimir() {
        console.log(`nombre: ${ this.nombre } - edad: ${ this.edad} `);
    }
}




const Melissa = {
    nombre: 'Melissa',
    edad: 35
}


// fher.imprimir();
// Ok esto se debe de crear con la palabra new
function Persona(nombre, edad) {
    console.log('Se ejecutó esta línea');

}


const maria = new Persona('María', 18);
const melissa = new Persona('Melissa', 35);
// console.log( maria );
maria.imprimir();
melissa.impromir();



