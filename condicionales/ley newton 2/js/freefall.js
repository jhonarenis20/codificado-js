/*
  ejercicio: ley de newton 2
  autor: jhon arenis
  fecha: 22 sept 2025
*/

//declarar variables

let massOne;
let massTwo;
let gravity;
let objectOne;
let objectTwo;

//procesos

massOne=54;
massTwo=67;

gravity=9.81

objectOne=massOne*gravity
objectTwo=massTwo*gravity

if(objectOne==objectTwo){console.log("are the same")}
else if(objectOne>objectTwo){console.log("object one is greater")}
else {console.log("object two is greater")}