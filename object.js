let pessoa = {
  nome: "Matheus",
  idade: 27,
  profissao: "Desenvolvedor",
  endereco: {
    rua: "Rua Caviuna",
    numero: 72,
  },
};

// console.log(pessoa.nome);
// console.log(pessoa["idade"]);
// console.log(pessoa.endereco.rua);

for (let chave in pessoa) {
  console.log(`${chave}: ${pessoa[chave]}`);
}

console.log(Object.entries(pessoa));
