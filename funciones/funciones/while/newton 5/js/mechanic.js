function mechanic(distance,force){

    distance=prompt("enter distance");
    force=prompt("enter force");

    let totalWork=0;
    let count=0;

    while(distance>0 && force>0) {
  
        let work=force*distance;

        totalWork=work+totalWork;
        count=count+1;

         console.log(force + " * " + distance + " = " + work);

        distance=prompt("enter distance");
        force=prompt("enter force");
    }
    console.log("the total mechanic work is: " +totalWork);
    console.log("the count is: " +count);

} mechanic()