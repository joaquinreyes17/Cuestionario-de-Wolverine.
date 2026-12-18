let boton = document.getElementById("Envi");

boton.addEventListener("click", function() {

let puntaje = 0;

if (document.getElementById("logan").checked) puntaje++;
if (document.getElementById("Canadá").checked) puntaje++;
if (document.getElementById("Adamantium").checked) puntaje++;
if (document.getElementById("Hueso").checked) puntaje++;
if (document.getElementById("Akihiro").checked) puntaje++;
if (document.getElementById("Magneto").checked) puntaje++;
if (document.getElementById("sen").checked) puntaje++;
if (document.getElementById("Weapon").checked) puntaje++;
if (document.getElementById("Amarillo").checked) puntaje++;
if (document.getElementById("los").checked) puntaje++;

localStorage.setItem("resul", puntaje);
window.location.href = "index3.html";
});