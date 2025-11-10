let i = 0;

//comparar i con 2, 3 10

//While: se evalua primero la condicionm si la condicion se cumple, se ejecuta la porcion
// de codigo
while(i < 3){
  if(i % 2==0){
    console.log('Numero par',i);
  }
  i++;
}
console.log('Fuera del While');

//Do While: se ejecuta la porcion de codigo y luego va a realizar la evaluacion de la condicion.
//y si la condicion se cumple, despues vuelve a subir y se vuelve a cumplir la ejecutar la
//porcion de codigo
do{
  if(i % 2 == 0){
    console.log('Numero par', i);
  }
  i++;
}while(i < 3);