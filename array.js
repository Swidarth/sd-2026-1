// Definição: Um array é uma estrutura de dados que permite armazenar múltiplos valores em uma única variável.
// Os elementos são acessados por índices, começando do zero. Por exemplo, o primeiro elemento está no índice 0.

// Bloco 1: Declaração e acesso a um array de números
// Aqui, criamos um array chamado 'numeros' com quatro elementos.
// Em seguida, acessamos e imprimimos o primeiro e o terceiro elementos.
let numeros = [10, 20, 30, 40];
console.log(numeros[0]); // Imprime 10
console.log(numeros[2]); // Imprime 30

// Bloco 2: Declaração de um array de strings (frutas)
// Criamos um array 'frutas' com quatro nomes de frutas.
let frutas = ["Mamão", "Melão", "Morango", "Maracujá"];

// Bloco 3: Modificação do array - adição e remoção de elementos
// Adicionamos "Goiaba" no início e "Uva" no final.
// Depois, removemos o último ("Uva") e o primeiro ("Goiaba").
// Por fim, removemos dois elementos a partir do índice 1 usando splice.
frutas.unshift("Goiaba"); // Adiciona no início
frutas.push("Uva"); // Adiciona no final
frutas.pop(); // Remove do final
frutas.shift(); // Remove do início
frutas.splice(1, 2); // Remove 2 elementos a partir do índice 1
console.log(frutas); // Imprime o array modificado

// Bloco 4: Uso do método forEach para percorrer o array
// forEach executa uma função para cada elemento, passando o valor e o índice.
frutas.forEach((fruta, index) => {
  console.log(`${index}: ${fruta}`);
});

// Bloco 5: Array misto - contendo diferentes tipos de dados
// Este array tem um número, uma string, um booleano, um objeto e outro array.
let misto = [42, "Texto", true, { nome: "Matheus" }, [1, 2, 3]];

// Bloco 6: Acesso ao último elemento do array
// Para acessar o último elemento, usamos frutas[frutas.length - 1].
console.log(frutas[frutas.length - 1]); // Imprime o último elemento

// Bloco 7: Loop for tradicional para percorrer o array
// Este loop usa um contador 'i' para acessar cada elemento pelo índice.
for (let i = 0; i < frutas.length; i++) {
  console.log(`Índice ${i}: para a fruta ${frutas[i]}`);
}

// Bloco 8: Loop for...of para percorrer os valores
// Este loop itera diretamente sobre os valores do array, sem precisar de índices.
for (let fruta of frutas) {
  console.log(fruta);
}

// Bloco 9: Loop for...in para percorrer os índices
// Este loop itera sobre os índices do array.
for (let indice in frutas) {
  console.log(`Índice ${indice}: para a fruta ${frutas[indice]}`);
}
