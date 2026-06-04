class Parquimetro {

  constructor(valor) {
    this.valor = valor;
  }

  calcular() {

    let tempo = 0;
    let troco = 0;

    if (this.valor < 1) {

      return {
        mensagem: "Valor insuficiente.",
        descricao: "O valor mínimo é R$ 1,00."
      };

    }

    if (this.valor >= 3) {

      tempo = 120;
      troco = this.valor - 3;

    } else if (this.valor >= 1.75) {

      tempo = 60;
      troco = this.valor - 1.75;

    } else {

      tempo = 30;
      troco = this.valor - 1;

    }

    return {
      mensagem: `${tempo} minutos liberados`,
      descricao: `Troco disponível: R$ ${troco.toFixed(2)}`
    };

  }

}

const botao = document.getElementById("calcular");

const resultado = document.getElementById("resultado");

botao.addEventListener("click", () => {

  const valor = Number(
    document.getElementById("valor").value
  );

  const parquimetro = new Parquimetro(valor);

  const retorno = parquimetro.calcular();

  resultado.innerHTML = `
  
    <h3>${retorno.mensagem}</h3>

    <p>${retorno.descricao}</p>

  `;

});