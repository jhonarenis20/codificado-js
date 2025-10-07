/*
 ejercicio: movimiento
 autor: jhon arenis
 fecha: 24 sept 2025
*/

//declarar variables

let force = Number(prompt("enter force"));
let acceleration;
let speed;
let time;
let movement;
let distance;
let distanceTotal;
let mass = Number(prompt("enter mass"));

// procesos
time = 1;
distance = 0;
movement = 0;
distanceTotal = 0;

if (force == 0) {
  console.log("object remains at rest");
} else {
  while (force != 0) {
    acceleration = force / mass;

    speed = acceleration * time;

    movement = movement + 1;

    distance = speed * time + 0.5 * acceleration * (time ** 2);

    distanceTotal = distance + distanceTotal;

    console.log("acceleration: " + acceleration + "m/s^2" + 
                " speed: " + speed + "m/s" + 
                " distance: " + distance + "m");

    force = Number(prompt("enter force"));
    mass = Number(prompt("enter mass"));
  }
}

// imprimir
console.log("the movement is: " + movement + "s");
console.log("the distance total is: " + distanceTotal + "m");



