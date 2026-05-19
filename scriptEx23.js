/*6) -  */

alert("===  ===")

let nomes = []


for (let i = 0; i < 20; i++) {
    nomes[i] = prompt(`Digite o ${i + 1}º nome:`)
}


nomes.sort((a, b) => a.localeCompare(b))

alert("Nomes em ordem alfabética:\n" + nomes.join("\n"))


let pesquisa = prompt("Digite um nome para pesquisar:")

let indice = nomes.indexOf(pesquisa)

if (indice !== -1) {
    alert(`Nome encontrado!\nPosição (índice): ${indice}`)
} else {
    alert("Nome não encontrado no vetor.")
}