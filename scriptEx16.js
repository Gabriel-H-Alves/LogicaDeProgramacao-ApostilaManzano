/*6) -  */

alert("===  ===")

let areaTotal = 0

while (true) {
    let nome = prompt("Nome do cômodo:")
    let largura = Number(prompt(`Largura do(a) ${nome}:`))
    let comprimento = Number(prompt(`Comprimento do(a) ${nome}:`))

    let area = largura * comprimento
    areaTotal += area

    alert(`A área do(a) ${nome} é: ${area.toFixed(2)} m²`)

    let continuar = prompt("Deseja continuar calculando? (SIM / NAO)").toUpperCase()

    if (continuar === "NAO") {
        break
    }
}

alert(`Área total da residência: ${areaTotal.toFixed(2)} m²`)