/* Perfis de demonstração. Não existe autenticação real neste protótipo. */
const CHAVE_SESSAO_BANDY = "sessaoBanDyV2";
const PERFIS_DEMO = [
    { id: "demo-mariana", nome: "Mariana", email: "mariana@example.com" },
    { id: "demo-tiago", nome: "Tiago", email: "tiago@example.com" },
    { id: "demo-ana", nome: "Ana", email: "ana@example.com" },
    { id: "demo-miguel", nome: "Miguel", email: "miguel@example.com" },
    { id: "demo-rui", nome: "Rui", email: "rui@example.com" },
    { id: "demo-sofia", nome: "Sofia", email: "sofia@example.com" }
];

/* =================================
   ESTADO INICIAL DO TESTE (secção 5 do plano de avaliação)
   No início de cada sessão: login já feito (sessão da Mariana), ecrã inicial,
   nenhum festival associado, nenhuma conta conjunta e saldo inicial definido.
   Para alterar o ponto de partida, mudar apenas os valores desta lista.
================================= */
const ESTADO_INICIAL = {
    utilizador: "demo-mariana",                  // sessão já iniciada
    saldos: { "demo-mariana": 100 }              // € por perfil; os restantes começam a 0 €
};

// Saldo com que cada perfil começa
function saldoInicialDe(id) {
    return Number(ESTADO_INICIAL.saldos[id]) || 0;
}

// Apagar o estado guardado neste navegador e voltar ao ponto de partida do teste
function reporEstadoInicial() {
    Object.keys(localStorage)
        .filter(chave => chave.startsWith("BanDy_") || [
            "codigosBilhetesBanDy", "ultimoCodigoBilheteBanDy", "contasConjuntasBanDy"
        ].includes(chave))
        .forEach(chave => localStorage.removeItem(chave));
    sessionStorage.clear();
    sessionStorage.setItem(CHAVE_SESSAO_BANDY, ESTADO_INICIAL.utilizador);
}

function obterContasBanDy() {
    // Os perfis são fictícios; dados antigos de registo não são modificados.
    return PERFIS_DEMO;
}

function obterUtilizador() {
    const id = sessionStorage.getItem(CHAVE_SESSAO_BANDY);
    const conta = obterContasBanDy().find(c => c.id === id) || PERFIS_DEMO[0];
    sessionStorage.setItem(CHAVE_SESSAO_BANDY, conta.id);
    return conta;
}

function temSessao() { return Boolean(obterUtilizador()); }
function chaveDoUtilizador(chave) { return "BanDy_" + obterUtilizador().id + "_" + chave; }

// Mantém compatibilidade com as verificações das páginas existentes.
function mostrarBloqueioBanDy() { window.location.href = "perfil.html"; }

function trocarUtilizador(id) {
    if (!obterContasBanDy().some(c => c.id === id)) return;
    sessionStorage.setItem(CHAVE_SESSAO_BANDY, id);
    sessionStorage.removeItem("depositoPendenteBanDy");
    window.location.href = "inicio.html";
}
