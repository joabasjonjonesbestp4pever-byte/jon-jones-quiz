let puntos = localStorage.getItem("total");
console.log(`Tu puntaje fue:${puntos}`);

document.getElementById("mostrarPuntaje").textContent = puntos;