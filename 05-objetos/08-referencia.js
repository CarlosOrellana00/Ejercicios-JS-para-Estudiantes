//valor y referencia

// //valores
// let a = 1;
// let b = a;

// b++;
// console.log(a,b);

//ejemplo objeto como variable (evalua no el objeto mismo, sino la direccion en la memoria RAM)
// let a = {};
// let b =a ;

// b.prop = 1;
// console.log(a, b);

//ejemplo con funciones
// let a = 1;

// function suma(n){
//   n++;
// }

// suma(a);
// console.log(a);

//caso con objetos
let a = { prop: 1};

function suma(n){
  n.prop++;
}

suma(a);
console.log(a);

//datos primitivos -> se copian
//datos de referencia -> se referencian(objetos, arrays y funciones)