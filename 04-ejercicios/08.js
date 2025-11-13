/*
Crear algoritmo que tomer un array de
objetos y devuelva un array de pares
*/

let array = [{
  id: 1,
  name: 'Nicolas',
},{
  id: 2,
  nme: 'Felipe'
},{
  id: 3,
  name: 'Diego'
}];

let pares = [
  [1, {id: 1, name: "Nicolas"}],
  [1, {id: 2, name: "Felipe"}],
  [1, {id: 3, name: "Diego"}],
];

function toPairs(arr){
  let pairs = [];
  for (idx in arr){
    let elemento = arr[idx];
    pairs[idx] = [elemento.id, elemento];
  }
  return pairs;
}

let resultado = toPairs(array);
console.log(resultado);
