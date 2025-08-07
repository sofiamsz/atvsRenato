/* Exercício 4, lista 4: Fazer um programa para ler um número N. Depois leia N pares de 
números e mostre a divisão do primeiro pelo
segundo. Se o denominador for igual a zero, mostrar a mensagem "divisao impossivel". */

let teclado = require (`prompt-sync`)();
let primeiro: number = 0;
let segundo: number = 0;
let terceiro: number = 0;

let n: number = parseFloat(teclado(`Digite o número: `));

 for (let x = 1; x <= n; x++) {
   primeiro = x; segundo = x * x; terceiro = x * x * x
    console.log(`${primeiro} ${segundo} ${terceiro}`);
   }

 

    