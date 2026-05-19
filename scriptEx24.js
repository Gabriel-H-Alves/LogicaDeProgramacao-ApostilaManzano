/*6) -  */

alert("===  ===")

let A = []
let B = []


for (let i = 0; i < 30; i++) {
    A[i] = Number(prompt(`Digite o ${i + 1}º elemento do vetor A:`))
    B[i] = A[i] ** 3
}


alert("Vetor B (cubo de A):\n" + B.join("\n"))


let valor = Number(prompt("Digite um valor para pesquisar no vetor B:"))

let encontrado = false
let posicao = -1;

for (let i = 0; i < 30; i++) {
    if (B[i] === valor) {
        encontrado = true
        posicao = i
        break
    }
}

if (encontrado) {
    alert(`Valor encontrado no vetor B!\nPosição (índice): ${posicao}`)
} else {
    alert("Valor não encontrado no vetor B.")
}