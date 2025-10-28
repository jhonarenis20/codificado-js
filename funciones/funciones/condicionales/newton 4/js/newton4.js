function acceleration(mass,normal){
    acceleration=normal/mass;
    console.log("acceleration:" + acceleration);
     
    if (acceleration>=5){
        console.log("high")
    }else {console.log("low")}

    return acceleration;
}
acceleration(56,1113)