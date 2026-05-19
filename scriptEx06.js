/*6) -  */

alert("=== Somatório dos números pares ===")
let resultado = "";
let potencia = 1; // 3^0 = 1

for (let i = 0; i <= 15; i++) {
    resultado += `3^${i} = ${potencia}\n`;
    potencia = potencia * 3;
}

alert(resultado);