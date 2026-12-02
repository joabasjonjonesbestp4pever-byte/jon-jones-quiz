let boton = document.getElementById('btnEnv');

boton.addEventListener("click", () => {
    let puntaje = 0;

    if (document.getElementById("14").checked) puntaje++;
    if (document.getElementById("21").checked) puntaje++;
    if (document.getElementById("31").checked) puntaje++;
    if (document.getElementById("41").checked) puntaje++;
    if (document.getElementById("53").checked) puntaje++;
    if (document.getElementById("62").checked) puntaje++;
    if (document.getElementById("74").checked) puntaje++;
    if (document.getElementById("83").checked) puntaje++;
    if (document.getElementById("92").checked) puntaje++;
    if (document.getElementById("101").checked) puntaje++;
   
    localStorage.setItem("total", puntaje); 
    window.location.href = "fin.html";
})