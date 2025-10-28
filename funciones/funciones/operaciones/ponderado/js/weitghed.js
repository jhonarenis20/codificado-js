function weigthed(gradeOne,gradeTwo,gradeThree){
     let percentajeOne = gradeOne*0.3;
     let percentajeTwo = gradeTwo*0.3;
     let percentajeThree = gradeThree*0.4;
     let weigthed = percentajeOne+percentajeTwo+percentajeThree;
    
    return {percentajeOne,percentajeTwo,percentajeThree,weigthed}
}
    let result=weigthed(45,55,98);

console.log("percentaje one:" + result.percentajeOne)
console.log("percentaje two:" + result.percentajeTwo)
console.log("percentaje three:" + result.percentajeThree)
console.log("Weighted result:"+ result.weigthed);
