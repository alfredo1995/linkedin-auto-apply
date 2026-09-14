/**
 * Abre o modal de Candidatura Simplificada.
 *
 * O botao e um <a> no documento principal; clique sintetico via a11y tree
 * nao dispara o handler, e clique por coordenada erra por causa do reflow
 * tardio da pagina. Clicar o elemento direto e o unico caminho estavel.
 *
 * Observado: o primeiro clique logo apos a navegacao costuma ser engolido
 * (pagina ainda hidratando). Espere ~8s depois do load e, se o modal nao
 * abrir, repita o clique.
 */
const btn = [...document.querySelectorAll('button, a')].find((el) =>
  /candidatura simplificada/i.test(el.innerText || '')
);
btn ? (btn.click(), 'ok') : 'notfound';
