/*
EJRCICIO:bingo
autor:jhon arenis
fecha:30 sept 2025
*/

let matriz = [];
let table = [];

for (n = 1; n <= 25; n++) {
  matriz.push(2 * n);
  if (n % 5 === 0) {
    table.push(matriz);
    matriz = [];
  }
}
console.log("  B   I   N   G   O  ")

for(let row=0;row<5;row++) {
let line="";
 for (let col=0;col<5;col++){
line+= table[col][row].toString().padStart(3, " ")+ " ";}
console.log(line)
}

// I
let problem_1 = [];
for (n = 0; n <= 4; n++) {
  problem_1.push(table[n][0]);
}

for (n = 1; n <= 3; n++) {
  problem_1.push(table[2][n]);
}

for (n = 0; n <= 4; n++) {
  problem_1.push(table[n][4]);
}

// J
let problem_2 = [];
for (j = 0; j < 4; j++) {
  problem_2.push(table[0][j]);
}
for (n = 0; n <= 2; n++) {
  problem_2.push(table[n][4]);
}

// L
let problem_3 = [];
for (j = 0; j <= 3; j++) {
  problem_3.push(table[4][j]);
}
for (n = 4; n >= 2; n--) {
  problem_3.push(table[n][4]);
}

// X
let problem_4 = [];
for (n = 0; n <= 4; n++) {
  problem_4.push(table[n][n]);
}

let number = 0;
for (j = 4; j >= 0; j--) {
  problem_4.push(table[j][number]);
  if (number == 2) {
    problem_4.pop();
  }
  number++;
}

// B
let problem_5 = [];
for (n = 0; n <= 4; n++) {
  problem_5.push(table[0][n]);
}

//I
let problem_6=[];
for (n=0;n<=4;n++) {
  problem_6.push(table[1][n]);}

//N
let problem_7=[];
for(n=0;n<=4;n++){
 problem_7.push(table[2][n]);}

//G
let problem_8=[];
for (n=0;n<=4;n++){
problem_8.push(table[3][n]);}

//O
let problem_9=[];
for (n=0;n<=4;n++){
problem_9.push(table[4][n]);} 



//impresion de resultados
console.log("I = ", problem_1);
console.log("L = ", problem_2);
console.log("J = ", problem_3);
console.log("X = ", problem_4);
console.log("B = ", problem_5);
console.log("I = ", problem_6);
console.log("N = ", problem_7);
console.log("G = ", problem_8);
console.log("O = ", problem_9);