/*
 ejercicio: accion y reaccion
 autor: jhon arenis
 fecha: 24 sept 2025
*/

//declarar variables

let force=prompt("enter force");
let reactionForce;
let count;
let totalForce;

//procesos

totalForce=0;
count=0;

while (force>0){
   reactionForce=force*(-1);

   totalForce=force+totalForce;
   count=count+1

   console.log("the reaction force is: "+reactionForce);

   force=prompt("enter force");

};
    
//imprimir

console.log("the total force is: "+totalForce);
console.log("the count: "+count);