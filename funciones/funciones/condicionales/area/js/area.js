function area(sideOne,sideTwo,sideThree){
    let squareOne=sideOne*sideOne;
    let squareTwo=sideTwo*sideTwo;
    let squareThree=sideThree*sideThree;

    if (squareOne==squareTwo && squareOne==squareThree) {
           console.log("are the same")
    }else if (squareOne>squareTwo && squareOne==squareThree){
           console.log("the square one and three is greater")
    }else if (squareOne==squareTwo && squareOne>squareThree) {
       console.log("the square one and two is greater")
    }else if (squareOne<squareTwo && squareTwo==squareThree){
       console.log ("the square two and three is greater")
    }else if (squareOne>squareTwo && squareOne>squareThree){
       console.log("the square one is greater")
    }else if (squareTwo>squareOne && squareTwo>squareThree){
       console.log("the square two is greater")
    }else {
       console.log("the square three is greater")
    }

    return console.log;
}

area (9,90,77);
