// Mostrar o perfil da sessão de demonstração.
const utilizadorPerfil = obterUtilizador();
document.getElementById("perfil-utilizador").hidden = false;
document.getElementById("perfil-nome-destaque").textContent = utilizadorPerfil.nome;
document.getElementById("perfil-nome").textContent = utilizadorPerfil.nome;
document.getElementById("perfil-email").textContent = utilizadorPerfil.email;
document.getElementById("perfil-data").textContent = utilizadorPerfil.dataNascimento
    ? utilizadorPerfil.dataNascimento.split("-").reverse().join("/") : "Não indicado";
document.getElementById("perfil-genero").textContent = utilizadorPerfil.genero || "Não indicado";

const seletor = document.getElementById("utilizador-teste");
obterContasBanDy().forEach(conta => {
    const opcao = document.createElement("option");
    opcao.value = conta.id;
    opcao.textContent = conta.nome + " · " + conta.email;
    seletor.appendChild(opcao);
});
seletor.value = utilizadorPerfil.id;
document.getElementById("trocar-utilizador").addEventListener("click", () => trocarUtilizador(seletor.value));
document.getElementById("repor-estado").addEventListener("click", () => {
    if (!confirm("Repor o estado inicial? Apaga bilhetes, saldos, movimentos e contas conjuntas deste navegador.")) return;
    reporEstadoInicial();
    window.location.href = "inicio.html";
});
