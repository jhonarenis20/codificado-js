/*
  ejercicio: ley de newton 3
  autor: jhon arenis
  fecha: 22 sept 2025
*/

//declarar variables

let mass;
let friction;
let acceleration;
let forceNormal;
let forceFriction;

//procesos

mass=56;
acceleration=34;
friction=0.9;

forceNormal=mass*acceleration;
forceFriction=forceNormal*friction;

if (forceFriction>50){console.log("high friction")}
else {console.log("low friction")};