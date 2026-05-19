/*6) -  */

alert("===  ===")

let vetor = []

for (let i = 0; i < 10; i++) {
    vetor[i] = prompt(`Digite o ${i + 1}º elemento:`)
}

alert("Elementos do vetor:\n" + vetor.join("\n"))