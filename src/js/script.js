function calcularSalarioNeto(){

}
function calcularSalarioBruto(){

}
function calcularAuxilioTransporte(){

}
function calcularValorHorasExtras(){

}
function calcularDeducciones(){

}

let valorHora = prompt("Ingrese el valor de la hora:");
let cantidadHoras = prompt("Ingrese la cantidad de horas:");


let repetir = true;
while (repetir) {
    calcularSalarioBruto();
    let opcion = prompt("¿Desea registrar otro salario?\n1 - Sí\n2 - No");
    if (opcion === "2") {
        repetir = false;
    }

}