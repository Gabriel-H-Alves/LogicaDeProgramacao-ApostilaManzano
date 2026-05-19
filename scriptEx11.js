/*6) -  */

alert("===  ===")
let resultado = ""

for (let c = 10; c <= 100; c += 10) {
    let f = (9 * c + 160) / 5
    resultado += `${c}°C = ${f.toFixed(2)}°F\n`
}

alert(resultado)