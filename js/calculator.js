/**
 * Calcula las variables de un Oscilador Armónico Simple (MAS)
 * @param {number} m - Masa en kg
 * @param {number} k - Constante elástica N/m
 * @returns {Object} Resultados: omega0, frecuenciaHz, periodo
 */
export function calcularVariablesAcusticas(m, k) {
    // Frecuencia Angular: ω₀ = √(k / m)
    const omega0 = Math.sqrt(k / m);
    
    // Frecuencia Lineal (Hz): f = ω₀ / (2 * π)
    const frecuenciaHz = omega0 / (2 * Math.PI);
    
    // Período (Segundos): T = 1 / f
    const periodo = 1 / frecuenciaHz;

    return { omega0, frecuenciaHz, periodo };
}