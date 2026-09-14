# Notas de automacao do Easy Apply

Levantado na marra durante a sessao de 14/09/2026. O modal do LinkedIn e
hostil a automacao de varias formas nao obvias.

## 1. O modal roda num iframe opaco

`document.querySelector('[role="dialog"]')` retorna `null` mesmo com o modal
visivel. A arvore de acessibilidade tambem nao o enxerga — `find` e
`read_page` nao acham nada dentro dele.

Consequencia: **nada dentro do modal pode ser dirigido por DOM ou por
referencia de elemento.** So sobra coordenada, teclado e screenshot.

## 2. O rodape do modal fica cortado

O iframe ocupa a viewport inteira; o modal e centralizado dentro dele e,
quando o conteudo e alto, o rodape (`Avancar` / `Revisar` / `Enviar
candidatura`) cai abaixo da area visivel. Clicar no pedaco azul que aparece
nao funciona: o clique atravessa para o backdrop e abre o dialogo
"Salvar esta candidatura?".

Nao adianta:
- `resize_window` (janela maximizada ignora)
- `document.documentElement.style.zoom` (o iframe nao reflui)
- rolar com a roda sobre o conteudo (o rodape nao faz parte do scroll)

### O que funciona

**a) Arrastar a barra de rolagem do modal.** Fica em torno de `x=1140`.
Arrastos sucessivos `(1140, y) -> (1140, 665)` revelam o rodape em modais de
altura media.

**b) Truque do foco (mais confiavel).** Clique numa area vazia dentro do
modal e mande `shift+Tab` duas vezes: o primeiro leva ao botao de fechar
(primeiro elemento focavel), o segundo da a volta para o ultimo — o botao
primario. Depois `Return`.

O foco nem sempre fica preso no modal: em alguns passos o `shift+Tab` escapa
para a pagina atras (cai no seletor de idioma do rodape do LinkedIn). Quando
isso acontecer, clique na checkbox "Siga a empresa" e mande `Tab` x5, que
chega no rodape pela frente.

**c) Na primeira etapa** (Informacoes de contato), clicar no campo de
telefone e mandar `Tab Tab` + `Return` cai no `Avancar`. Cuidado: se a
etapa tiver um link "Central de Ajuda" no meio, o mesmo `Tab Tab` abre a
central numa aba nova.

## 3. Selects nativos congelam o screenshot

Clicar num `<select>` abre o popup nativo do Windows, e a partir dai
`Page.captureScreenshot` estoura o timeout de 30s. Mande `Escape` logo apos
o clique para fechar o popup mantendo o foco, e entao navegue com `Down` /
`Up` / `End`, conferindo o valor com `zoom` na regiao do campo.

`End` e util: em "genero", a ultima opcao e "Prefiro nao responder".

## 4. Campos numericos rejeitam texto

"1 ano" e "R$ 4.000,00" viram erro *Insira um numero decimal*. Use `1` e
`4000`.

## 5. Limite diario

Depois de 15 envios no dia, o LinkedIn passa a responder com
"Voce atingiu o limite de candidaturas simplificadas" e bloqueia ate o dia
seguinte. Planeje lotes de ate ~15.

## 6. Sempre confira o resultado

Um envio pode falhar silenciosamente (clique no lugar errado, modal fechado
por engano). A fonte da verdade e
`/jobs-tracker/?stage=applied` — confira a lista no fim do lote em vez de
confiar no que a tela mostrou durante o preenchimento.
