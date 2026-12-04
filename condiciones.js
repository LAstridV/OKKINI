// datos de la condicion 
const cupoCata = 8;
const inscritos = 8;

// consicinal de cata abierta o llena 
// si el númer de cupo es mayor al numero de inscritos devuelve "Hay cupos, abrir reserva"
// si no devuelve "Cata llena, ofrecer lista de espera"

if (cupoCata > inscritos) {
    console.log("Hay cupo, abrir reseva");
}else {
    console.log("Cata llena, ofrecer lista de espera");
}

// operadores de comparacion
8 > 5 //true
3 < 10 //true
8 >= 8 //true
4 <= 9 //true   
8 === 8 //true
8 !== 5 //true
//de vuelven true o false dependiendo de la comparacion 

// ejercicio de comparacion
let tazasCliente = 5;
const tazasMaxPorCliente = 2;

if (tazasCliente >= tazasMaxPorCliente) {
    console.log("No puedes reservar más tazas");
}else {
    console.log("Puedes reservar más tazas");
}

