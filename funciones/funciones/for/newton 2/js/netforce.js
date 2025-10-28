function netForce(cases){
 let count;
 cases=prompt("enter number cases");
 for (count=1;count<=cases;count++){
  
    netForce=prompt("enter net force")
    if (netForce==0){
     console.log(count + ". net force=0   --> object is at rest");}
    else {console.log(count + ". net force = " +netForce + " object is in motion")}
}
}netForce()