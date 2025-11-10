// operador logico
//AND, OR , NOT

//AND &&
//ambos deben de ser TRUE
console.log(true && true);
console.log(false && true);

let mayor = true;
let suscrito = true;
console.log('operador AND',mayor &&suscrito);

//OR ||
//solo uno debe de ser TRUE
console.log('operador OR', mayor || suscrito);

//NOT !
//invierte/niega una variable
console.log('operador NOT', !mayor);
let catalogoInfantil = !mayor;