//operadores logicos

//Falso ... false, 0, '', null, undefined, NaN (Valores Falsy)

let nombre = '';
let username = nombre || 'Anonimo';
console.log(username);

function fn1(){
  console.log('soy funciojn 1');
  return false;
}

function fn2(){
  console.log('soy funciojn 2');
  return true;
}

let x = fn1() && fn2();
