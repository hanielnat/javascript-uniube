let meses = [
  "Janeiro",
  "Fevereiro",
  "Março",
  "Abril",
  "Maio",
  "Junho",
  "Julho",
  "Agosto",
  "Setembro",
  "Outubro",
  "Novembro",
  "Dezembro",
];

while (
  (promptMes = parseInt(prompt("[Questão 2] Digite o número de um mês")))
) {
  if (promptMes <= 0 || promptMes >= 13) {
    alert(`Mês inexistente: ${promptMes}`);
    continue;
  }

  break;
}

alert(`O mês que você solicitou é: ${promptMes} - ${meses[promptMes - 1]}`);
