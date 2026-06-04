JavaScript

/**
 * Renderiza los resultados acústicos en el contenedor de la pantalla
 */
export function mostrarExito(contenedor, { omega0, frecuenciaHz, periodo }) {
    contenedor.innerHTML = `
        <div class="text-start">
            <span style="color: #9d4edd; font-weight: bold;">[SISTEMA CALIBRADO CON ÉXITO]</span><br>
            <main class="mt-2 small">
                • Frec. Angular (ω₀): <strong>${omega0.toFixed(2)} rad/s</strong><br>
                • Frec. Acústica (f): <strong>${frecuenciaHz.toFixed(2)} Hz</strong> (Ciclos/seg)<br>
                • Período Onda (T): <strong>${periodo.toFixed(4)} s</strong>
            </main>
        </div>
    `;
    contenedor.style.color = "#e0aaff";
    contenedor.style.borderLeftColor = "#9d4edd";
}

/**
 * Despliega los errores formateados en la interfaz de usuario
 */
export function mostrarError(contenedor, mensaje) {
    contenedor.textContent = mensaje;
    contenedor.style.color = "#ff7da0"; // Rosa neón de alerta
    contenedor.style.borderLeftColor = "#ff7da0";
}