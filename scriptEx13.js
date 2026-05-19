/*6) -  */

alert("===  ===")
function fatorial(n) {
    let fat = 1
    for (let i = 2; i <= n; i++) {
        fat *= i
    }
    return fat
}

let somaTotal = 0

for (let i = 1; i <= 15; i++) {
    let valor = Number(prompt(`Digite o ${i}º valor:`))

    somaTotal += fatorial(valor)
}

alert(`O somatório dos fatoriais dos 15 valores é: ${somaTotal}`)