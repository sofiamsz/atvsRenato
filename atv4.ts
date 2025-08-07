/* Exercício 1, lista 2: Fazer um programa para ler um número inteiro, 
e depois dizer se este número é negativo ou não. 
Nome: Sofia Martins de Souza */

let teclado = require (`prompt-sync`)();
let numero: number = 0;

numero = parseFloat(teclado(`Digite o número inteiro: `));

if (numero > 0){
    console.log(`Seu número é positivo.`);
} else if (numero < 0){
    console.log(`Seu número é negativo.`);
}

