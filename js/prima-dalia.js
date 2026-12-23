
// ELEMENTOS PRINCIPALES
const boton = document.getElementById("abrirRegalo");
const escena = document.getElementById("escena");
const carta = document.getElementById("seccionCarta");
const decoracion = document.getElementById("decoracion");

// ABRIR EL REGALO
boton.addEventListener("click", function () {

    // Evita pulsaciones repetidas
    boton.disabled = true;

    // Inicia la animación de cierre
    escena.classList.add("cerrando");

    // Muestra la carta después de la animación
    setTimeout(function () {

        escena.style.display = "none";
        carta.style.display = "flex";

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }, 1200);

});

// DESTELLOS Y CORAZONES
for (let i = 0; i < 45; i++) {

    const detalle = document.createElement("span");

    detalle.className = "destello";

    // Alterna entre corazones y destellos
    detalle.textContent = Math.random() > 0.5 ? "♡" : "✧";

    detalle.style.left = Math.random() * 100 + "%";
    detalle.style.top = Math.random() * 100 + "%";

    detalle.style.fontSize =
        (10 + Math.random() * 16) + "px";

    detalle.style.animationDuration =
        (1.5 + Math.random() * 3) + "s";

    detalle.style.animationDelay =
        (Math.random() * 3) + "s";

    decoracion.appendChild(detalle);

}
