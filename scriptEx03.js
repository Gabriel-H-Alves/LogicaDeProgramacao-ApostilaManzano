/*1) -  */

alert("=== Eleição ===")

let votosA = Number(prompt("Digite os votos do candidato A"))
let votosB = Number(prompt("Digite os votos do candidato B"))
let votosC = Number(prompt("Digite os votos do candidato C"))
let votosBranco = Number(prompt("Votos Brancos"))
let votosNulos = Number(prompt("Votos Nulos"))

let votosValidos = votosA + votosB + votosC

let totalEleitores = votosValidos + votosNulos + votosBranco

let percentualA = ( votosA / totalEleitores ) * 100
let percentualB = ( votosB / totalEleitores ) * 100
let percentualC = ( votosC / totalEleitores ) * 100
let percentualBranco = ( votosBranco / totalEleitores ) * 100
let percentualNulos = ( votosNulos / totalEleitores ) * 100

let percentualValidos = ( votosValidos / totalEleitores ) * 100

alert(
`===== RESULTADO DA ELEIÇÃO =====

Total de eleitores: ${totalEleitores}

Percentual de votos válidos: ${percentualValidos.toFixed(2)}%

Percentual candidato A: ${percentualA.toFixed(2)}%
Percentual candidato B: ${percentualB.toFixed(2)}%
Percentual candidato C: ${percentualC.toFixed(2)}%

Percentual votos nulos: ${percentualNulos.toFixed(2)}%
Percentual votos brancos: ${percentualBranco.toFixed(2)}%
`
)