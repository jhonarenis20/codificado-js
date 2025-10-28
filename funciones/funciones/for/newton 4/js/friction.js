function friction(mass,process,gravity,normal,forceFriction,coefficcient,count){
    process=prompt("enter number process");
    gravity=9.8;
    for (count=1;count<=process;count++){
     
     mass=prompt("enter mass");
     coefficcient=prompt("enter coefficcient");
    
     normal=mass*gravity;
     forceFriction=normal*coefficcient;
   
     console.log(normal + " * " + coefficcient + " = " + forceFriction); 
}
}friction()