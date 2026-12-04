console.log("V60");
console.log("Kyoto drip");
console.log("Shipon");
console.log("Prensa francesa");

// lista de métodos, se pueden usar para manipular arreglos, se llaman Array
const Metodos = ["V60", "Kyoto drip", "Shipon","Prensa francesa"];

// instrucción que recorre la lista  y que hace algo con cada elemento.

for (const metodo of Metodos) {
    console.log(metodo);
}

console.log("Fin del programa");

const reservaDelDia = [2,1,2,1,2];
let totalTazas = 0;

for (const cantidad of reservaDelDia) {
    totalTazas = totalTazas + cantidad;
}
console.log("Total de tazas reservadas:", totalTazas);