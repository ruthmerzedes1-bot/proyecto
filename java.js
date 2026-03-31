let puntos = 0;
let vidas = 3;
let nombreUsuario = "";
let index = 0;

const pelis = [
    { e: "🦁👑", n: "el rey leon" },
    { e: "❄️👸", n: "frozen" },
    { e: "🤠🧸", n: "toy story" },
    { e: "🐠🌊", n: "buscando a nemo" },
    { e: "🚗🏁", n: "cars" },
    { e: "🐀👨‍🍳", n: "ratatouille" }
];

// ASEGÚRATE QUE TUS ARCHIVOS TENGAN ESTOS NOMBRES EXACTOS
const IMGS = {
    mickeyFeliz: "Mickey_Mouse.png",
    mickeyTriste: "Mickey Mouse triste.png",
    donaldFeliz: "Pato_Donald.png",
    donaldTriste: "Pato donald triste.png"
};

function irAlJuego() {
    nombreUsuario = document.getElementById('user-name').value;
    if (nombreUsuario.trim() === "") {
        alert("¡Mickey quiere saber tu nombre!");
        return;
    }
    document.querySelectorAll('.winner-name-display').forEach(d => d.innerText = nombreUsuario);
    document.getElementById('welcome-screen').style.display = 'none';
    document.getElementById('game-screen').style.display = 'block';
}

function revisar() {
    const res = document.getElementById('guess-input').value.toLowerCase().trim();
    const imgM = document.getElementById('mickey-img-game');
    const imgD = document.getElementById('donald-img-game');

    if (res === pelis[index].n) {
        document.getElementById('donald-text').style.display = "none";
        document.getElementById('success-msg').style.display = "block";
        puntos += 10;
        document.getElementById('puntos').innerText = puntos;
        
        // Efecto visual de alegría
        imgM.src = IMGS.mickeyFeliz;
        imgD.src = IMGS.donaldFeliz;

        setTimeout(() => {
            document.getElementById('success-msg').style.display = "none";
            document.getElementById('donald-text').style.display = "block";
            siguiente();
        }, 2000);
    } else {
        vidas--;
        actualizarVidas();
        if (vidas > 0) {
            document.getElementById('donald-text').style.display = "none";
            document.getElementById('try-again-msg').style.display = "block";
            
            // Aquí cambian a triste
            imgM.src = IMGS.mickeyTriste;
            imgD.src = IMGS.donaldTriste;

            setTimeout(() => {
                document.getElementById('try-again-msg').style.display = "none";
                document.getElementById('donald-text').style.display = "block";
                imgM.src = IMGS.mickeyFeliz;
                imgD.src = IMGS.donaldFeliz;
                document.getElementById('guess-input').value = "";
            }, 2000);
        } else {
            document.getElementById('game-screen').style.display = 'none';
            document.getElementById('game-over-screen').style.display = 'block';
        }
    }
}

function actualizarVidas() {
    let str = "";
    for(let i=0; i<3; i++) str += (i < vidas) ? "❤️ " : "🖤 ";
    document.getElementById('vidas-display').innerText = str;
}

function siguiente() {
    index++;
    if (index < pelis.length) {
        document.getElementById('emoji-display').innerText = pelis[index].e;
        document.getElementById('guess-input').value = "";
    } else {
        alert("¡Ganaste todas las estrellas, " + nombreUsuario + "!");
        location.reload();
    }
}