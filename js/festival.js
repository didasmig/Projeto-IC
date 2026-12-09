/* =================================
   PÁGINA DO FESTIVAL
   mostra as informações do festival escolhido (?id=...)
================================= */

document.addEventListener("DOMContentLoaded", () => {

    const festival = obterFestivalDoEndereco();

    if (!festival) {
        document.getElementById("festival-inexistente").hidden = false;
        return;
    }

    document.title = "BanDy - " + festival.nome;

    document.getElementById("festival-nome").textContent = festival.nome;
    document.getElementById("festival-iniciais").textContent = festival.iniciais;
    document.getElementById("festival-cartaz-nome").textContent = festival.nome;
    document.getElementById("festival-cartaz").setAttribute("aria-label", "Cartaz de " + festival.nome);
    document.getElementById("festival-datas").textContent = festival.datas;
    document.getElementById("festival-local").textContent = festival.local;

    const programacao = document.getElementById("programacao-festival");
    const artistas = ["Maré Azul", "Luz do Norte", "Som do Sul", "Ponto de Encontro", "Onda Nova"];
    festival.dias.forEach((dia, indice) => {
        const item = document.createElement("li");
        const titulo = document.createElement("strong");
        titulo.textContent = dia.rotulo;
        const concertos = document.createElement("p");
        concertos.textContent = "18:00 · Palco 2 · " + artistas[indice % artistas.length] +
            " / 21:00 · Palco principal · " + artistas[(indice + 2) % artistas.length];
        item.append(titulo, concertos);
        programacao.appendChild(item);
    });

    // Mapa (OpenStreetMap) centrado no local do festival
    const margem = 0.012;
    const caixa = [
        festival.longitude - margem * 1.6,
        festival.latitude - margem,
        festival.longitude + margem * 1.6,
        festival.latitude + margem
    ].join(",");

    document.getElementById("festival-mapa").src =
        "https://www.openstreetmap.org/export/embed.html?bbox=" + caixa +
        "&layer=mapnik&marker=" + festival.latitude + "," + festival.longitude;

    document.getElementById("festival-mapa-ligacao").href =
        "https://www.openstreetmap.org/?mlat=" + festival.latitude +
        "&mlon=" + festival.longitude +
        "#map=15/" + festival.latitude + "/" + festival.longitude;

    const origem = new URLSearchParams(location.search).get("origem") === "inicio" ? "inicio" : "catalogo";
    document.getElementById("voltar-lista-festivais").href = origem === "inicio" ? "inicio.html" : "adicionar_festival.html";

    // Botão comprar bilhete
    document.getElementById("botao-comprar-bilhete").href =
        "comprar_bilhete.html?id=" + encodeURIComponent(festival.id) + "&origem=" + origem;

    document.getElementById("conteudo-festival").hidden = false;

    mostrarBilhetes(festival);
    configurarRemocao(festival);
    if (location.hash === "#bilhetes-festival") {
        document.getElementById("bilhetes-festival").scrollIntoView();
    }
});

/* =================================
   BILHETES DO FESTIVAL
   se já tens bilhete, vês o bilhete em vez do botão de compra
================================= */

// Gerar o endereço da imagem do QR (tamanho = pixéis por módulo)
function gerarQrUrl(texto, tamanho, margem) {

    if (typeof qrcode !== "function") {
        return null;
    }

    try {
        const qr = qrcode(0, "M");
        qr.addData(texto);
        qr.make();
        return qr.createDataURL(tamanho, margem);

    } catch (erro) {
        return null;
    }
}

// Criar a imagem do código QR (se a biblioteca estiver carregada)
function criarImagemQr(texto) {

    const endereco = gerarQrUrl(texto, 4, 2);

    if (!endereco) {
        return null;
    }

    try {
        const imagem = document.createElement("img");
        imagem.src = endereco;
        imagem.alt = "Código QR do bilhete " + texto;
        imagem.classList.add("qr-bilhete");

        return imagem;

    } catch (erro) {
        return null;
    }
}

/* =================================
   ZOOM DO QR
================================= */

function fecharZoomQr() {
    document.getElementById("popup-zoom-qr").hidden = true;
}

function abrirZoomQr(codigo) {

    const endereco = gerarQrUrl(codigo, 10, 4);

    if (!endereco) {
        return;
    }

    const imagem = document.getElementById("zoom-qr-imagem");
    imagem.src = endereco;
    imagem.alt = "Código QR do bilhete " + codigo;

    document.getElementById("zoom-qr-codigo").textContent = "Código: " + codigo;

    document.getElementById("popup-zoom-qr").hidden = false;
    document.getElementById("zoom-qr-fechar").focus();
}

document.addEventListener("DOMContentLoaded", () => {

    const popup = document.getElementById("popup-zoom-qr");

    document.getElementById("zoom-qr-fechar").addEventListener("click", fecharZoomQr);

    popup.addEventListener("click", (e) => {
        if (e.target === popup) {
            fecharZoomQr();
        }
    });

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && !popup.hidden) {
            fecharZoomQr();
        }
    });
});

function criarCartaoBilhete(bilhete, festival, numero) {

    const cartao = document.createElement("article");
    cartao.classList.add("cartao-bilhete");

    const imagem = criarImagemQr(bilhete.codigo);

    if (imagem) {

        const contentor = document.createElement("div");
        contentor.classList.add("qr-contentor");
        contentor.appendChild(imagem);

        // Botão para ampliar o QR
        const botaoZoom = document.createElement("button");
        botaoZoom.type = "button";
        botaoZoom.classList.add("botao-zoom-qr");
        botaoZoom.setAttribute("aria-label", "Ampliar código QR");
        const iconeZoom = document.createElement("i");
        iconeZoom.className = "fa-solid fa-magnifying-glass-plus";
        botaoZoom.appendChild(iconeZoom);
        botaoZoom.addEventListener("click", () => abrirZoomQr(bilhete.codigo));

        contentor.appendChild(botaoZoom);
        cartao.appendChild(contentor);
    }

    const texto = document.createElement("div");
    texto.classList.add("texto-bilhete");

    const tipo = festival.bilhetes.find((item) => item.id === bilhete.tipo);

    const nome = document.createElement("strong");
    nome.textContent = tipo ? tipo.nome : "Bilhete";

    const dia = document.createElement("span");

    const diaEscolhido = festival.dias.find((item) => item.id === bilhete.dia);

    dia.textContent = diaEscolhido
        ? "Dia: " + diaEscolhido.rotulo
        : "Todos os dias · " + festival.datas;

    const codigo = document.createElement("small");
    codigo.textContent = "Código: " + bilhete.codigo;

    const remover = document.createElement("button");
    remover.type = "button";
    remover.className = "botao-remover-bilhete";
    remover.textContent = "Remover da minha lista";
    remover.addEventListener("click", () => pedirRemocao(festival, bilhete));
    texto.append(nome, dia, codigo, remover);
    if (!imagem) {
        const aviso = document.createElement("small");
        aviso.textContent = "QR indisponível. Usa o código do bilhete.";
        texto.appendChild(aviso);
    }
    cartao.appendChild(texto);

    return cartao;
}

function mostrarBilhetes(festival) {

    const bilhetes = lerBilhetesDaConta()
        .filter((bilhete) => bilhete.festival === festival.id);

    document.getElementById("bilhetes-festival").hidden = bilhetes.length === 0;

    const lista = document.getElementById("lista-bilhetes");

    lista.textContent = "";

    bilhetes.forEach((bilhete, indice) => {
        lista.appendChild(criarCartaoBilhete(bilhete, festival, indice + 1));
    });

    atualizarInfoBilhetes(festival);
}

/* =================================
   REMOVER FESTIVAL
   (só quando já existem bilhetes deste festival na conta)
================================= */

// Ler a lista de bilhetes da conta atual
function lerBilhetesDaConta() {

    const chave = chaveDoUtilizador("bilhetesBanDy");

    if (!chave) {
        return [];
    }

    try {
        const lista = JSON.parse(localStorage.getItem(chave) || "[]");
        return Array.isArray(lista) ? lista : [];
    } catch (erro) {
        return [];
    }
}

// Remover da lista não cancela o bilhete nem altera o saldo.
let codigoARemover = null;

function atualizarInfoBilhetes(festival) {
    const quantidade = lerBilhetesDaConta().filter(b => b.festival === festival.id).length;
    const info = document.getElementById("info-bilhetes");
    info.textContent = "Tens " + quantidade + (quantidade === 1 ? " bilhete" : " bilhetes") + " para este festival.";
    info.hidden = quantidade === 0;
    document.getElementById("botao-remover-festival").hidden = quantidade === 0;
    document.getElementById("botao-comprar-bilhete").textContent = quantidade ? "Comprar outro bilhete" : "Comprar bilhete";
}

function pedirRemocao(festival, bilhete = null) {
    codigoARemover = bilhete ? bilhete.codigo : null;
    document.getElementById("remover-titulo").textContent = bilhete ? "Remover bilhete da lista" : "Remover festival da lista";
    document.getElementById("remover-texto").textContent =
        (bilhete ? "O bilhete " + bilhete.codigo : "Todos os bilhetes de " + festival.nome) +
        " sairão da tua lista. A compra não é cancelada, não há reembolso e podes voltar a associar o código.";
    document.getElementById("popup-remover-festival").hidden = false;
    document.getElementById("remover-cancelar").focus();
}

function configurarRemocao(festival) {
    const popup = document.getElementById("popup-remover-festival");
    function fechar() { popup.hidden = true; codigoARemover = null; }
    document.getElementById("botao-remover-festival").addEventListener("click", () => pedirRemocao(festival));
    document.getElementById("remover-cancelar").addEventListener("click", fechar);
    popup.addEventListener("click", e => { if (e.target === popup) fechar(); });
    document.addEventListener("keydown", e => { if (e.key === "Escape" && !popup.hidden) fechar(); });
    document.getElementById("remover-confirmar").addEventListener("click", () => {
        const chave = chaveDoUtilizador("bilhetesBanDy");
        if (!chave) return;
        const lista = lerBilhetesDaConta();
        const remover = lista.filter(b => b.festival === festival.id && (!codigoARemover || b.codigo === codigoARemover));
        remover.forEach(registarCodigoBilhete);
        const restantes = lista.filter(b => !remover.includes(b));
        localStorage.setItem(chave, JSON.stringify(restantes));
        fechar();
        mostrarBilhetes(festival);
        document.getElementById("estado-remocao").textContent = remover.length === 1
            ? "Bilhete removido da lista. Continua válido."
            : "Bilhetes removidos da lista. Continuam válidos.";
    });
}
