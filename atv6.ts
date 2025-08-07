/* Exercício 3, lista 2: Leia 2 valores inteiros (A e B). 
Após, o programa deve mostrar uma mensagem "Sao Multiplos" ou "Nao sao
Multiplos", indicando se os valores lidos são múltiplos entre si. 
Atenção: os números devem poder ser digitados em ordem crescente ou decrescente.
 Nome: Sofia Martins de Souza */

 let teclado = require(`prompt-sync`)();
 let valorA: number = 0;
 let valorB: number = 0;

 valorA = parseFloat(teclado(`Digite o primeiro valor inteiro: `));
 valorB = parseFloat(teclado(`Digite o segundo valor inteiro: `));

if (valorA % valorB == 0){
    console.log(`Seus números são múltiplos.`);
} else {
    console.log(`Seus números não são múltiplos.`);
}
    


