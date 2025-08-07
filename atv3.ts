/* Exercício 2, lista 1: Faça um programa para ler o valor do raio de um círculo, 
e depois mostrar o valor da área deste círculo com quatro
casas decimais conforme exemplos.
Nome: Sofia Martins de Souza
*/
let teclado = require (`prompt-sync`)();

let raio: number = 0;
const pi: number = 3.14159;

raio = parseFloat(teclado('Digite o valor do raio: '));
let area: number = (pi * (raio * raio));
console.log(`O valor da área do circulo é de ${area.toFixed(4)}.`);

// π = 3.14159
//Fórmula da área: area = π . raio2