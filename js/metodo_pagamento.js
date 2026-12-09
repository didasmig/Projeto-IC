
/* =================================
   PÁGINA DO MÉTODO DE PAGAMENTO
   (passo entre "Depositar" e o saldo ser atualizado)
================================= */

// Guardado por depositar.js antes de vir para esta página
const CHAVE_DEPOSITO_PENDENTE = "depositoPendenteBanDy";

const METODOS = ["MBWay", "PayPal", "Multibanco", "ApplePay"];

const NOMES_METODOS = {
    MBWay: "MB WAY",
    PayPal: "PayPal",
    Multibanco: "Multibanco",
    ApplePay: "Apple Pay"
};

let depositoPendente = null;
let emProcessamento = false;

function obterDepositoPendente() {
    try {
        const dados = JSON.parse(
            sessionStorage.getItem(CHAVE_DEPOSITO_PENDENTE)
        );

        if (
            dados &&
            Number.isFinite(dados.valor) &&
            dados.valor > 0 &&
            METODOS.includes(dados.metodo) && dados.utilizador === obterUtilizador()?.id
        ) {
            return dados;
        }

    } catch (erro) {
        // dados inválidos: voltar ao início do depósito
    }

    return null;
}

function formatarEuros(valor) {
    return Number(valor).toLocaleString("pt-PT", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    }) + " €";
}

// Gerar uma referência Multibanco (só se ainda não existir)
function referenciaMultibanco() {
    return "000 000 000"; // Referência fictícia, sem validade bancária.
}

/* =================================
   CONCLUIR O DEPÓSITO
================================= */

function concluirDeposito() {

    const saldoAtual = obterSaldo();
    const novoSaldo = Math.round((saldoAtual + depositoPendente.valor) * 100) / 100;

    atualizarSaldo(novoSaldo);

    guardarMovimento({
        tipo: "deposito",
        valor: depositoPendente.valor,
        metodo: depositoPendente.metodo
    });

    sessionStorage.removeItem(CHAVE_DEPOSITO_PENDENTE);

    document.getElementById("popup-deposito-valor").textContent =
        "+ " + formatarEuros(depositoPendente.valor);

    document.getElementById("popup-deposito-metodo").textContent =
        "Método: " + NOMES_METODOS[depositoPendente.metodo];

    document.getElementById("popup-deposito-saldo").textContent =
        "Novo saldo: " + formatarEuros(novoSaldo);

    document.getElementById("estado-processamento").textContent = "";
    document.getElementById("popup-deposito").hidden = false;
}

// Simular o tempo que o pagamento demora a ser confirmado
function processarPagamento(mensagem) {

    if (emProcessamento) {
        return;
    }

    emProcessamento = true;

    document.querySelectorAll("button").forEach((botao) => {
        botao.disabled = true;
    });

    document.getElementById("estado-processamento").textContent = mensagem;

    // Operação simulada: aplicar uma única vez, sem depender de uma app bancária.
    concluirDeposito();
}

/* =================================
   VALIDAR CADA MÉTODO
================================= */

const validadores = {

    MBWay() {
        const numero = document.getElementById("telemovel-mbway")
            .value.replace(/\s/g, "");

        if (!/^9[1236]\d{7}$/.test(numero)) {
            return { erro: "Número de telemóvel inválido (ex.: 912 345 678)." };
        }

        return { mensagem: "Pedido MB WAY simulado." };
    },

    PayPal() {
        const email = document.getElementById("email-paypal").value.trim();
        const palavraPasse = document.getElementById("palavra-passe-paypal").value;

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            return { erro: "Indica um email válido." };
        }

        if (!palavraPasse) {
            return { erro: "Introduz a palavra-passe." };
        }

        return { mensagem: "Autorização PayPal simulada." };
    },

    Multibanco() {
        return { mensagem: "Pagamento Multibanco simulado." };
    },

    ApplePay() {
        return { mensagem: "Autorização Apple Pay simulada." };
    }
};

/* =================================
   INICIAR
================================= */

document.addEventListener("DOMContentLoaded", () => {

    if (!temSessao()) {
        return;
    }

    depositoPendente = obterDepositoPendente();

    // Sem depósito em curso: voltar ao início do depósito
    if (!depositoPendente) {
        window.location.replace("depositar.html");
        return;
    }

    const metodo = depositoPendente.metodo;
    const regresso = depositoPendente.regresso;
    if (regresso && /^comprar_bilhete\.html\?id=[a-z0-9-]+(?:&[a-z]+=[a-z0-9-]*)*$/i.test(regresso)) {
        document.querySelectorAll('a[href="depositar.html"]').forEach(a => a.href = "depositar.html?regresso=" + encodeURIComponent(regresso));
        const link = document.getElementById("regresso-deposito");
        link.href = regresso;
        link.textContent = "Voltar à compra";
    }
    const confirmacao = document.getElementById("popup-confirmar-deposito");
    let mensagemPendente = "";
    function cancelar() { confirmacao.hidden = true; mensagemPendente = ""; }
    document.getElementById("cancelar-carregamento").addEventListener("click", cancelar);
    confirmacao.addEventListener("click", e => { if (e.target === confirmacao) cancelar(); });
    document.addEventListener("keydown", e => { if (e.key === "Escape" && !confirmacao.hidden) cancelar(); });
    document.getElementById("confirmar-carregamento").addEventListener("click", () => {
        if (!mensagemPendente || emProcessamento) return;
        confirmacao.hidden = true;
        processarPagamento(mensagemPendente);
    });

    document.getElementById("titulo-metodo").textContent =
        "Pagar com " + NOMES_METODOS[metodo];

    document.getElementById("resumo-valor").textContent =
        formatarEuros(depositoPendente.valor);

    if (metodo === "Multibanco") {
        document.getElementById("mb-entidade").textContent = "00000";
        document.getElementById("mb-referencia").textContent = referenciaMultibanco();
        document.getElementById("mb-montante").textContent =
            formatarEuros(depositoPendente.valor);
    }

    // Mostrar só o ecrã do método escolhido
    const formulario = document.querySelector(`[data-ecra="${metodo}"]`);

    formulario.hidden = false;

    formulario.addEventListener("submit", (evento) => {

        evento.preventDefault();

        const resultado = validadores[metodo]();
        const erro = formulario.querySelector(".mensagem-conta");

        if (resultado.erro) {
            erro.textContent = resultado.erro;
            return;
        }

        erro.textContent = "";
        mensagemPendente = resultado.mensagem;
        document.getElementById("texto-confirmar-deposito").textContent = "Carregar " + formatarEuros(depositoPendente.valor) + " na carteira pessoal por " + NOMES_METODOS[metodo] + "?";
        confirmacao.hidden = false;
        document.getElementById("cancelar-carregamento").focus();
    });
});
