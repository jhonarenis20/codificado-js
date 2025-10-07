/*
 ejercicio: gravedad planetas
 autor: jhon arenis
 fecha: 23 sept 2025
*/

//declarar variable

let weight;
let mass=prompt("enter mass");
let planet;
let gravity;
let totalWeight;
let count;

//procesos

count=0;
totalWeight=0;

while(mass>0) {
   
    //eleccion
    
    planet=prompt("choose a planet:\ 1. Earth (9.81 m/s^2)\ 2. Mars (3.71 m/s^2)\ 3. Jupiter (24.79 m/s^2)");

   //asignacion gravedad

   if (planet=1){gravity=9.81}
   else if (planet=2){gravity=3.71}
   else if (planet=3){gravity=24.79}
   else { console.log("the option is not valid. will proceed with default gravity(earth)"). gravity=9.81};

   //formula
 
   weight=mass*gravity;

   //contadores

   totalWeight=totalWeight+weight;
   count=count+1;

   //pedir masa
  
   mass=prompt("enter mass");
 }

//imprimir


console.log("the total weight is: "+totalWeight);
console.log("number count: "+count);