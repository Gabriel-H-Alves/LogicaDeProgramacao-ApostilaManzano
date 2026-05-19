/*6) -  */

alert("===  ===")

let A = []
let B = []
let C = []


let i = 0
while (i < 12) {
    let valor = Number(prompt(`Digite o ${i + 1}º valor para A (divisível por 2 ou 3):`))

    if (valor % 2 === 0 || valor % 3 === 0) {
        A[i] = valor
        i++
    } else {
        alert("Valor inválido! Deve ser divisível por 2 ou 3.")
    }
}

let j = 0
while (j < 12) {
    let valor = Number(prompt(`Digite o ${j + 1}º valor para B (não pode ser múltiplo de 5):`))

    if (valor % 5 !== 0) {
        B[j] = valor
        j++
    } else {
        alert("Valor inválido! Não pode ser múltiplo de 5.")
    }
}

C = [...A, ...B]

alert(
    "Matriz A:\n" + A.join("\n") +
    "\n\nMatriz B:\n" + B.join("\n") +
    "\n\nMatriz C (A + B):\n" + C.join("\n")
)