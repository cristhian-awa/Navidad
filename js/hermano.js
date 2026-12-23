
const boton = document.getElementById("abrirRegalo");
const escena = document.getElementById("escena");
const carta = document.getElementById("seccionCarta");

// ABRIR EL REGALO
boton.addEventListener("click", function () {
    boton.disabled = true;
    escena.classList.add("cerrando");

    setTimeout(function () {
        escena.style.display = "none";
        carta.classList.add("mostrar");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }, 1200);
});

// NIEVE CUADRADA ESTILO MINECRAFT
const nieve = document.getElementById("nieve");

for (let i = 0; i < 65; i++) {
    const copo = document.createElement("span");

    copo.className = "copo";

    const tamaño = 4 + Math.random() * 7;

    copo.style.width = tamaño + "px";
    copo.style.height = tamaño + "px";
    copo.style.left = Math.random() * 100 + "%";
    copo.style.animationDuration = (5 + Math.random() * 8) + "s";
    copo.style.animationDelay = (Math.random() * 8) + "s";

    nieve.appendChild(copo);
}
