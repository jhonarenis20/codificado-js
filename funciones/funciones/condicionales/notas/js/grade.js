function grade(gradeOne,gradeTwo,gradeThree){
    let percentajeOne=gradeOne*0.2;
    let percentajeTwo=gradeTwo*0.35;
    let percentajeThree=gradeThree*0.45;

   let percentajeTotal=percentajeOne+percentajeTwo+percentajeThree;

   console.log("note one:" + percentajeOne)
   console.log("note two:" + percentajeTwo)
   console.log("note three:" + percentajeThree)
   console.log("final note:" + percentajeTotal)


   if (percentajeTotal>4.5){
    console.log("superior")
   }else if(percentajeTotal>=3.5){
    console.log("good")
   }else if (percentajeTotal>=3){
    console.log("average")
   }else {console.log("bad")}

   return console.log;

}
grade(3,4,5)