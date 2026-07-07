/*Mostrar mensaje por consola*/
console.log("%c¡Inicio de la Lección #1 de JavaScript!", "color: #28a745; font-weight: bold;");

/*Usar prompt()*/
const nombreUsuario = prompt("Ingresa tu nombre:");

/* Mostrar mensaje con alert()*/
if (nombreUsuario) {
    alert("¡Hola, " + nombreUsuario + "! Bienvenido al mundo de la programación.");
    console.log("El usuario ingresó el nombre: " + nombreUsuario);
} else {
    alert("¡Hola, persona anónima! Bienvenido.");
    console.log("El usuario no ingresó ningún nombre.");
}

console.log("%c!Inicio de la lección #2 de JavaScript!", "color: #007bff; font-style: italic; font-weight: bold;");

const OPERACIONES = "--- Resultados del Cálculo ---";

/* Uso let con prompt*/
let primerNumero = parseFloat(prompt("Ingrese el primer número:"));
let segundoNumero = parseFloat(prompt("Ingrese el segundo número:"));

/* Validar números*/
if (isNaN(primerNumero) || isNaN(segundoNumero)) {
    console.error("Error: Uno o ambos valores ingresados no son números válidos.");
    alert("Por favor, recarga la página e ingresa números válidos.");
} else {

    const suma = primerNumero + segundoNumero;
    const resta = primerNumero - segundoNumero;
    const multiplicacion = primerNumero * segundoNumero;
    const division = segundoNumero !== 0 ? (primerNumero / segundoNumero) : "No se puede dividir por cero";

    /*Resultados matemáticos*/
    console.log(OPERACIONES);
    console.log("Primer número:", primerNumero);
    console.log("Segundo número:", segundoNumero);
    console.log("Suma:", suma);
    console.log("Resta:", resta);
    console.log("Multiplicación:", multiplicacion);
    console.log("División:", division);


    /*Uso de if y else*/
    console.log("\n---IF / ELSE ---");
    if (primerNumero > segundoNumero) {
        console.log(`El primer número (${primerNumero}) es mayor que el segundo (${segundoNumero}).`);
    } else if (primerNumero < segundoNumero) {
        console.log(`El segundo número (${segundoNumero}) es mayor que el primer número (${primerNumero}).`);
    } else {
        console.log("Ambos números son iguales.");
    }

    
    const operacionDeseada = prompt("Elija la operación desea alertar en pantalla:\nEscriba: 'suma', 'resta', 'multiplicacion' o 'division'").toLowerCase().trim();

    switch (operacionDeseada) {
        case "suma":
            alert(`El resultado de la suma es: ${suma}`);
            break;
        case "resta":
            alert(`El resultado de la resta es: ${resta}`);
            break;
        case "multiplicacion":
            alert(`El resultado de la multiplicación es: ${multiplicacion}`);
            break;
        case "division":
            alert(`El resultado de la división es: ${division}`);
            break;
        default:
            alert("Operación no reconocida. Revisa la consola para ver todos los resultados.");
            console.log("Situación: El usuario ingresó una opción no válida en el menú switch.");
            break;
    }
}

console.log("%c¡Inicio de la Lección #3 de JavaScript!", "color: #ff6600; font-weight: bold;");

//Lista de notas
const calificaciones = [4.5, 6.8, 3.2, 5.5, 2.8, 7.0, 4.0];

console.log("--- Lista de calificaciones ---");
console.log(calificaciones);


//bucle FOR
function obtenerAprobados(listaDeNotas) {
    const aprobados = [];

    
    for (let i = 0; i < listaDeNotas.length; i++) {
        const notaActual = listaDeNotas[i];

        if (notaActual >= 4.0) {
            aprobados.push(notaActual);
        }
    }
    return aprobados;
}

// bucle WHILE
function obtenerReprobados(listaDeNotas) {
    const reprobados = [];
    let i = 0; 

    
    while (i < listaDeNotas.length) {
        const notaActual = listaDeNotas[i];

        if (notaActual < 4.0) {
            reprobados.push(notaActual);
        }
        
        i++; 
    }
    return reprobados;
}


console.log("\n--- Comprobando elementos con las funciones ---");

//Comprobar la función FOR
const notasAzules = obtenerAprobados(calificaciones);
console.log("Calificaciones aprobadas", notasAzules);

//Comprobar la función WHILE
const notasRojas = obtenerReprobados(calificaciones);
console.log("Calificaciones reprobadas", notasRojas);

console.log("%c¡Inicio de la Lección #4 de JavaScript!", "color: #f15bb5; font-weight: bold;");

//FUNCIONES MATEMÁTICAS BÁSICA
function sumar(a, b) {
    return a + b;
}

function restar(a, b) {
    return a - b;
}

function multiplicar(a, b) {
    return a * b;
}

function dividir(a, b) {
    if (b === 0) {
        return "Error: No se puede dividir por cero";
    }
    return a / b;
}

//FUNCIÓN CALCULADORA
function ejecutarCalculadora(num1, num2, operacion) {
    console.log(`--- Procesando ${operacion}: [${num1}] y [${num2}] ---`);
    
    if (operacion === "sumar") {
        return sumar(num1, num2);
    } else if (operacion === "restar") {
        return restar(num1, num2);
    } else if (operacion === "multiplicacion") {
        return multiplicar(num1, num2);
    } else if (operacion === "division") {
        return dividir(num1, num2);
    } else {
        return "Operación no válida";
    }
}

//PRUEBAS EN CONSOLA
const resultadoSuma = sumar(5, 10);
console.log("Resultado de la suma es:", resultadoSuma);

const resultadoDivision = ejecutarCalculadora(20, 4, "division");
console.log("El resultado Final es:", resultadoDivision);

const resultadoMulti = ejecutarCalculadora(7, 6, "multiplicacion");
console.log("El resultado Final es:", resultadoMulti);

console.log("%c¡Inicio de la Lección #5 de JavaScript!", "color: #9b5de5; font-weight: bold;");

//Crear un arreglo de objetos
const alumnos = [
    { nombre: "Mabel", nota: 4.5, materia: "JavaScript" },
    { nombre: "Isidora", nota: 6.8, materia: "JavaScript" },
    { nombre: "Elias", nota: 3.2, materia: "JavaScript" },
    { nombre: "Krishna", nota: 5.5, materia: "JavaScript" }
];

//Crear un objeto individual con propiedades y un método 
const cursoJavaScript = {
    nombreCurso: "Fundamentos de JavaScript",
    totalAlumnos: alumnos.length,
    // Método dentro del objeto
    mostrarPresentacion: function() {
        return `Bienvenido al curso de ${this.nombreCurso}. Actualmente hay ${this.totalAlumnos} alumnos registrados.`;
    }
};

// Comprobando el método del objeto
console.log(cursoJavaScript.mostrarPresentacion());

//Recorrer el arreglo de objetos usando forEach()
console.log("\n--- Reporte de Alumnos Registrados ---");
alumnos.forEach((alumno) => {
    
    const estado = alumno.nota >= 4.0 ? "Aprobado" : "Reprobado";
    console.log(`Estudiante: ${alumno.nombre} | Nota: ${alumno.nota} | Estado: ${estado}`);
});