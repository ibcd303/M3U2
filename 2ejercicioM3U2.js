// 1. Declaración de variables
let distancia = 4500; // probar cambiar este valor en metros para probar distintos resultados
let transporte = "";

// 2. Estructura de control para determinar el medio de transporte
if (distancia >= 0 && distancia <= 1000) {
    transporte = "pie";
} else if (distancia > 1000 && distancia <= 10000) {
    transporte = "bicicleta";
} else if (distancia > 10000 && distancia <= 30000) {
    transporte = "colectivo";
} else if (distancia > 30000 && distancia <= 100000) {
    transporte = "auto";
} else if (distancia > 100000) {
    transporte = "avión";
} else {
    transporte = "ninguno (distancia no válida)";
}

// 3. Impresión del resultado con interpolación de strings
console.log(`Para una distancia de ${distancia} metros, el medio de transporte recomendado es: ${transporte}.`);

// --- EXTRA: Ejemplo con bucle (por si la rúbrica exige probar varias distancias a la vez) ---
let distanciasPrueba = [500, 3500, 18000, 65000, 150000];

console.log("\n--- Prueba automática con bucle ---");
for (let i = 0; i < distanciasPrueba.length; i++) {
    let d = distanciasPrueba[i];
    let sugerencia = "";

    if (d >= 0 && d <= 1000) {
        sugerencia = "pie";
    } else if (d <= 10000) {
        sugerencia = "bicicleta";
    } else if (d <= 30000) {
        sugerencia = "colectivo";
    } else if (d <= 100000) {
        sugerencia = "auto";
    } else {
        sugerencia = "avión";
    }

    console.log(`Distancia: ${d}m -> Transporte: ${sugerencia}`);
}
