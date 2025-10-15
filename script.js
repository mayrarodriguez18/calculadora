const pantalla = document.querySelector('.pantalla');
const botones = document.querySelector('.botones');

let operacionPendiente = null;
let valorAnterior = '';
let nuevoNumero = false;

// Función para limpiar completamente la calculadora (AC)
function limpiarTodo() {
    pantalla.textContent = '0';
    valorAnterior = '';
    operacionPendiente = null;
    nuevoNumero = false;
}

// Función para cambiar el signo del número actual
function cambiarSigno() {
    const valorActual = parseFloat(pantalla.textContent);
    pantalla.textContent = (valorActual * -1).toString();
}

// Función para aplicar el porcentaje
function aplicarPorcentaje() {
    const valorActual = parseFloat(pantalla.textContent);
    pantalla.textContent = (valorActual / 100).toString();
    nuevoNumero = true;
}

// Función que maneja los números y el punto decimal
function agregarNumero(numero) {
    if (pantalla.textContent === '0' || nuevoNumero) {
        // Maneja el punto decimal al inicio (ej: .5 -> 0.5)
        if (numero === '.' && pantalla.textContent.includes('.')) return;
        
        pantalla.textContent = (numero === '.') ? '0.' : numero;
        nuevoNumero = false;
    } else {
        // Previene múltiples puntos decimales
        if (numero === '.' && pantalla.textContent.includes('.')) return;
        
        // Limita la longitud de la pantalla
        if (pantalla.textContent.length < 15) {
            pantalla.textContent += numero;
        }
    }
}

// Función que realiza el cálculo
function calcular() {
    let resultado;
    const actual = parseFloat(pantalla.textContent);
    const anterior = parseFloat(valorAnterior);

    if (isNaN(anterior) || isNaN(actual)) return;

    switch (operacionPendiente) {
        case '+':
            resultado = anterior + actual;
            break;
        case '-':
            resultado = anterior - actual;
            break;
        case 'x':
            resultado = anterior * actual;
            break;
        case '/':
            // Manejo simple de división por cero
            if (actual === 0) {
                resultado = 'Error';
                break;
            }
            resultado = anterior / actual;
            break;
        default:
            return;
    }

    pantalla.textContent = resultado.toString().substring(0, 15); // Mostrar resultado limitado
    valorAnterior = '';
    operacionPendiente = null;
    nuevoNumero = true;
}

// Función que maneja las operaciones (+, -, x, /)
function seleccionarOperacion(operador) {
    if (operador === '=') {
        calcular();
        return;
    }

    // Si ya hay una operación pendiente, la ejecutamos primero
    if (valorAnterior !== '' && !nuevoNumero) {
        calcular();
    }

    valorAnterior = pantalla.textContent;
    operacionPendiente = operador;
    nuevoNumero = true;
}


// Listener para todos los botones
botones.addEventListener('click', e => {
    if (e.target.matches('button')) {
        const valorBoton = e.target.textContent;

        if (valorBoton >= '0' && valorBoton <= '9' || valorBoton === '.') {
            agregarNumero(valorBoton);
        } else if (valorBoton === 'AC') {
            limpiarTodo();
        } else if (valorBoton === '+/-') {
            cambiarSigno();
        } else if (valorBoton === '%') {
            aplicarPorcentaje();
        } else if (['+', '-', 'x', '/', '='].includes(valorBoton)) {
            seleccionarOperacion(valorBoton);
        }
        // Puedes ignorar los botones de memoria (M+, M-, MRC) en esta implementación básica.
    }
});

// Inicializa la calculadora al cargar
limpiarTodo();