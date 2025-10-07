/*
ejercicio: energia potencial gravitacional
autor: jhon arenis
fecha: 25 sept 2025
*/

let mass=prompt("enter mass");
let high=prompt("enter high");
let gravity=9.81;
let energy;
let energyTotal=0;
let count=0;

while(high>0){
  energy=mass*high*gravity;
   
  energyTotal=energy+energyTotal;
  count=count+1;

  mass=prompt("enter mass");
  high=prompt("enter high");
}

console.log("the total gravitational potential energy is: "+energyTotal);
console.log("count is: "+count);