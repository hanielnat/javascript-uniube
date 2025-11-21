let promptNomes = "";
let nomes = [];

while (
  (promptNomes = prompt(
    "[Questão 4] Digite nomes (para sair digite 'sair' ou aperte enter)"
  ).split(" ")[0])
) {
  if (promptNomes == "sair") break;

  nomes.push(promptNomes);
}

alert(`Quantidade de nomes digitados: ${nomes.length}\n
Nomes na ordem que foram digitados:\n
- [ ${nomes} ]\n
Nomes na ordem alfabética:\n
- [ ${nomes.sort()} ]\n
Nomes em maiúsculo:\n
- [ ${nomes.join().toUpperCase()} ]`);
