/*6) -  */

alert("===  ===")
const base = Number(prompt("Digite a base:"))
const expoente = Number(prompt("Digite o expoente:"))

let resultado = 1

if (expoente >= 0) {
    for (let i = 1; i <= expoente; i++) {
        resultado = resultado * base;
    }
} else {
    for (let i = expoente; i < 0; i++) {
        resultado = resultado * base
    }
    resultado = 1 / resultado
}

alert(`Resultado de ${base}^${expoente} = ${resultado}`)