# BANDyApp — Projeto IC, grupo 11

IC-TP11-PL12-G11 · Faculdade de Ciências da Universidade de Lisboa · 2026/2027

Projeto realizado por Diogo Madureira (65935), Ricardo Reimão (62207), Rodrigo Duarte (60354), Tomás Carvalho (64296) e Vicente Silva (63642).

## Executar o protótipo

A aplicação é um site estático: HTML, CSS e JavaScript, sem instalação de pacotes, servidor próprio ou base de dados. O ficheiro `index.html` abre `inicio.html`.

Para disponibilizar a aplicação online, usar **GitHub Pages**:

1. Fazer `git pull origin main` no repositório do grupo e criar um branch para as correções (`git checkout -b correcoes-pf2`).
2. Copiar os ficheiros desta versão para a raiz do repositório, mantendo as pastas `css`, `js` e `imagens`. Se outros colegas tiverem feito alterações entretanto, rever as diferenças em vez de substituir diretamente os ficheiros.
3. Executar `git add .`, `git commit -m "Corrige problemas da avaliação heurística"` e `git push -u origin correcoes-pf2`.
4. Criar um Pull Request para `main` e pedir revisão aos colegas. Após o merge, em Settings → Pages, escolher Deploy from a branch, `main` e `/ (root)`. Guardar.
5. Abrir o endereço indicado pelo GitHub Pages (normalmente `https://<utilizador>.github.io/<repositorio>/`).

Em todos os casos, usar caminhos relativos como `css/styles.css` e `js/festival.js`. Não é necessária a extensão Live Server. Abrir HTML diretamente pelo explorador de ficheiros não é recomendado: o comportamento do armazenamento entre páginas não é garantido em endereços `file://`.

### Estado inicial dos testes com utilizadores

- Cada sessão começa com o login já feito (Mariana), no ecrã inicial, sem festivais associados, sem conta conjunta e com 100 € na carteira.
- Antes de cada participante, o observador abre `index.html` (ou usa o botão "Repor estado inicial do teste" em Perfil, fora da moldura da aplicação). Isto apaga o estado guardado no navegador e volta ao ponto de partida. Recarregar uma página normal não repõe o estado.
- O código `AXR3MVB` está disponível para associar (NOS Alive, bilhete diário de 29 de agosto), para a tarefa 2.

### Dados de teste

- A aplicação abre com a sessão fictícia de Mariana. Em Perfil, fora da moldura da aplicação, existe um seletor para simular outro utilizador. Estão disponíveis Mariana, Tiago, Ana, Miguel, Rui e Sofia. A Mariana inicia com 100 € e os restantes perfis com 0 €; cada perfil mantém os seus próprios dados (valores definidos em `ESTADO_INICIAL`, em `js/autenticacao.js`).
- Os emails de teste seguem o formato `nome@example.com` (por exemplo, `sofia@example.com`). Não há registo, palavras-passe da BANDyApp nem autenticação real. Os antigos dados locais de registo não são modificados, mas os perfis antigos não fazem parte desta demonstração.
- Para carregar saldo, usar Carteira → Depositar. O número de teste MB WAY é `912345678`. Todos os pagamentos são simulados; não utilizar dados bancários reais.
- Para associar um bilhete externo de demonstração, usar Adicionar festival → Já tenho bilhete. Exemplos: `PS4DEMO` (Primavera Sound, 4 de junho), `PS5DEMO` (5 de junho), `SBPASSEDEMO` (passe Super Bock Super Rock). O padrão é iniciais do festival + dia + DEMO, ou iniciais + PASSEDEMO.
- Os bilhetes comprados têm códigos próprios. Se forem removidos da lista, podem ser reassociados ao mesmo perfil pelo código. Não são cancelados nem reembolsados.
- Os cartazes e horários são fictícios, para demonstrar as funcionalidades do projeto. Não correspondem à programação oficial dos festivais.
- `localStorage` guarda os bilhetes, os saldos e os movimentos no navegador; `sessionStorage` guarda o perfil em utilização e o carregamento em curso. O estado é partilhado entre as páginas do mesmo site, não entre dispositivos ou navegadores. Para reiniciar a demonstração, limpar os dados do site (apaga o estado local).
- Os recursos originais de mapas (OpenStreetMap), geração/leitura de QR (bibliotecas CDN) e ícones Font Awesome continuam a usar a Internet. Se as bibliotecas QR não estiverem disponíveis, é possível utilizar o código textual. Não existe integração bancária ou validação de bilhetes reais.

## Correções do relatório consolidado

| Nº | Alteração | Ficheiros principais |
|---|---|---|
| 1 | O botão Comprar continua disponível depois da primeira compra; cada bilhete guarda a data escolhida e um código próprio. | `js/festival.js`, `js/comprar_bilhete.js` |
| 2 | O depósito na conta conjunta apresenta o valor e a conta de destino antes de debitar o saldo pessoal. | `conta_conjunta.html`, `js/conta_conjunta.js` |
| 3 | Cada cartão de bilhete tem uma opção de remoção individual, com confirmação. | `js/festival.js`, `festival.html` |
| 4 | Remover da lista não significa cancelar a compra. O código conserva o festival, o tipo, o dia e o titular, permitindo reassociação. | `js/festival.js`, `js/festivais.js` |
| 5 | Associar um código válido guarda todos os dados necessários e mostra o bilhete na lista; códigos desconhecidos ou duplicados são rejeitados. | `js/adicionar_bilhete.js`, `js/festivais.js` |
| 6 | O carregamento MB WAY, tal como os restantes métodos, exige confirmação com o valor e o destino; cancelar não altera o saldo. | `metodo_pagamento.html`, `js/metodo_pagamento.js` |
| 7 | Os avisos e erros do depósito são apresentados dentro da aplicação, sem `alert()` do navegador. | `depositar.html`, `js/depositar.js`, `js/inicio.js` |
| 8 | O botão Voltar na página de festival regressa à lista de origem (início ou catálogo). Ver bilhete após compra regressa à lista de bilhetes na página inicial. | `js/festival.js`, `js/comprar_bilhete.js`, `js/inicio.js` |
| 9 | Carregar saldo durante uma compra mantém o festival, o tipo, o dia e a quantidade, e permite voltar à compra. | `js/comprar_bilhete.js`, `js/depositar.js`, `js/metodo_pagamento.js` |
| 10 | A confirmação de compra inclui Ver bilhete e Voltar ao início, sem desaparecer automaticamente. | `comprar_bilhete.html`, `js/comprar_bilhete.js` |
| 11 | O botão Voltar foi removido do início. O perfil regressa explicitamente ao início. | `inicio.html`, `perfil.html`, `js/inicio.js` |
| 12 | Os cartões de festivais futuros abrem o respetivo festival. Quando não existem festivais, é apresentada uma mensagem em vez de um cartão sem ação. | `js/inicio.js`, `inicio.html` |
| 13 | Redução do símbolo NFC e do espaçamento da página de pagamento. | `css/positions.css`, `css/styles.css` |

## Ajustes relacionados com o enunciado e os cenários do grupo 11

- Perfis de teste com sessão iniciada e troca de utilizador fora da interface, sem exigir registo.
- Cartaz, dias, horários e palcos disponíveis antes de comprar; oito festivais existentes mantidos. O período de MEO Sudoeste foi reduzido de seis para cinco dias, para respeitar o limite do enunciado (dados de demonstração).
- O pagamento rápido permite selecionar um produto e utiliza um preço fixo. O saldo é debitado apenas se existirem fundos suficientes, e os movimentos apresentados são os efetivamente realizados.
- Conta conjunta: o outro titular recebe um convite que pode aceitar ou recusar. Isto permite simular o cenário do Rui e da filha, sem serviços externos.

## Testes manuais para o grupo

1. **Mariana:** adicionar festival → consultar cartaz → comprar um bilhete diário → escolher dia e quantidade → confirmar → ver bilhete.
2. Comprar outro bilhete para outro dia do mesmo festival; remover apenas um bilhete, cancelar uma remoção, e reassociar pelo código. Confirmar que o saldo não aumenta quando o bilhete sai da lista.
3. **Tiago:** associar um dos códigos externos de teste. Confirmar que o festival aparece no início. Tentar associar o mesmo código e um código inválido. Adicionar outro festival e verificar o cartão futuro e o botão Voltar.
4. Tentar comprar sem saldo, carregar por MB WAY e regressar à compra. Verificar que a seleção anterior foi preservada. Testar cancelar e confirmar o carregamento; confirmar que o saldo só muda após confirmação.
5. **Ana:** carregar saldo, simular um pagamento (por exemplo, comida) e transferir crédito para Miguel. Verificar o histórico e o saldo de ambos os perfis. Tentar pagar um valor superior ao saldo.
6. **Rui:** carregar 50 €, criar a conta conjunta com `sofia@example.com`, mudar para Sofia e aceitar o convite. Voltar ao Rui e depositar 20 € na conta conjunta; cancelar primeiro e confirmar depois. Verificar os saldos e movimentos nos dois perfis.
7. Abrir a página de pagamento rápido e verificar que QR e NFC estão visíveis no ecrã; testar a leitura de um QR de bilhete com a ligação à Internet disponível.

## Verificação efetuada nesta revisão

- Sintaxe dos ficheiros JavaScript verificada com `node --check`.
- Testes dos fluxos acima (exceto leitura/geração de QR com CDN e mapas) efetuados com Chromium em DOM carregado em memória e armazenamento simulado. O ambiente não permite navegação HTTP/HTTPS, incluindo localhost. Verificaram-se as ações, o estado e os destinos dos links; isto não substitui a confirmação de navegação real no GitHub Pages.
- Não foi efetuado push para o repositório remoto, porque o ZIP não inclui acesso ao repositório. É necessário publicar e testar no endereço real antes da entrega.
