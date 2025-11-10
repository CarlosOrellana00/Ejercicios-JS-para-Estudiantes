//bit: 01
//Byte: 8 bits
//Byte: 00000000 -> 0
//Byte: 00000001 -> 1
//Byte: 00000010 -> 2
//Byte: 00000011 -> 3
//Byte: 00000100 -> 4
//Byte: 00000101 -> 5
//Byte: 00000110 -> 6
//Byte: 00000111 -> 7
//Decimal: 0,1,2,3,4,5,6,7,8,9
//Binario: 0,1

/*lo que sucede es que OR es tomar la cadena de Byte y va a crear un nuevo byte, en base a si uno de de los 2 digitos tiene un "1"
  los 2 digitos tiene un "1"dentro de esa cadena
*/
console.log(1 | 3); //00000011 3
console.log(1 | 4); //00000100 5
console.log(3 | 5); //00000111 7


//AND
console.log(1 & 3); //00000001
console.log(1 & 4); //00000000
console.log(3 & 5); //00000001

