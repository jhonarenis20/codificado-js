/*
ejercicio: objeto en un plano inclinado
autor: jhon arenis
fecha: 28 sept 2025
*/


let massInclined = prompt("Enter mass (kg)");
let startAngle = prompt("Enter start angle (°)");
let endAngle = prompt("Enter end angle (°)");
let g = 9.8;
let ang;

for (ang = Number(startAngle); ang <= Number(endAngle); ang += 5) {
  let forceParallel = massInclined * g * Math.sin(ang * Math.PI / 180);
  console.log("mass inclined: " + massInclined + " gravity: " + g + " sin (" +ang+")" + " = " + forceParallel);
}