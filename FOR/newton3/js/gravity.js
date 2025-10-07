/*
ejercicio: gravedad diferentes planetas
autor: jhon arenis
fecha: 25 sept 2025
*/

let mass;
let weight;
let planet;
let gravity;
let process=prompt("enter number of process");
let count;

for (count=1;count<=process;count++){

    mass=prompt("enter mass");
    
    planet=prompt("choose a planet:\  1.earth\ 2.mars\ 3.jupiter\ 4.moon");
  
    if (planet=1){gravity=9.8}
    else if (planet=2){gravity=3.7}
    else if (planet=3){gravity=24.8}
    else if (planet=4){gravity=1.6}
    else {console.log("the option not is valid. will proceed with default gravity(earth)"). gravity=9.8};

    weight=mass*gravity;
    
    console.log(mass + " * " + gravity + " = " + weight)
}