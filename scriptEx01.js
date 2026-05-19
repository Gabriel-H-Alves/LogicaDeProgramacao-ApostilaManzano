/*1) - Elaborar um programa de computador que efetue a leitura de quatro valores inteiros (variáveis A, B, C e 
D). Ao final o programa deve apresentar o resultado do produto (variável P) do primeiro com o terceiro 
valor, e o resultado do produto (variável P) do primeiro com o terceiro valor, e o resultado da soma 
(variável S) do segundo com o quarto valor. */

alert("===leitura de quatro valores inteiros ===")

let valor1 = Number(prompt("Digite o primeiro valor"))
let valor2 = Number(prompt("Digite o Segundo valor"))
let valor3 = Number(prompt("Digite o Terceiro valor"))
let valor4 = Number(prompt("Digite o Quarto valor"))

let produtoP = valor1 * valor3
let produtoS = valor2 + valor4

alert(`Produto: ${produtoP}`)
alert(`Soma: ${somaS}`)