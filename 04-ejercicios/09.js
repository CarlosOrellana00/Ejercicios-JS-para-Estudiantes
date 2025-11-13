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

let pairs = [
  [1, {id: 1, name: "Nicolas"}],
  [1, {id: 2, name: "Felipe"}],
  [1, {id: 3, name: "Diego"}],
];

function toCollection(arr){
  let collection = [];
  for (idx in arr){
    let elemento = arr[idx];
    collection[idx] =  elemento[1];
    collection[idx].id = elemento[0];
  }
  return collection;
}

let resultado = toCollection(pairs);
console.log(resultado);

