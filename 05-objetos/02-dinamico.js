const user = { id: 1};

user.name = 'Nicolas';
user.guardar = function(){
  console.log('Guardando ', user.name);
}

user.guardar();

/*
delete user.name;
delete user.guardar;
console.log(user);
*/

//freeze: no se puede modificar un objeto el cual haya sido creado (ni propiedades ni valores)
const user1 = Object.freeze({id: 1});
console.log(user1);

//seal: no nos permite agregar una propuedad, pero si cambiar el valor de una que ya existe.
const user2 = Object.seal({id: 1});
user2.name = 'Peter';
user2.id = 2;
console.log(user2);