/* Exercício 2, lista 3: Escreva um programa para ler as coordenadas (X,Y) de 
uma quantidade indeterminada de pontos no sistema
cartesiano. Para cada ponto escrever o quadrante a que ele pertence. 
O algoritmo será encerrado quando pelo menos uma de duas coordenadas 
for NULA (nesta situação sem escrever mensagem alguma). 
Nome: Sofia Martins de Souza */

let teclado = require(`prompt-sync`)();
let x: number = 0;
let y: number = 0;
let continua: boolean = true;

while (continua == true) {
    x = parseFloat(teclado(`Digite a coordenada X: `));
    y = parseFloat(teclado(`Digite a coordenada Y: `));
    if(Number.isNaN(x) || Number.isNaN(y)) {
        continua = false;
    }

    if (x > 0 && y > 0) {
        console.log(`Primeiro Quadrante`);
    } else if (x < 0 && y > 0) {
        console.log(`Segundo Quadrante`);
    } else if (x < 0 && y < 0) {
        console.log(`Terceiro quadrante`);
    } else if (x > 0 && y < 0) {
        console.log(`Quarto quadrante`);
    }

}




