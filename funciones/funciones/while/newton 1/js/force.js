function force(mass,acceleration){

let count=0;
let totalForce=0;
mass=prompt("enter mass");
acceleration=prompt("enter acceleration");

while (mass>0 && acceleration>0) {

   force=mass*acceleration;

   totalForce=force+totalForce;
   count=count+1;

   console.log("calculation: " + count + " force: "+ totalForce)
   
   mass=prompt("enter mass");
   acceleration=prompt("enter acceleration");

}

console.log("the total force is equal: "+totalForce);
console.log("calculations performed: "+count);

return force;
}
force()