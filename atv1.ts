/* Exercício 1, lista 1: Faça um programa para ler dois valores inteiros, 
e depois mostrar na tela a soma desses números com uma
mensagem explicativa, conforme exemplos.
Nome: Sofia Martins de Souza
*/

let teclado = require(`prompt-sync`)();
let valorUm: number = 0;
let valorDois: number = 0;

valorUm = parseFloat(teclado(`Digite o primeiro valor inteiro: `));
valorDois = parseFloat(teclado(`Digite o segundo valor inteiro: `));

let soma: number = (valorUm + valorDois);
console.log(`A soma do ${valorUm} + ${valorDois} é igual à ${soma}.`);
