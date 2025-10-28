function movement(force,mass){

    force=prompt("enter force");
    mass=prompt("enter mass");

    let movement=0;
    let distance=0;
    let distanceTotal=0;
    let time=1;

    if(force==0){
        console.log("object remains at rest")
    }else {
        while (force != 0) {
            let acceleration = force / mass;

            let speed = acceleration * time;

             movement = movement + 1;

             distance = speed * time + 0.5 * acceleration * (time ** 2);

            distanceTotal = distance + distanceTotal;

            console.log("acceleration: " + acceleration + "m/s^2" + 
                " speed: " + speed + "m/s" + 
                " distance: " + distance + "m");

            force = Number(prompt("enter force"));
            mass = Number(prompt("enter mass"));
        }
    }
    console.log("the movement is: " + movement + "s");
    console.log("teh distance total is: " + distanceTotal + "m")
}
movement()