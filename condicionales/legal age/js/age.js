/*
  ejercicio: mayor de edad
  autor: jhon arenis
  fecha: 22 sept 2025
*/

//declarar variables

let birthday;
let currentYear;
let age;

//procesos

birthday=2007;
currentYear=2025;

age=currentYear-birthday;

if(age>=18){
    console.log("is of legal age: "+age);
}
else {
   console.log("is a minor: "+age);
}
