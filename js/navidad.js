
/* ==========================================
   6 REGALOS, UN SOLO CORAZÓN
   JAVASCRIPT PRINCIPAL
========================================== */


/* ==========================================
   1. NIEVE NAVIDEÑA
========================================== */

const snowContainer = document.getElementById("snow-container");

for (let i = 0; i < 65; i++) {

    const snow = document.createElement("span");

    snow.className = "nieve";
    snow.textContent = "❄";

    snow.style.left = Math.random() * 100 + "%";
    snow.style.fontSize = (7 + Math.random() * 12) + "px";
    snow.style.animationDuration = (6 + Math.random() * 12) + "s";
    snow.style.animationDelay = (Math.random() * 10) + "s";

    snowContainer.appendChild(snow);
}


/* ==========================================
   2. MOSTRAR LOS SEIS REGALOS
========================================== */

const btnComenzar = document.getElementById("btnComenzar");
const portada = document.getElementById("portada");
const seccionRegalos = document.getElementById("seccionRegalos");

btnComenzar.addEventListener("click", () => {

    reproducirMusica();

    portada.classList.add("ocultar");

    setTimeout(() => {

        portada.style.display = "none";

        seccionRegalos.classList.add("mostrar");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }, 800);

});


/* ==========================================
   3. MÚSICA NAVIDEÑA ORIGINAL
========================================== */

let contextoAudio = null;
let intervaloMusica = null;

function reproducirMusica() {

    if (contextoAudio) return;

    const AudioContext =
        window.AudioContext || window.webkitAudioContext;

    if (!AudioContext) return;

    contextoAudio = new AudioContext();

    contextoAudio.resume();

    const notas = [
        659.25, 783.99, 880.00, 783.99,
        659.25, 587.33, 523.25, 587.33,
        659.25, 783.99, 1046.50, 987.77,
        880.00, 783.99, 659.25, 523.25
    ];

    const acordes = [
        [261.63, 329.63, 392.00],
        [196.00, 246.94, 392.00],
        [174.61, 220.00, 349.23],
        [196.00, 246.94, 392.00]
    ];

    let indice = 0;

    function campanita(frecuencia, tiempo, duracion, volumen) {

        const oscilador = contextoAudio.createOscillator();
        const armonia = contextoAudio.createOscillator();
        const ganancia = contextoAudio.createGain();

        oscilador.type = "sine";
        armonia.type = "sine";

        oscilador.frequency.value = frecuencia;
        armonia.frequency.value = frecuencia * 2;

        ganancia.gain.setValueAtTime(0.0001, tiempo);

        ganancia.gain.exponentialRampToValueAtTime(
            volumen,
            tiempo + 0.025
        );

        ganancia.gain.exponentialRampToValueAtTime(
            0.0001,
            tiempo + duracion
        );

        const mezcla = contextoAudio.createGain();
        mezcla.gain.value = 0.7;

        oscilador.connect(mezcla);
        armonia.connect(mezcla);

        mezcla.connect(ganancia);
        ganancia.connect(contextoAudio.destination);

        oscilador.start(tiempo);
        armonia.start(tiempo);

        oscilador.stop(tiempo + duracion + 0.1);
        armonia.stop(tiempo + duracion + 0.1);

    }

    function tocarNota() {

        const tiempo = contextoAudio.currentTime;

        campanita(
            notas[indice],
            tiempo,
            0.55,
            0.12
        );

        if (indice % 4 === 0) {

            const acorde = acordes[Math.floor(indice / 4)];

            acorde.forEach((nota, posicion) => {

                campanita(
                    nota,
                    tiempo + posicion * 0.035,
                    1.1,
                    0.035
                );

            });

        }

        indice = (indice + 1) % notas.length;

    }

    tocarNota();

    intervaloMusica = setInterval(tocarNota, 360);

}
