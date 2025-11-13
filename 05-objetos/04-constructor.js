//constructor function

//{id: 1, recuperarClave: functiona(){}}
//para este tipo de funciones, con convension se hace con UpperCamelCase
function Usuario(){
  this.id = 1;
  this.recuperarClave = function(){ //ya no es funcion, es un METODO
    console.log('recuperando clave...');
  }
}

let usuario = new Usuario();

console.log(usuario);