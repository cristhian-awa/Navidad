
// ===================================
// REGALO NAVIDEÑO PARA PAPÁ 💙
// ===================================

const boton = document.getElementById("abrirRegalo");
const escena = document.getElementById("escena");
const carta = document.getElementById("seccionCarta");

// Abrir el regalo y mostrar la carta
boton.addEventListener("click", function() {
    escena.classList.add("cerrando");

    setTimeout(function() {
        escena.style.display = "none";
        carta.style.display = "flex";
        window.scrollTo({ top: 0, behavior: "smooth" });
    }, 1200);
});

// Crear nieve
const nieve = document.getElementById("nieve");

for (let i = 0; i < 55; i++) {
    const copo = document.createElement("span");

    copo.className = "copo";
    copo.textContent = "❄";
    copo.style.left = Math.random() * 100 + "%";
    copo.style.fontSize = (10 + Math.random() * 12) + "px";
    copo.style.animationDuration = (5 + Math.random() * 8) + "s";
    copo.style.animationDelay = (Math.random() * 8) + "s";

    nieve.appendChild(copo);
}
