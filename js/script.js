// ===== CLASE CALCULADORA (ESTRUCTURA ESCALABLE) =====
class Calculadora {
    constructor() {
        // Estado de la calculadora
        this.valorActual = '0';
        this.valorAnterior = '';
        this.operacionActual = null;
        this.debeReiniciarPantalla = false;
        this.expresionCompleta = '';
        
        // Referencias al DOM
        this.pantallaResultado = document.getElementById('resultado');
        this.pantallaExpresion = document.getElementById('expresion');
        this.contenedorBotones = document.getElementById('contenedorBotones');
        
        // Configuración de botones (FÁCIL DE EXTENDER)
        this.configuracionBotones = this.obtenerBotonesBasicos();
        
        // Inicializar
        this.inicializar();
    }
    
    // ===== CONFIGURACIÓN DE BOTONES (MODULAR) =====
    obtenerBotonesBasicos() {
        return [
            // Fila 1
            { texto: 'C', accion: 'limpiar', tipo: 'limpiar' },
            { texto: '±', accion: 'cambiarSigno', tipo: 'operador' },
            { texto: '%', accion: 'porcentaje', tipo: 'operador' },
            { texto: '÷', accion: 'establecerOperacion', tipo: 'operador', valor: '÷' },
            
            // Fila 2
            { texto: '7', accion: 'numero', tipo: 'numero', valor: '7' },
            { texto: '8', accion: 'numero', tipo: 'numero', valor: '8' },
            { texto: '9', accion: 'numero', tipo: 'numero', valor: '9' },
            { texto: '×', accion: 'establecerOperacion', tipo: 'operador', valor: '×' },
            
            // Fila 3
            { texto: '4', accion: 'numero', tipo: 'numero', valor: '4' },
            { texto: '5', accion: 'numero', tipo: 'numero', valor: '5' },
            { texto: '6', accion: 'numero', tipo: 'numero', valor: '6' },
            { texto: '−', accion: 'establecerOperacion', tipo: 'operador', valor: '−' },
            
            // Fila 4
            { texto: '1', accion: 'numero', tipo: 'numero', valor: '1' },
            { texto: '2', accion: 'numero', tipo: 'numero', valor: '2' },
            { texto: '3', accion: 'numero', tipo: 'numero', valor: '3' },
            { texto: '+', accion: 'establecerOperacion', tipo: 'operador', valor: '+' },
            
            // Fila 5
            { texto: '0', accion: 'numero', tipo: 'numero', valor: '0', clase: 'boton-cero' },
            { texto: '.', accion: 'decimal', tipo: 'numero', valor: '.' },
            { texto: '=', accion: 'calcular', tipo: 'igual' }
        ];
    }
    
    // ===== INICIALIZACIÓN =====
    inicializar() {
        this.renderizarBotones();
        this.actualizarPantalla();
        this.agregarSoporteTeclado();
    }
    
    // ===== RENDERIZAR BOTONES =====
    renderizarBotones() {
        this.contenedorBotones.innerHTML = '';
        
        this.configuracionBotones.forEach(boton => {
            const elementoBoton = document.createElement('button');
            elementoBoton.textContent = boton.texto;
            
            // Asignar clases CSS
            elementoBoton.classList.add('boton');
            if (boton.tipo === 'operador') elementoBoton.classList.add('boton-operador');
            if (boton.tipo === 'igual') elementoBoton.classList.add('boton-igual');
            if (boton.tipo === 'limpiar') elementoBoton.classList.add('boton-limpiar');
            if (boton.clase) elementoBoton.classList.add(boton.clase);
            
            // Asignar evento de clic
            elementoBoton.addEventListener('click', () => {
                this.manejarAccion(boton.accion, boton.valor);
            });
            
            this.contenedorBotones.appendChild(elementoBoton);
        });
    }
    
    // ===== MANEJADOR DE ACCIONES =====
    manejarAccion(accion, valor) {
        switch(accion) {
            case 'numero':
                this.agregarNumero(valor);
                break;
            case 'establecerOperacion':
                this.establecerOperacion(valor);
                break;
            case 'calcular':
                this.calcular();
                break;
            case 'limpiar':
                this.limpiar();
                break;
            case 'decimal':
                this.agregarDecimal();
                break;
            case 'cambiarSigno':
                this.cambiarSigno();
                break;
            case 'porcentaje':
                this.calcularPorcentaje();
                break;
            default:
                console.warn('Acción no reconocida:', accion);
        }
        
        this.actualizarPantalla();
    }
    
    // ===== LÓGICA DE OPERACIONES =====
    agregarNumero(numero) {
        if (this.debeReiniciarPantalla) {
            this.valorActual = '';
            this.debeReiniciarPantalla = false;
        }
        
        // Evitar múltiples ceros al inicio
        if (numero === '0' && this.valorActual === '0') return;
        
        // Reemplazar el cero inicial
        if (this.valorActual === '0' && numero !== '0') {
            this.valorActual = numero;
        } else {
            this.valorActual += numero;
        }
    }
    
    agregarDecimal() {
        if (this.debeReiniciarPantalla) {
            this.valorActual = '0';
            this.debeReiniciarPantalla = false;
        }
        
        // Evitar múltiples puntos decimales
        if (!this.valorActual.includes('.')) {
            this.valorActual += '.';
        }
    }
    
    establecerOperacion(operador) {
        if (this.operacionActual !== null && !this.debeReiniciarPantalla) {
            this.calcular();
        }
        
        this.operacionActual = operador;
        this.valorAnterior = this.valorActual;
        this.debeReiniciarPantalla = true;
        this.actualizarExpresion();
    }
    
    calcular() {
        if (this.operacionActual === null || this.debeReiniciarPantalla) return;
        
        const valorAnteriorNumero = parseFloat(this.valorAnterior);
        const valorActualNumero = parseFloat(this.valorActual);
        
        if (isNaN(valorAnteriorNumero) || isNaN(valorActualNumero)) return;
        
        let resultado;
        
        switch(this.operacionActual) {
            case '+':
                resultado = valorAnteriorNumero + valorActualNumero;
                break;
            case '−':
                resultado = valorAnteriorNumero - valorActualNumero;
                break;
            case '×':
                resultado = valorAnteriorNumero * valorActualNumero;
                break;
            case '÷':
                if (valorActualNumero === 0) {
                    this.mostrarError('No se puede dividir por cero');
                    return;
                }
                resultado = valorAnteriorNumero / valorActualNumero;
                break;
            default:
                return;
        }
        
        // Limitar decimales para evitar errores de precisión
        resultado = Math.round(resultado * 1000000) / 1000000;
        
        // Actualizar expresión completa
        this.expresionCompleta = `${this.valorAnterior} ${this.operacionActual} ${this.valorActual} =`;
        
        this.valorActual = resultado.toString();
        this.operacionActual = null;
        this.valorAnterior = '';
        this.debeReiniciarPantalla = true;
        this.actualizarExpresion();
    }
    
    cambiarSigno() {
        if (this.valorActual !== '0') {
            this.valorActual = this.valorActual.startsWith('-') 
                ? this.valorActual.slice(1) 
                : '-' + this.valorActual;
        }
    }
    
    calcularPorcentaje() {
        const valorNumerico = parseFloat(this.valorActual);
        if (!isNaN(valorNumerico)) {
            this.valorActual = (valorNumerico / 100).toString();
        }
    }
    
    limpiar() {
        this.valorActual = '0';
        this.valorAnterior = '';
        this.operacionActual = null;
        this.debeReiniciarPantalla = false;
        this.expresionCompleta = '';
    }
    
    mostrarError(mensaje) {
        alert(mensaje);
        this.limpiar();
        this.actualizarPantalla();
    }
    
    // ===== ACTUALIZAR PANTALLA =====
    actualizarPantalla() {
        // Formatear número para mostrar
        const valorMostrar = this.formatearNumero(this.valorActual);
        this.pantallaResultado.textContent = valorMostrar;
        
        // Mostrar expresión si existe
        if (this.expresionCompleta) {
            this.pantallaExpresion.textContent = this.expresionCompleta;
        } else if (this.operacionActual) {
            this.pantallaExpresion.textContent = `${this.valorAnterior} ${this.operacionActual}`;
        } else {
            this.pantallaExpresion.textContent = '';
        }
    }
    
    actualizarExpresion() {
        if (this.operacionActual) {
            this.expresionCompleta = `${this.valorAnterior} ${this.operacionActual}`;
        }
    }
    
    formatearNumero(numero) {
        // Limitar longitud para pantalla
        const numeroCadena = numero.toString();
        if (numeroCadena.length > 12) {
            return parseFloat(numero).toExponential(6);
        }
        return numeroCadena;
    }
    
    // ===== SOPORTE DE TECLADO =====
    agregarSoporteTeclado() {
        document.addEventListener('keydown', (evento) => {
            const tecla = evento.key;
            
            // Prevenir comportamiento por defecto para algunas teclas
            if (tecla === 'Enter' || tecla === 'Backspace') {
                evento.preventDefault();
            }
            
            // Mapeo de teclas a acciones
            if (tecla >= '0' && tecla <= '9') {
                this.manejarAccion('numero', tecla);
            } else if (tecla === '.') {
                this.manejarAccion('decimal');
            } else if (tecla === '+' || tecla === '-') {
                this.manejarAccion('establecerOperacion', tecla);
            } else if (tecla === '*') {
                this.manejarAccion('establecerOperacion', '×');
            } else if (tecla === '/') {
                this.manejarAccion('establecerOperacion', '÷');
            } else if (tecla === 'Enter' || tecla === '=') {
                this.manejarAccion('calcular');
            } else if (tecla === 'Escape' || tecla === 'c' || tecla === 'C') {
                this.manejarAccion('limpiar');
            } else if (tecla === '%') {
                this.manejarAccion('porcentaje');
            } else if (tecla === 'Backspace') {
                this.borrarUltimoCaracter();
            }
        });
    }
    
    borrarUltimoCaracter() {
        if (this.valorActual.length > 1) {
            this.valorActual = this.valorActual.slice(0, -1);
        } else {
            this.valorActual = '0';
        }
        this.actualizarPantalla();
    }
}

// ===== INICIAR CALCULADORA CUANDO EL DOM ESTÉ LISTO =====
document.addEventListener('DOMContentLoaded', () => {
    new Calculadora();
});