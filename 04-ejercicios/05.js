/**
 * Crear algoritmo que devuelca número
 * menor y mayor de un array.
 *
 * PRUEBA DE ENTREVISTA TECNICA
 * [TIENES QUE OBTENER EL NUMERO MAYOR O MENOR, PERO SIN ITERARLO MAS DE UNA VES O SIN ORDENARLO]
*/

let array = [2,5,7,15, -5, -100, 55];

function getMenorMayor(arr){
  let menor = arr[0];
  let mayor = arr[0];

  for(numero of arr){
    menor = menor < numero ? menor : numero;
    mayor = mayor > numero ? mayor : numero;
  }
  return [menor, mayor];
}

let numeros = getMenorMayor(array);

console.log(numeros);
