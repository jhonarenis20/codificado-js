function forceG(massOne,massTwo){
    let gravity=9.81;
   let forceOne=massOne*gravity;
   let forceTwo=massTwo*gravity;

   if (forceOne==forceTwo){
    console.log("are the same")
   }else if (forceOne>forceTwo){
    console.log("mass one is greater")
   }else {console.log("mass two is greater")}

   return forceG;
}
forceG(78,78)