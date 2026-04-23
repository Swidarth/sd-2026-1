// Definição: Um Map é uma coleção de pares chave-valor em JavaScript.
// Ao contrário de um objeto comum, um Map permite qualquer tipo de valor como chave,
// mantém a ordem de inserção e oferece métodos para gerenciar itens de forma explícita.

// Bloco 1: Criação do Map
// Aqui criamos um Map vazio chamado 'mapa'.
let mapa = new Map();

// Bloco 2: Adição de pares chave-valor
// O método set() insere ou atualiza uma entrada no Map.
mapa.set("nome", "Matheus");
mapa.set("idade", 27);
mapa.set(false, "Chave Booleana");

// Bloco 3: Leitura de valores pelo nome da chave
// O método get() retorna o valor associado à chave fornecida.
console.log(mapa.get("nome")); // Imprime "Matheus"

// Bloco 4: Verificação de existência de uma chave
// O método has() retorna true se a chave existir no Map.
console.log(mapa.has(true)); // false, porque a chave true não foi adicionada

// Bloco 5: Iteração com forEach
// forEach executa uma função para cada entrada do Map.
// O primeiro argumento é o valor, o segundo argumento é a chave.
mapa.forEach((valor, chave) => {
  console.log(`${chave}: ${valor}`);
});

// Bloco 6: Uso de has() antes de acessar
// Testa se a chave false existe antes de ler seu valor.
if (mapa.has(false)) {
  console.log(mapa.get(false));
}

// Bloco 7: Iteração com for...of usando desestruturação
// Para cada entrada do Map, obtemos a chave e o valor.
for (const [chave, valor] of mapa) {
  if (valor == "f") {
    console.log(chave, valor);
    break; // Interrompe o loop se encontrar o valor desejado
  }
}

// Bloco 8: Tamanho do Map
// size retorna o número de pares chave-valor armazenados.
console.log(mapa.size);

// Bloco 9: Remoção e limpeza do Map
// delete() remove a entrada associada à chave especificada.
// clear() remove todas as entradas do Map.
mapa.delete(false);
mapa.clear();

console.log(mapa); // Imprime o Map vazio
