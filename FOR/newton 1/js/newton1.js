 /*
ejercicio: ley newton for
autor: jhon arenis;
fecha: 25 sept 2025
*/

let calculation=prompt("enter number of calculation");
let mass;
let acceleration;
let force;
let count;

for(count=1;count<=calculation;count++){
  
   mass=prompt("enter mass (kg)");
   acceleration=prompt("enter acceleration (m/s^2)");

   force=mass*acceleration;

   console.log(count + " . " + mass + " * " + acceleration + " = " + force + " N ");
}
