/*6) -  */

alert("===  ===")

let A = []
let B = []

for (let i = 0; i < 8; i++) {
    A[i] = Number(prompt(`Digite o ${i + 1}º elemento do vetor A:`))
    B[i] = A[i] * 3
}

alert("Vetor B (A * 3):\n" + B.join("\n"))