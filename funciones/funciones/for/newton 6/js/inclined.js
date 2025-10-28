function inclined(massInclined,startAngle,endAngle,g,ang){
    massInclined=prompt("enter mass (kg)");
    startAngle=prompt("enter start angle (º)");
    endAngle=prompt("enter end angle (º)");
    g=9.81;

    for (ang = Number(startAngle); ang <= Number(endAngle); ang += 5) {
    let forceParallel = massInclined * g * Math.sin(ang * Math.PI / 180);
    console.log("mass inclined: " + massInclined + " gravity: " + g + " sin (" +ang+")" + " = " + forceParallel);
}
}inclined()