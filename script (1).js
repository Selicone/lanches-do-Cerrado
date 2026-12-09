// Elementos da página
const formulario = document.getElementById("form-pedido");
const resultado = document.getElementById("resultado");

// Itens: id do campo e preço em reais
const itens = [
  { campo: "qtd-lanche", preco: 18 },
  { campo: "qtd-pastel", preco: 10 },
  { campo: "qtd-suco", preco: 8 }
];

// Mostra a mensagem na página
function mostrar(mensagem, classe) {
  resultado.textContent = mensagem;
  resultado.className = classe;
}

// Evento: envio do formulário
formulario.addEventListener("submit", function (evento) {
  evento.preventDefault(); // impede a página de recarregar

  let total = 0;
  let quantidadeTotal = 0;

  // Repetição: percorre os três itens
  for (const item of itens) {
    const valor = document.getElementById(item.campo).value;
    const quantidade = Number(valor);

    // Validação: vazio, negativo, quebrado ou acima de 20
    if (valor === "" || !Number.isInteger(quantidade) || quantidade < 0 || quantidade > 20) {
      mostrar("Preencha todos os campos com números inteiros de 0 a 20.", "erro");
      return;
    }

    total += quantidade * item.preco;
    quantidadeTotal += quantidade;
  }

  if (quantidadeTotal === 0) {
    mostrar("Escolha pelo menos um item.", "erro");
    return;
  }

  const totalFormatado = total.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  mostrar("Total: " + totalFormatado + " (itens: " + quantidadeTotal + ")", "sucesso");
});

// Evento: botão Limpar apaga a mensagem
formulario.addEventListener("reset", function () {
  mostrar("", "");
});

// Se o usuário mudar uma quantidade, o total antigo é apagado
formulario.addEventListener("input", function () {
  mostrar("", "");
});
