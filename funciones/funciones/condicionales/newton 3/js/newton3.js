function forceFriction(mass,friction){
    let gravity=9.81;
    let normal=mass*gravity;
    let forceFriction=friction*normal;

    console.log("normal:" + normal)
    console.log("force friction:" + forceFriction)
    
    if (forceFriction>50){
        console.log("friction force is greater")
    }else {
        console.log("friction force is smaller")
    }

    return forceFriction;
}
forceFriction(23,1)