const punto = {
  x: 10,
  y: 15,
  //metodos
  //forma 1:  dibujar: function(){}
  //forma 2: dibujar(){}
  dibujar() {
    console.log('dibujando');
  }
};

//borramos el metodo
//delete punto.dibujar; //si no lo comentamos, no nos dara "dibujando" en la consola.

//buscamos la propiedad "dibujar" dentro de punto
if('dibujar' in punto){
  punto.dibujar();
}

//devuelve arrays con las propiedades del objeto.
//console.log(Object.keys(punto));

//la llave junto al valor
//funcionalidad antigua
for (let llave of Object.keys(punto)){
  console.log(llave, punto[llave]);
}

//acceder a la llave junto al valor con otro metodo
//para acceder a las propiedades de un objeto cuando nosotros no conocemos sus propeidades
//funcionalidad antigua
for(let entry of Object.entries(punto)){
  console.log(entry);
}


//propiedades de un objeto junto a sus valores
//funcionalidad relativamente nueva
for (let llave1 in punto){
  console.log(llave1, punto[llave1]);
}

