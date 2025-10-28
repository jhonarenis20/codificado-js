function average(ageOne,ageTwo,ageThree) {
    if (ageOne>=18){
        console.log("is a adult")
    }else {console.log("is a minor")};
    if (ageTwo>=18){
        console.log("is a adult")
    }else {console.log("is a minor")};
    if (ageThree>=18){
        console.log("is a adult")
    }else {console.log("is a minor")};

    average=ageOne+ageTwo+ageThree/3;

    if (average>=18){
        console.log("the group is a adult")
    }else {console.log("the group is a minor")}

    return console.log;
}
average(12,23,18)