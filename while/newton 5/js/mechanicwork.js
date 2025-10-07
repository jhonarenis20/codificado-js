/*
 ejercicio: trabajo meanico
 autor: jhon arenis
 fecha: 25 sept 2025
*/

//declarar variables

let distance=prompt("enter distance");
let force=prompt("enter force");
let work;
let totalWork;
let count;

//procesos

totalWork=0;
count=0;

while(distance>0 && force>0) {
  
  work=force*distance;

  totalWork=work+totalWork;
  count=count+1;

  console.log(force + " * " + distance + " = " + work);

  distance=prompt("enter distance");
  force=prompt("enter force");
}

//imprimir

console.log("the total mechanic work is: "+totalWork);
console.log("the count is: "+count);