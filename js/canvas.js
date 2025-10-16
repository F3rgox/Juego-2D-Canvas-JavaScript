// 1. Seleccionar el lienzo y obtener el contexto 2D
var canvas = document.querySelector("#lienzo");
var ctx = canvas.getContext('2d');

//CIELO

var grd = ctx.createLinearGradient(0, 0, 0, 500); 
grd.addColorStop(0, "skyblue");
grd.addColorStop(1, "skyblue"); 
ctx.fillStyle = grd; 
ctx.fillRect(0, 0, 1000, 600);

//MONTAÑA 1

ctx.beginPath(); 
ctx.fillStyle = 'rgb(0, 88, 77)'; 
ctx.moveTo(0, 500); 
ctx.lineTo(200, 300); 
ctx.lineTo(400, 500); 
ctx.fill(); 

//MONTAÑA 2

ctx.beginPath(); 
ctx.fillStyle = 'rgb(0, 88, 77)'; 
ctx.moveTo(1000, 500); 
ctx.lineTo(800, 300); 
ctx.lineTo(600, 500); 
ctx.fill(); 
//Circulo1

var grd2 = ctx.createRadialGradient(590, 350, 5, 600, 250, 120); 
grd2.addColorStop(0, "orange");
grd2.addColorStop(1, "red");
ctx.beginPath();
ctx.arc(500,200,100,0,7);
ctx.fillStyle = grd2; 
ctx.fill();

//MONTAÑA 3

ctx.beginPath(); 
ctx.fillStyle = 'rgb(30, 211, 190)'; 
ctx.moveTo(800, 500); //derecha
ctx.lineTo(500, 200); //arriba
ctx.lineTo(200, 500); //izquierda
ctx.fill(); 

//MONTAÑA 4

ctx.beginPath(); 
ctx.fillStyle = 'rgb(25, 156, 141)'; 
ctx.moveTo(800, 500); 
ctx.lineTo(500, 200); 
ctx.lineTo(500, 500); 
ctx.fill(); 
//Lineas 1

ctx.beginPath(); 
ctx.fillStyle = 'rgb(0, 88, 77)'; 
ctx.moveTo(700, 500); 
ctx.lineTo(500, 300); 

ctx.lineWidth=5;
ctx.strokeStyle = 'rgb(0, 88, 77)';
ctx.stroke();

ctx.beginPath(); 
ctx.fillStyle = 'rgb(0, 88, 77)'; 
ctx.moveTo(300, 500); 
ctx.lineTo(500, 300); 

ctx.lineWidth=5;
ctx.stroke();

//Lineas 2

ctx.beginPath(); 
ctx.fillStyle = 'rgb(0, 88, 77)'; 
ctx.moveTo(600, 500); 
ctx.lineTo(500, 400); 

ctx.lineWidth=5;
ctx.strokeStyle = 'rgb(0, 88, 77)';
ctx.stroke();

ctx.beginPath(); 
ctx.fillStyle = 'rgb(0, 88, 77)'; 
ctx.moveTo(400, 500); 
ctx.lineTo(500, 400); 

ctx.lineWidth=5;
ctx.stroke();

//Nieve 1

ctx.beginPath(); 
ctx.fillStyle = 'rgb(190, 190, 190)'; 
ctx.moveTo(300, 300); 
ctx.lineTo(200, 200); 
ctx.lineTo(200, 300); 
ctx.lineTo(300, 400); 
ctx.fill(); 

//Nieve 2

ctx.beginPath(); 
ctx.fillStyle = 'rgb(190, 190, 190)'; 
ctx.moveTo(900, 300); 
ctx.lineTo(800, 200); 
ctx.lineTo(800, 300); 
ctx.lineTo(900, 400); 
ctx.fill();

//Nieve 3

ctx.beginPath(); 
ctx.fillStyle = 'rgb(255, 255, 255)'; 
ctx.moveTo(100, 300); 
ctx.lineTo(200, 200); 
ctx.lineTo(200, 300); 
ctx.lineTo(100, 400); 
ctx.fill(); 

//Nieve 4

ctx.beginPath(); 
ctx.fillStyle = 'rgb(255, 255, 255)'; 
ctx.moveTo(700, 300); 
ctx.lineTo(800, 200); 
ctx.lineTo(800, 300); 
ctx.lineTo(700, 400); 
ctx.fill(); 

