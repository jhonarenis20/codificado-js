/*
  ejercicio: par e impar
  autor: jhon arenis
  fecha: 23 sept 2025
*/

//declarar variables

let number;
let count;
let value;

//procesos

count=0;
number=10;

while (count<number)  {
  count=count+1;

  if (count%2==0){value="bazz"}
  else {value="buzz"}

  console.log(count+ ": "+value);
}

