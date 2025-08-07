/* Exercício 1, lista 4: Leia um valor inteiro X (1 <= X <= 1000). Em seguida mostre os 
ímpares de 1 até X, um valor por linha, inclusive o
X, se for o caso. 
Nome: Sofia Martins de Souza */

let teclado = require(`prompt-sync`)();

let num: number = parseFloat(teclado(`Digite a opção desejada: `));
if (num <= 1000){
    for (let x = 1; x <= num; x++){
    if (x % 2 !== 0){
        console.log(x);
    }
}

}else {
    console.log(`Número maior que 1000. Tente novamente.`);
}

