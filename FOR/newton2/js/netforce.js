/*
ejercicio: fuerza neta
autor: jhon arenis
fecha: 25 sept 2025
*/

let cases=prompt("enter number of cases");
let netForce;
let count;

for (count=1;count<=cases;count++){
  
    netForce=prompt("enter net force")
    if (netForce==0){
     console.log(count + ". net force=0   --> object is at rest");}
    else {console.log(count + ". net force = " +netForce + " object is in motion")}
}
   