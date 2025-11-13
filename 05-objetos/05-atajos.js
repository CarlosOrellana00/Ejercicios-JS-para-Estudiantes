//atajos constructores
let obje = {}
let obj1 = new Object();

/*
new Array(); -> crea un array []
new String(); -> crea un String "", '', ``
new Number(); -> crea un nuevo numero
new Boolean(); -> true false
*/

function Usuario(){
  this.name = "Chanchito Feliz";
}
let user = new Usuario();
console.log(user.constructor);
