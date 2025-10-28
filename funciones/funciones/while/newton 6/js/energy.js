function energy(mass,high){

    high=prompt("enter high");
    mass=prompt("enter mass");

    let gravity=9.81;
    let energyTotal=0;
    let count=0;

    while(high>0){
        let energy=mass*high*gravity;
   
        energyTotal=energy+energyTotal;
        count=count+1;

        console.log(mass+ " * " +high + " = " +energy);

        high=prompt("enter high");
        mass=prompt("enter mass");
    }

    console.log("the total gravitational potential energy is: "+energyTotal);
    console.log("count is: "+count);
} energy()