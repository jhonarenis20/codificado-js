function force(mass,acceleration){
    force=mass*acceleration;
    console.log("force:" + force)
    if (force>=100){
        console.log("the force is greater")
    }else {console.log("the force is minor")
    }

    return force;
}
force(23,56)