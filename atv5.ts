/* Exercício 2, lista 2: Fazer um programa para ler um número inteiro
 e dizer se este número é par ou ímpar.
 Nome: Sofia Martins de Souza */

let teclado = require (`prompt-sync`)();
let numero: number = 0;

numero = parseFloat(teclado(`Digite o número inteiro: `));

if (numero % 2 == 0){
    console.log(`Seu número é par.`);
} else if (numero % 2 != 0){
    console.log(`Seu número é ímpar.`);
}