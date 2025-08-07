/* Exercício 3, lista 1: Fazer um programa para ler quatro valores inteiros A, B, C e D. 
A seguir, calcule e mostre a diferença do produto
de A e B pelo produto de C e D segundo a fórmula: DIFERENCA = (A * B - C * D).
Nome: Sofia Martins de Souza
*/

let teclado = require (`prompt-sync`)();
let a: number = 0;
let b: number = 0;
let c: number = 0;
let d: number = 0;

a = parseFloat(teclado(`Digite o valor de A: `));
b = parseFloat(teclado(`Digite o valor de B: `));
c = parseFloat(teclado(`Digite o valor de C: `));
d = parseFloat(teclado(`Digite o valor de D: `));

let diferenca: number = ((a * b - c * d));
console.log(`A diferença dos números A, B, C e D é igual à ${diferenca}`);
