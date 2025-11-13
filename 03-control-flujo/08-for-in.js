let user = {
  id: 1,
  name: 'Pedro',
  age: 25,
};

for(let prop in user){
  console.log(prop, user[prop]);
}

let animales = ['cerdo', 'pollo', 'vaca'];

for(let indice in animales){
  console.log(indice, animales[indice]);
}
//si accedes a los elementos de un arry, NO USAR "FOR IN", usar en su lugar "FOR OF"
