/*6) -  */

alert("===  ===")

let A = []
let B = []

for (let i = 0; i < 15; i++) {
    A[i] = Number(prompt(`Digite o ${i + 1}º elemento do vetor A:`))
    B[i] = A[i] * A[i]
}

alert(
    "Vetor A:\n" + A.join("\n") +
    "\n\nVetor B (A²):\n" + B.join("\n")
)