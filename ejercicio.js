let num1 = Numero(prompt("Ingrese el primer numero:")); 
let num2 = Numero(prompt("Ingrese el segundo numero:"));
let num3 = Numero(prompt("Ingrese el tercer numero:"));

// Si son o no nnumeros validos
if (isNaN(num1) || isNaN(num2) || isNaN(num3)) {
    console.log("Por favor ingrese solo numeros validos.");
    document.getElementById("resultado").innerText = "Por favor ingrese solo numeros validos.";
} else {
    let resultado = [num1, num2, num3];

   // Revisamos si los numeros son iguales
    if (num1 === num2 || num1 === num3 || num2 === num3) {
        console.log("Por favor ingrese numeros diferentes, aqui todos los numeros son iguales: " + resultado);
        document.getElementById("resultado").innerText = "Por favor ingrese numeros diferentes, aqui todos los numeros son iguales: " + resultado;
    } else {
        // Ordenamos los numeros de menoar a mayor
        let ascendente = [num1, num2, num3].sort((a, b) => a - b);
        console.log("Numeros ordenados de menor a mayor: " + ascendente);
        document.getElementById("resultado").innerText = "Numeros ordenados de menor a mayor: " + ascendente;

        // Ordenamos los numeros de mayor a menor
        let descendente = [num1, num2, num3].sort((a, b) => b - a);
        console.log("Numeros ordenados de mayor a menor: " + descendente);
        document.getElementById("resultado").innerText += "\nNumeros ordenados de mayor a menor: " + descendente;
     

        // Mayor, menor y del medio
        let mayor = ascendente[2];
        let menor = ascendente[0];
        let delMedio = ascendente[1];

        console.log("Orden asendente: " + ascendente);
        console.log("Orden descendente: " + descendente);
        console.log("Mayor: " + mayor, "medio: " + delMedio, "menor: " + menor);

        document.getElementById("resultado").innerTextHTML += `<br>Mayor: ${mayor}, Medio: ${delMedio}, Menor: ${menor}`;
      }
    }