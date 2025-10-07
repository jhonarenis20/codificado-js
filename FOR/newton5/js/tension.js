/*
ejercicio: tension de una cuerda
autor: jhon arenis
fecha: 28 sept 2025
*/

let objects=prompt("enter number  objects");
let mass;
let tension;
let gravity=9.81;
let count;

for(count=1;count<objects;count++){

    mass=prompt("enter mass of objects");
   
    tension=mass*gravity;

    console.log("mass entered: " + mass + " defult gravity: " + gravity + " tension: " + tension);
}