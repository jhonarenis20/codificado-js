function tension(objects,mass,tension,gravity,count){
    objects=prompt("enter number objects");
    gravity=9.81;
    for(count=1;count<=objects;count++){

    mass=prompt("enter mass of objects");
   
    tension=mass*gravity;

    console.log("mass entered: " + mass + " defult gravity: " + gravity + " tension: " + tension);
}
} tension()