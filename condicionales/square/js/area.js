/*
  ejercicio: area de 3 cuadrados
  autor: jhon arenis
  fecha: 22 sept 2025
*/

//declarar variables

let sideOne;
let squareOne;
let sideTwo;
let squareTwo;
let sideThree;
let squareThree;

// procesos

sideOne=14;
sideTwo=14;
sideThree=14;

squareOne=sideOne*sideOne;
squareTwo=sideTwo*sideTwo;
squareThree=sideThree*sideThree;

if (squareOne==squareTwo && squareOne==squareThree){
    console.log("the squares is equals");}
else if (squareOne>squareTwo && squareOne==squareThree){
    console.log("the squares one and three is greaters");}
else if (squareOne==squareTwo && squareOne>squareTwo){
    console.log("the squares one and two is greaters");}
else if (squareOne<squareTwo && squareTwo==squareThree){
    console.log("the squares two and three is greaters");}
else if (squareOne>squareTwo && squareOne>squareThree){
    console.log("the square one is greater");}
else if (squareOne<squareTwo && squareTwo>squareThree){
    console.log("the square two is greater");}
else { console.log("the square three is greater")}