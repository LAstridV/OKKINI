function calcularPrecio(precioUnitario, cantidad) {
    const precioTotal = precioUnitario * cantidad;
    return precioTotal;
}
console.log(calcularPrecio(5,2));
console.log(calcularPrecio(3,4));
console.log(calcularPrecio(7,1));

// una funcion que decide 
function puedeReservar  (cantidad) {
    if (cantidad <= 2) {
        return true;
    } else {
        return false;
    }
}
if (puedeReservar(2)) {
    console.log("reserva confirmada");
} else {
    console.log("Lo siento, maximo 2 tazas por persona");
}

// una funcion parecida, generada por IA

function puedeReservar(cantidad) {
    return cantidad <= 2;
}
// sirve para lo mismo que la anterior, pero es mas corta y mas facil de leer.

