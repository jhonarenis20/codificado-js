function add (numberOne,numberTwo){
   let add=numberOne+numberTwo;
   let substraction=numberOne-numberTwo;
   let mult=numberOne*numberTwo;
   let division=numberOne/numberTwo;

   return {add, substraction, mult, division}
}

let result=add(25,5)

console.log("add:" + result.add);
console.log("subst:" + result.substraction);
console.log("mult:" + result.mult)
console.log("div:" + result.division);