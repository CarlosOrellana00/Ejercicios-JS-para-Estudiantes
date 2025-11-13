//Factory Functions

//las factory-functions tienen que usar como convencion CamelCase
function crearUsuario(name, email){
  return{
    email,
    name,
    activo: false,
    recuperarClave: function(){
      console.log('recuperando clave...');
    },
  };
}

let user1 = crearUsuario('Pepito','pepito@correo.com');
let user2 = crearUsuario('Pedro','pedro@correo.com');

console.log(user1, user2);