// Función para calcular el factorial
function calcularFactorial() {

    // Obtener el número del input
    let numero = document.getElementById("numero").value;

    // Validar que sea un número
    if (numero === "" || numero < 0 || !Number.isInteger(Number(numero))) {

        document.getElementById("resultado").innerHTML = "Error: Ingresa un número entero positivo.";

    } else {

        // Convertir el dato a número
        numero = Number(numero);

        // Variable para guardar el resultado
        let factorial = 1;

        // Calcular el factorial
        for (let i = 1; i <= numero; i++) {

            factorial = factorial * i;

        }

        // Mostrar resultado en el DOM
        document.getElementById("resultado").innerHTML =
            "El factorial de " + numero + " es: " + factorial;

    }

}