import { calcularVariablesAcusticas } from './js/calculator.js';
import { mostrarExito, mostrarError } from './js/ui.js';

document.getElementById('btnCalcular').addEventListener('click', function() {
    const m = parseFloat(document.getElementById('masa').value);
    const k = parseFloat(document.getElementById('constanteK').value);
    const elementoResultado = document.getElementById('resultado');

    // --- CAPA DE VALIDACIÓN ---
    if (isNaN(m) || isNaN(k)) {
        mostrarError(elementoResultado, "ERR_SINTAXIS: Por favor, introduce valores numéricos en ambos campos.");
        return;
    }
    if (m <= 0) {
        mostrarError(elementoResultado, "ERR_FÍSICA: La masa (m) debe ser estrictamente mayor a 0 kg.");
        return;
    }
    if (k < 0) {
        mostrarError(elementoResultado, "ERR_FÍSICA: La constante elástica (k) no puede ser un valor negativo.");
        return;
    }

    // --- PROCESAMIENTO (Usando el módulo matemático) ---
    const resultados = calcularVariablesAcusticas(m, k);

    // --- RENDERIZADO (Usando el módulo de interfaz) ---
    mostrarExito(elementoResultado, resultados);
});