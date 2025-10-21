// Estado del juego
let tablero = ['', '', '', '', '', '', '', '', ''];
let jugadorActual = 'X';
let juegoActivo = true;
let puntajes = { X: 0, O: 0 };

// Combinaciones ganadoras
const combinacionesGanadoras = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

// Obtener elementos del DOM
const celdas = document.querySelectorAll('.cell');
const infoTurno = document.getElementById('turno');
const btnReiniciar = document.getElementById('btnReiniciar');
const scoreX = document.getElementById('scoreX');
const scoreO = document.getElementById('scoreO');
const infoDiv = document.querySelector('.info');

// Inicializar el juego
function inicializarJuego() {
    celdas.forEach(function(celda) {
        celda.addEventListener('click', manejarClick);
    });
    
    btnReiniciar.addEventListener('click', reiniciarJuego);
}

// Manejar el click en una celda
function manejarClick(e) {
    const index = e.target.getAttribute('data-index');
    
    if (tablero[index] !== '' || !juegoActivo) {
        return;
    }
    
    realizarJugada(index, e.target);
}

// Realizar una jugada
function realizarJugada(index, celda) {
    tablero[index] = jugadorActual;
    celda.textContent = jugadorActual;
    celda.classList.add('ocupada');
    celda.classList.add(jugadorActual);
    
    if (verificarGanador()) {
        finalizarJuego('¡Jugador ' + jugadorActual + ' gana! 🎉');
        puntajes[jugadorActual]++;
        actualizarPuntajes();
        return;
    }
    
    if (tableroLleno()) {
        finalizarJuego('¡Empate! 🤝');
        return;
    }
    
    cambiarTurno();
}

// Verificar si hay un ganador
function verificarGanador() {
    for (let i = 0; i < combinacionesGanadoras.length; i++) {
        const combinacion = combinacionesGanadoras[i];
        const a = combinacion[0];
        const b = combinacion[1];
        const c = combinacion[2];
        
        if (tablero[a] && tablero[a] === tablero[b] && tablero[a] === tablero[c]) {
            resaltarCeldasGanadoras(combinacion);
            return true;
        }
    }
    return false;
}

// Resaltar las celdas ganadoras
function resaltarCeldasGanadoras(combinacion) {
    for (let i = 0; i < combinacion.length; i++) {
        const index = combinacion[i];
        celdas[index].classList.add('ganadora');
    }
}

// Verificar si el tablero está lleno
function tableroLleno() {
    for (let i = 0; i < tablero.length; i++) {
        if (tablero[i] === '') {
            return false;
        }
    }
    return true;
}

// Cambiar el turno
function cambiarTurno() {
    jugadorActual = jugadorActual === 'X' ? 'O' : 'X';
    infoTurno.textContent = jugadorActual;
}

// Finalizar el juego
function finalizarJuego(mensaje) {
    juegoActivo = false;
    setTimeout(function() {
        infoDiv.innerHTML = mensaje;
    }, 300);
}

// Actualizar los puntajes
function actualizarPuntajes() {
    scoreX.textContent = puntajes.X;
    scoreO.textContent = puntajes.O;
}

// Reiniciar el juego
function reiniciarJuego() {
    tablero = ['', '', '', '', '', '', '', '', ''];
    jugadorActual = 'X';
    juegoActivo = true;
    
    // No reemplazar el span #turno: restaurar el texto y reinsertar el elemento existente
    infoDiv.innerHTML = 'Turno de: ';
    infoDiv.appendChild(infoTurno);
    infoTurno.textContent = jugadorActual;
    
    for (let i = 0; i < celdas.length; i++) {
        celdas[i].textContent = '';
        celdas[i].classList.remove('ocupada', 'X', 'O', 'ganadora');
    }
}

// Iniciar el juego cuando se carga la página
inicializarJuego();