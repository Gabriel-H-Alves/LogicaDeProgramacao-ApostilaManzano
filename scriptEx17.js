/*6) -  */

alert("===  ===")

let valor = Number(prompt("Digite um valor inteiro positivo (negativo para parar):"))

if (valor < 0) {
    alert("Nenhum valor positivo foi informado.")
} else {
    let maior = valor
    let menor = valor

    while (true) {
        valor = Number(prompt("Digite outro valor (negativo para parar):"))

        if (valor < 0) {
            break
        }

        if (valor > maior) {
            maior = valor
        }

        if (valor < menor) {
            menor = valor
        }
    }

    alert(`Maior valor: ${maior}\nMenor valor: ${menor}`)
}