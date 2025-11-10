function suma(a, b){
  console.log(arguments);
  return a + b; //a, b = parametro
}

let resultado  = suma(5, 6, 1, 2, 3); // a = argumento
console.log(resultado)
console.log(typeof suma);

