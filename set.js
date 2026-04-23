// Definição: Um Set é uma coleção de valores únicos em JavaScript.
// Ele não permite valores duplicados e não mantém índices numéricos como arrays.
// O foco é verificar presença e armazenar valores únicos de forma eficiente.

// Bloco 1: Criação de um Set
// new Set() aceita um iterável, como um array, e cria uma coleção de valores únicos.
// Aqui, o valor 6 aparece duas vezes no array de entrada, mas no Set ele aparece apenas uma vez.
let conj = new Set([1, 2, 3, 4, 6, 6]);

// Bloco 2: Exibindo o conteúdo do Set
// Quando imprimimos o Set, ele mostra apenas os valores únicos armazenados.
console.log(conj); // Imprime Set { 1, 2, 3, 4, 6 }

// Bloco 3: Adição de valores ao Set
// O método add() insere um novo valor.
// Se o valor já existir, o Set não altera seu conteúdo.
conj.add(7); // Adiciona 7 ao Set
conj.add(2); // Não adiciona 2 novamente, pois o valor já existe

// Bloco 4: Remoção de valores do Set
// delete() remove um valor específico, se ele estiver presente.
conj.delete(3); // Remove o número 3 do Set

// Bloco 5: Iteração sobre o Set
// forEach() executa uma função para cada valor do Set.
// A ordem de iteração é a ordem de inserção dos elementos.
conj.forEach((valor) => console.log(valor));

// Bloco 6: Verificação de existência
// has() retorna true se o valor estiver presente no Set.
console.log(conj.has(2)); // true

// Bloco 7: Limpeza do Set
// clear() remove todos os valores, deixando o Set vazio.
conj.clear(); // Remove todos os elementos do Set
