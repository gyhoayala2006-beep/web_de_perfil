/**
 * ARCHIVO: script.js
 * AUTOR: Assayk
 * DESCRIPCIÓN: Lógica interactiva para el cálculo de variables de un 
 * Oscilador Armónico Simple aplicado a la ingeniería acústica.
 */

document.getElementById('btnCalcular').addEventListener('click', function() {
    // 1. Captura de los nodos del DOM e inputs de usuario
    const m = parseFloat(document.getElementById('masa').value);
    const k = parseFloat(document.getElementById('constanteK').value);
    const elementoResultado = document.getElementById('resultado');

    // ==========================================
    // CAPA DE VALIDACIÓN DE DATOS (Manejo de Errores)
    // ==========================================
    
    // Validación 1: Campos vacíos o sintaxis incorrecta
    if (isNaN(m) || isNaN(k)) {
        mostrarError(elementoResultado, "ERR_SINTAXIS: Por favor, introduce valores numéricos en ambos campos.");
        return;
    }

    // Validación 2: Restricción de masa (Física de fluidos y transductores)
    if (m <= 0) {
        mostrarError(elementoResultado, "ERR_FÍSICA: La masa (m) debe ser estrictamente mayor a 0 kg.");
        return;
    }

    // Validación 3: Restricción de constante elástica (Evitar raíces imaginarias)
    if (k < 0) {
        mostrarError(elementoResultado, "ERR_FÍSICA: La constante elástica (k) no puede ser un valor negativo.");
        return;
    }

    // ==========================================
    // PROCESAMIENTO MATEMÁTICO Y ACÚSTICO
    // ==========================================
    
    // Cálculo de Frecuencia Angular: ω₀ = √(k / m)
    const omega0 = Math.sqrt(k / m);
    
    // Cálculo de Frecuencia Lineal (Hz): f = ω₀ / (2 * π)
    // Esencial en acústica para determinar el tono o frecuencia de corte
    const frecuenciaHz = omega0 / (2 * Math.PI);
    
    // Cálculo del Período de oscilación (Segundos): T = 1 / f
    const periodo = 1 / frecuenciaHz;

    // ==========================================
    // RENDERIZADO DINÁMICO DEL DOM (ÉXITO)
    // ==========================================
    
    // Modificamos el contenido interno de la ventana simulada con los tres datos acústicos
    elementoResultado.innerHTML = `
        <div class="text-start">
            <span style="color: #9d4edd; font-weight: bold;">[SISTEMA CALIBRADO CON ÉXITO]</span><br>
            <main class="mt-2 small">
                • Frec. Angular (ω₀): <strong>${omega0.toFixed(2)} rad/s</strong><br>
                • Frec. Acústica (f): <strong>${frecuenciaHz.toFixed(2)} Hz</strong> (Ciclos/seg)<br>
                • Período Onda (T): <strong>${periodo.toFixed(4)} s</strong>
            </main>
        </div>
    `;
    
    // Restauramos el diseño original de la consola en tonos morados estables
    elementoResultado.style.color = "#e0aaff";
    elementoResultado.style.borderLeftColor = "#9d4edd";
});

/**
 * Función auxiliar para estandarizar el despliegue de errores en la interfaz
 */
function mostrarError(contenedor, mensaje) {
    contenedor.textContent = mensaje;
    contenedor.style.color = "#ff7da0";       // Rosa neón de alerta
    contenedor.style.borderLeftColor = "#ff7da0"; // Cambia el color de la barra lateral de la consola
}