/*
Indice validar que no sea menor que cero y que el elemento exista
en el array
*/

function getbyIdc(arr, idx){

  if(idx < 0 || arr.length <= idx){
    return 'Elemento no existe';
  }

  return arr[idx];

}

let  resultado = getbyIdc([1,2], 1);
console.log(resultado);