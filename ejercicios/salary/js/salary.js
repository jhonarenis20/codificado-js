/*
	Ejercicio: salario
	Fecha: 20 de sept 2025
	Autor: Jhon arenis
*/

//declaracion de variable

let daysWorked;
let wage;
let dayValue;
let health;
let pension;
let arl;
let totalSalary;
let discount;

//Procesos

daysWorked=30
dayValue=50000

wage=daysWorked*dayValue
health=wage*0.12;
pension=wage*0.16;
arl=wage*0.052;
discount=health+pension+arl;
totalSalary=wage-discount;

// imprimir 


console.log("WAGE: " +wage);
console.log("HEALTH: " +health);
console.log("PENSION: " +pension);
console.log("ARL: " +arl);
console.log("DISCOUNT: "+discount);
console.log("TOTALSALARY: "+totalSalary);

