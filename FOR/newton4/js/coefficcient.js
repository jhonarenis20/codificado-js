/*
ejercicio: coeficiente de friccion
autor: jhon arenis
frcha: 28 sept 2025
*/

let mass;
let process=prompt("enter number process");
let gravity=9.81;
let normal;
let forceFriction;
let coefficcient;
let count;

for (count=1;count<process;count++){
     
     mass=prompt("enter mass");
     coefficcient=prompt("enter coefficcient");
    
     normal=mass*gravity;
     forceFriction=normal*coefficcient;
   
     console.log(normal + " * " + coefficcient + " = " + forceFriction); 
}