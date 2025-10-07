/*
  ejercicio: salario con deducciones
  autor: jhon arenis
  fecha: 22 sept 2025
*/

// declarar variable

let daysWorked;
let dayValue;
let salary;
let minSalary;
let transport;
let health;
let pension;
let arl;
let retention;
let deductibles;
let totalsalary;

//procesos

daysWorked=30;
dayValue=50000;
minsalary=1300000;

salary=daysWorked*dayValue

if (salary>minSalary*2){
    transport=salary+114000;}
else {transport=0}

health=salary*0.12;
pension=salary*0.16;
arl=salary*0.052;

if (salary>minsalary*4){
    retention=salary*0.04;}
else {retention=0}

deductibles=health+pension+arl+retention;

totalSalary=salary-deductibles;

//imprimir

console.log("salary: "+salary);
console.log("transport: "+transport);
console.log("health: "+health);
console.log("pension: "+pension);
console.log("arl: "+arl);
console.log("retention: "+retention);
console.log("deductibles: "+deductibles);
console.log("total salary is: "+totalSalary);