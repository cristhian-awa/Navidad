
// ========================================
// ELEMENTOS PRINCIPALES
// ========================================

const boton = document.getElementById("abrirRegalo");
const escena = document.getElementById("escena");
const carta = document.getElementById("seccionCarta");
const fuego = document.getElementById("fuego");


// ========================================
// ABRIR EL REGALO
// ========================================

boton.addEventListener("click", function () {

    // Evitar pulsaciones repetidas
    boton.disabled = true;

    // Animación de cierre
    escena.classList.add("cerrando");

    // Mostrar la carta
    setTimeout(function () {

        escena.style.display = "none";
        carta.style.display = "flex";

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }, 1200);

});


// ========================================
// LLUVIA DE FUEGO 🔥
// ========================================

for (let i = 0; i < 65; i++) {

    const llama = document.createElement("span");

    llama.className = "llama";

    // Alternar llamas y destellos
    llama.textContent = Math.random() > 0.5 ? "🔥" : "✦";

    // Posición horizontal aleatoria
    llama.style.left = Math.random() * 100 + "%";

    // Tamaño aleatorio
    llama.style.fontSize =
        (12 + Math.random() * 18) + "px";

    // Velocidad de caída
    llama.style.animationDuration =
        (3 + Math.random() * 5) + "s";

    // Inicio aleatorio
    llama.style.animationDelay =
        (Math.random() * 6) + "s";

    fuego.appendChild(llama);

}
