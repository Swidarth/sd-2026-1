/* Variáveis em JavaScript são Case-Sensitive 
nome e NOME são variáveis diferentes.

*/

// String -> Número

let num1 = "35";
Number(num1); // saída número -> 35
let num = Number("42"); // saída número 42

let float = parseFloat("3.14"); // saída número 3.14
let inteiro = parseInt("10.5"); // saída número 10 (parte inteira)

// Número -> String

let str = String(100); // "100"
let str2 = (12).toString(); // "12"

// Boolean -> Número

console.log(Number(true)); // 1
console.log(Number(false)); // 0

// 10. LITERAIS EM JAVASCRIPT

let texto = "Isso é uma string";
console.log("String literal");
let template = ` Olá , ${nome}`;

let fruta = "maçã";
let frutas = ["Uva", "Mamão", "Laranja"];

let ligado = true;
let desligado = false;

let pessoa = {
  nome: "João",
  idade: 30,
  cidade: "São Paulo",
};
