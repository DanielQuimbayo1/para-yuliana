const pantallaCarga = document.getElementById("pantalla-carga");
const contenidoPrincipal = document.getElementById("contenido-principal");
const loaderFill = document.getElementById("loader-fill");
const loaderText = document.getElementById("loader-text");

const musica = document.getElementById("musica");

const titulo = document.getElementById("titulo");
const subtitulo = document.getElementById("subtitulo");
const btnAbrir = document.getElementById("btn-abrir");
const btnTerminal = document.getElementById("btn-terminal");
const carta = document.getElementById("carta");
const textoCarta = document.getElementById("texto-carta");
const terminalBox = document.getElementById("terminal-box");
const terminalBody = document.getElementById("terminal-body");
const resultado = document.getElementById("resultado");
const btnRepetir = document.getElementById("btn-repetir");
const corazones = document.getElementById("corazones");
const particulas = document.getElementById("particulas");

const txtTitulo = "hola, yuliana 💗";
const txtSubtitulo = "no queria darte algo comun, asi que intente hacerlo de una forma que se pareciera un poco a mi mundo... pero pensada especialmente para ti.";
const txtCarta = "a veces uno no encuentra las palabras exactas para explicar lo que siente, pero si pudiera decirlo de una manera simple seria asi: me encanta la forma en que existes, la manera en que me haces pensar en ti y la razon por la que quise hacer algo diferente, algo bonito y solo tuyo. este pequeno detalle no es un gran programa, pero si lleva algo muy real adentro: tiempo, carino y muchas ganas de sacarte una sonrisa.";

const pasos = [
    { txt: "> iniciando sentimientos.exe", cls: "info" },
    { txt: "> cargando recuerdos bonitos...", cls: "ok" },
    { txt: "> analizando impacto de yuliana en mi mente...", cls: "info" },
    { txt: "> procesando sonrisas detectadas...", cls: "ok" },
    { txt: "> calculando nivel de ternura...", cls: "warn" },
    { txt: "> resultado: infinito...", cls: "warn" },
    { txt: "> intentando actuar normal...", cls: "info" },
    { txt: "> error: tarea imposible", cls: "err" },
    { txt: "> motivo principal encontrado:", cls: "ok" },
    { txt: "> yuliana se volvio alguien muy especial para este sistema 💗", cls: "ok" }
];

let musicaActiva = false;

function escribirMaquina(elemento, texto, velocidad, callback){
    let i = 0;
    elemento.innerHTML = "";

    function escribir(){
        if(i < texto.length){
            elemento.innerHTML = texto.substring(0, i + 1) + '<span class="cursor">|</span>';
            i++;
            setTimeout(escribir, velocidad);
        }else{
            elemento.textContent = texto;
            if(callback){
                callback();
            }
        }
    }

    escribir();
}

function intentarMusica(){
    if(!musica || musicaActiva){
        return;
    }

    musica.volume = 0.45;

    musica.play()
    .then(() => {
        musicaActiva = true;
    })
    .catch(() => {
    });
}

function activarMusicaPrimerToque(){
    intentarMusica();

    if(musicaActiva){
        document.removeEventListener("click", activarMusicaPrimerToque);
        document.removeEventListener("touchstart", activarMusicaPrimerToque);
    }
}

function iniciarCarga(){
    const textos = [
        "cargando detalle especial...",
        "sincronizando emociones...",
        "preparando algo bonito...",
        "iniciando para yuliana..."
    ];

    let progreso = 0;
    let i = 0;

    const intervalo = setInterval(() => {
        progreso += Math.floor(Math.random() * 16) + 9;

        if(progreso > 100){
            progreso = 100;
        }

        loaderFill.style.width = progreso + "%";
        loaderText.textContent = textos[i % textos.length];
        i++;

        if(progreso === 100){
            clearInterval(intervalo);

            setTimeout(() => {
                pantallaCarga.classList.add("oculta");
                contenidoPrincipal.classList.remove("oculta");

                escribirMaquina(titulo, txtTitulo, 90, () => {
                    escribirMaquina(subtitulo, txtSubtitulo, 20);
                });

                intentarMusica();
            }, 500);
        }
    }, 260);
}

function mostrarCarta(){
    carta.classList.remove("oculta");
    textoCarta.textContent = "";
    escribirMaquina(textoCarta, txtCarta, 18);
    carta.scrollIntoView({ behavior:"smooth", block:"nearest" });
    intentarMusica();
}

function crearLinea(texto, clase){
    const div = document.createElement("div");
    div.className = `linea ${clase}`;
    div.textContent = texto;
    terminalBody.appendChild(div);
    terminalBody.scrollTop = terminalBody.scrollHeight;
}

function correrTerminal(){
    terminalBox.classList.remove("oculta");
    terminalBody.innerHTML = "";
    resultado.classList.add("oculta");

    let i = 0;

    function siguiente(){
        if(i < pasos.length){
            crearLinea(pasos[i].txt, pasos[i].cls);
            i++;
            setTimeout(siguiente, 850);
        }else{
            setTimeout(() => {
                resultado.classList.remove("oculta");
                terminalBox.scrollIntoView({ behavior:"smooth", block:"start" });
            }, 700);
        }
    }

    siguiente();
    intentarMusica();
}

function crearCorazon(){
    const span = document.createElement("span");
    span.className = "corazon";
    span.textContent = "❤";
    span.style.left = Math.random() * 100 + "vw";
    span.style.fontSize = 12 + Math.random() * 24 + "px";
    span.style.animationDuration = 5 + Math.random() * 5 + "s";
    corazones.appendChild(span);

    setTimeout(() => {
        span.remove();
    }, 11000);
}

function crearParticula(){
    const span = document.createElement("span");
    span.className = "particula";
    const tam = 2 + Math.random() * 4;
    span.style.width = tam + "px";
    span.style.height = tam + "px";
    span.style.left = Math.random() * 100 + "vw";
    span.style.bottom = "-10px";
    span.style.animationDuration = 6 + Math.random() * 6 + "s";
    particulas.appendChild(span);

    setTimeout(() => {
        span.remove();
    }, 12000);
}

btnAbrir.addEventListener("click", mostrarCarta);
btnTerminal.addEventListener("click", correrTerminal);
btnRepetir.addEventListener("click", correrTerminal);

document.addEventListener("click", activarMusicaPrimerToque);
document.addEventListener("touchstart", activarMusicaPrimerToque);

setInterval(crearCorazon, 550);
setInterval(crearParticula, 240);

iniciarCarga();