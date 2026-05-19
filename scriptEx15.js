/*6) -  */

alert("===  ===")
function fatorial(n) {
    let fat = 1
    for (let i = 2; i <= n; i++) {
        fat *= i
    }
    return fat;
}

let resultado = ""

for (let i = 1; i <= 10; i++) {
    if (i % 2 !== 0) {
        resultado += `${i}! = ${fatorial(i)}\n`
    }
}

alert(resultado)