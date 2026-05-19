/*6) -  */

alert("===  ===")
let soma = 0
let contador = 0

while (true) {
    let valor = Number(prompt("Digite um valor (negativo para parar):"))

    if (valor < 0) {
        break
    }

    soma += valor
    contador++
}

if (contador === 0) {
    alert("Nenhum valor positivo foi informado.")
} else {
    let media = soma / contador

    alert(
        `Total da soma: ${soma}\n` +
        `Quantidade de valores: ${contador}\n` +
        `Média aritmética: ${media}`
    );
}