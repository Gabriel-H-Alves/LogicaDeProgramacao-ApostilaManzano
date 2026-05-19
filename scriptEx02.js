/*1) - Em uma eleição sindical concorreram ao cargo de presidente três candidatos (A, B e C). Durante a 
apuração dos votos foram computados votos nulos e votos em branco, além dos votos válidos para 
cada candidato. Deve ser criado um programa de computador que efetue a leitura da quantidade de 
votos válidos para cada candidato, além de efetuar  também a leitura da quantidade de votos nulos e 
votos em branco. Ao final o programa deve apresentar o número total de eleitores, considerando votos 
válidos, nulos e em branco; o percentual correspondente de votos válidos em relação à quantidade de 
eleitores; o percentual correspondente de votos válidos do candidato A em relação à quantidade de 
eleitores; o percentual correspondente de votos válidos do candidato B em relação à quantidade de 
eleitores; o percentual correspondente de votos válidos do candidato C em relação à quantidade de 
eleitores; o percentual correspondente de votos nulos em relação à quantidade de eleitores; e por último 
o percentual correspondente de votos em branco em relação à quantidade de eleitores. */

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