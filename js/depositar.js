
const regresso = new URLSearchParams(location.search).get("regresso");
const regressoCompra = regresso && /^comprar_bilhete\.html\?id=[a-z0-9-]+(?:&[a-z]+=[a-z0-9-]*)*$/i.test(regresso) ? regresso : null;
if (regressoCompra) document.getElementById("voltar-deposito").href = regressoCompra;
const erroDeposito = document.getElementById("erro-deposito");

// Elementos HTML do depósito
const campoValor = document.getElementById(
    "valor-personalizado"
);

const campoMetodo = document.getElementById(
    "metodo-pagamento"
);

const botaoConfirmar = document.getElementById(
    "confirmar-deposito"
);

const botoesValor = document.querySelectorAll(
    ".botao-valor"
);

// SELECIONAR VALORES PREDEFINIDOS

botoesValor.forEach((botao) => {

    botao.addEventListener("click", () => {

        // Colocar o valor no campo personalizado
        campoValor.value = botao.dataset.valor;

        // Retirar seleção dos restantes botões
        botoesValor.forEach((outroBotao) => {
            outroBotao.classList.remove("selecionado");
        });

        // Destacar o botão escolhido
        botao.classList.add("selecionado");

    });

});

// ESCREVER VALOR PERSONALIZADO

campoValor.addEventListener("input", () => {

    // Retirar seleção dos valores predefinidos
    botoesValor.forEach((botao) => {
        botao.classList.remove("selecionado");
    });

});

// CONFIRMAR DEPÓSITO

botaoConfirmar.addEventListener("click", () => {

    erroDeposito.textContent = "";
    const valor = Math.round(Number(campoValor.value) * 100) / 100;

    const metodo = campoMetodo.value;


    // Verificar se o valor é válido
    if (!Number.isFinite(valor) || valor <= 0) {

        erroDeposito.textContent = "Introduz um valor válido, superior a zero.";

        return;

    }


    // Verificar se foi escolhido um método
    if (metodo === "") {

        erroDeposito.textContent = "Escolhe um método de pagamento.";

        return;

    }


    // Guardar o depósito em curso e ir para a página do método escolhido.
    // O saldo só é atualizado depois de o pagamento ser confirmado lá.
    sessionStorage.setItem(
        "depositoPendenteBanDy",
        JSON.stringify({
            valor: Math.round(valor * 100) / 100,
            metodo: metodo,
            regresso: regressoCompra,
            utilizador: obterUtilizador().id
        })
    );

    window.location.href = "metodo_pagamento.html";

});
