function reaction(force){
    let totalForce=0;
    let count=0;
    force=prompt("enter force");

    while(force>0){
        reaction=force*(-1);

        totalForce=totalForce+force;
        count=count+1;
           
        console.log(count + "." + force + " = " + reaction + " force reaction"
        );

        force=prompt("enter force")
    }
    console.log("total reaction force is:" + totalForce);
    console.log("count:" + count);
}
reaction() 