function cualEsMayor(a, b){
  //opcion 1
  // if(a > b){
  //   return a;
  // }else{
  //   return b;
  // }

  //opcion 2: operdor ternario
  return (a > b) ? a  : b;

}

let mayor = cualEsMayor(10, 5);

console.log(mayor);

