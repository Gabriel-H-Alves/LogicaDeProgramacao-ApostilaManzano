/*6) -  */

alert("===  ===")

let dividendo = Number(prompt("Digite o dividendo:"))
let divisor = Number(prompt("Digite o divisor:"))

if (divisor === 0) {
    alert("Não é possível dividir por zero.")
} else {
    let quociente = 0
    let resto = dividendo

    while (resto >= divisor) {
        resto -= divisor
        quociente++
    }

    alert(`Quociente da divisão inteira: ${quociente}`)
}