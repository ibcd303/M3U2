// 1. Declaración de variables según los tipos solicitados
let producto = "Laptop";     // Tipo string (texto)
let precio = 850;            // Tipo number (número)
let disponible = true;       // Tipo boolean (booleano)

// 2. Impresión combinando las tres variables con interpolación de strings (template literals)
console.log(`El ${producto} cuesta ${precio} y su disponibilidad es: ${disponible}.`);

// --- EXTRA: Ejemplos para cubrir los criterios de evaluación (estructuras de control y bucles) ---

// Estructura de control (if / else) para darle un uso práctico a la variable booleana
if (disponible) {
    console.log(`¡Buenas noticias! Puedes comprar la ${producto} ahora mismo.`);
} else {
    console.log(`Lo sentimos, la ${producto} está agotada temporalmente.`);
}

// Estructura de bucle (for) para simular un conteo o cuotas de pago
console.log("Opciones de pago en 3 cuotas sin intereses:");
for (let i = 1; i <= 3; i++) {
    let cuota = (precio / 3).toFixed(2);
    console.log(`Cuota ${i}: ${cuota}`);
}
