/* Exercício 1, lista 3: Escreva um programa que repita a leitura de uma senha 
até que ela seja válida. Para cada leitura de senha
incorreta informada, escrever a mensagem "Senha Invalida". 
Quando a senha for informada corretamente deve ser
impressa a mensagem "Acesso Permitido" e o algoritmo encerrado. 
Considere que a senha correta é o valor 2002. 
Nome: Sofia Martins de Souza */

let teclado = require(`prompt-sync`)();

let senha: number = 2002;

senha = parseFloat(teclado(`Digite a senha correta: `));

while (senha != 2002){
    console.log(`Senha Inválida`);
    senha = parseFloat(teclado(`Digite a senha correta: `));
} 
console.log(`Acesso permitido`);
