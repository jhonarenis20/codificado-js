function  planet(mass,gravity){

    let totalWeight=0;
    let count=0;
    mass=prompt("enter mass");

while(mass>0){
    planet=prompt("please choose from: \ 1. Earth (9.81 m/s^2)\ 2. Mars (3.71 m/s^2)\ 3. Jupiter (24.79 m/s^2)")
    
    if (planet==1){
         gravity=9.81;
    }else if (planet==2){
         gravity=3.71;
    }else if (planet==3){
        gravity=24.79;
    }else {console.log("the option is not valid. will proceed with default gravity(earth)"), gravity=9.81;
    }

    let weigth=mass*gravity;

    totalWeight=weigth+totalWeight;
    count=count+1;

    console.log(mass + " * " + gravity + " = " + weigth)

    mass=prompt("enter mass");
}
 console.log("the total weight is:" + totalWeight)
 console.log("number count:" + count)

 return planet;
}
planet();