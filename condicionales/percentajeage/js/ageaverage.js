/*
  ejercicio: mayores de edad
  autor: jhon arenis
  fecha: 23 sept 2025
*/

//declarar variable

let ageOne;
let ageTwo;
let ageThree; 
let average;

//procesos

ageOne=32;
ageTwo=16;
ageThree=22;

if (ageOne >= 18) {
  console.log("the age one is of legal age");
} else {
  console.log("the age one is a minor");
}

if (ageTwo >= 18) {
  console.log("the age two is of legal age");
} else {
  console.log("the age two is a minor");
}

if (ageThree >= 18) {
  console.log(" the age three is of legal age");
} else {
  console.log("the age three is a minor");
}


average=ageOne+ageTwo+ageThree/3;

if (average>=18){console.log("the average is of legal age")}
else {console.log("the average is a minor")};
