/* Exercício 6, lista 4: Ler um número inteiro N e calcular todos os seus divisores.
Nome: Sofia Martins de Souza */

let teclado = require (`prompt-sync`)();
let n: number = parseFloat(teclado(`Digite seu número inteiro: `));

for (let x = 1; x <= n; x++){
    if (n % x == 0){
        console.log(x);
    }
    
}