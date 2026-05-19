/*6) -  */

alert("===  ===")
let fib = [1, 1]
let resultado = "Série de Fibonacci (15 termos):\n1\n1\n"

for (let i = 2; i < 15; i++) {
    fib[i] = fib[i - 1] + fib[i - 2]
    resultado += fib[i] + "\n"
}

alert(resultado)