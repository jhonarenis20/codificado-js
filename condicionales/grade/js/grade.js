/*
  ejercicio: promedio de tres notas
  autor: jhon arenis
  fecha: 22 sept 2025
*/

//declarar variables

let gradeOne;
let gradeTwo;
let gradeThree;
let percentajeOne;
let percentajeTwo;
let percentajeThree;
let totalPercentaje;

//procesos

gradeOne=4.4
gradeTwo=5.0
gradeThree=4.0

percentajeOne=gradeOne*0.20;
percentajeTwo=gradeTwo*0.35;
percentajeThree=gradeThree*0.45;

totalPercentaje=percentajeOne+percentajeTwo+percentajeThree

if(totalPercentaje>=4.5){console.log("supreme");}
else if (totalPercentaje>=3.5){console.log("good");}
else if (totalPercentaje>=3){console.log("average");}
else {console.log("bad");}

