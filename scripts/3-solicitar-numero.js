let promptNumero = "";
let numerosPares = [];

while (
  (promptNumero = parseInt(prompt("[Questão 3] Digite um numero maior que 0")))
) {
  if (promptNumero <= 0 || promptNumero > 2000) continue;

  for (let start = 1; start <= promptNumero; start++) {
    if (start % 2 == 0) numerosPares.push(start);
  }

  break;
}

let saidaNumerosPares = numerosPares.join();
alert(`Você digitou o número: ${promptNumero}\n
Números pares até o número digitado:\n
- [ ${saidaNumerosPares} ]\n
Quantidade de números pares: ${numerosPares.length}\n
Soma dos números pares: ${numerosPares.reduce(
  (soma, numero) => (soma += numero)
)}`);
