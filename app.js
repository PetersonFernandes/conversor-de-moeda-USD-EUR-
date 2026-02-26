let amountConvert = document.querySelector(".amount-convert");
let coinSelect = document.querySelector(".coin-select");
let calculo = document.querySelector(".calculo");
let resultado = document.querySelector(".resultado");
let rate = document.querySelector(".exchange");

// setando os valores do dolar e euro.
const taxaDolar = 0.2;
const taxaEuro = 0.18;

calculo.addEventListener("click", () => {
  // criando variaveis dentro do evento de clicar
  let valorDigitado = Number(amountConvert.value);
  let coin = coinSelect.value;
  let finalResult = 0;

  // logica if, else  if
  // se coin que a moeda que o usuário gitiou for igual a USD o resultado final sera valorDigitado (Variavel) + a taxaDolar (Variavel) e se não for valorDigitado + taxaEuro
  if (coin === "USD") {
    finalResult = valorDigitado * taxaDolar;
  } else if (coin === "EUR") {
    finalResult = valorDigitado * taxaEuro;
  }
  resultado.textContent = `Result: $ ${finalResult.toFixed(2)}`;
  resultado.textContent = `Result:  € ${finalResult.toFixed(2)}`;

  // limpando a quantidade que dinheiro que o usuário digitou.
  amountConvert.value = "";

  // limpando a seleção de moeda que o usuário fez.
  coinSelect.value = "";

  // limpando a conversão após a ação de "click" do usuário
  rate.value = "";
});

coinSelect.addEventListener("change", () => {
  let moedaSelecionada = coinSelect.value;

  if (moedaSelecionada === "USD") {
    rate.value = taxaDolar;
  } else if (moedaSelecionada === "EUR") {
    rate.value = taxaEuro;
  }
});
