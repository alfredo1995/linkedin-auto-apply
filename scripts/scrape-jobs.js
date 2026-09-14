/**
 * Coleta os cards da busca de vagas do LinkedIn (lista virtualizada).
 *
 * Uso: cole no console com a busca aberta em
 *   /jobs/search/?keywords=...&f_AL=true&f_TPR=r604800&sortBy=DD&start=N
 *
 * A lista desmonta os cards fora da viewport, entao e preciso rolar em
 * incrementos pequenos e acumular num Map. Rolagem programatica
 * (scrollTop / scrollIntoView) NAO dispara a virtualizacao: so eventos
 * de roda reais funcionam. Por isso o acumulador fica em window e a
 * rolagem e feita por fora, alternando com window.__grab().
 */
window.__jobs = window.__jobs || new Map();

window.__grab = () => {
  document.querySelectorAll('li[data-occludable-job-id]').forEach((li) => {
    const id = li.getAttribute('data-occludable-job-id');
    const title = li.querySelector('a.job-card-container__link, a.job-card-list__title--link');
    const company = li.querySelector('.artdeco-entity-lockup__subtitle');
    const loc = li.querySelector('.job-card-container__metadata-wrapper, .artdeco-entity-lockup__caption');
    const text = li.innerText.replace(/\s+/g, ' ');
    if (!title) return;
    window.__jobs.set(id, {
      id,
      title: title.innerText.split('\n')[0].trim(),
      company: company ? company.innerText.trim() : '',
      loc: loc ? loc.innerText.trim() : '',
      easyApply: /Candidatura simplificada/i.test(text),
      applied: /Candidatura enviada|Candidatou-se/i.test(text),
    });
  });
  return window.__jobs.size;
};

window.__dump = () =>
  [...window.__jobs.values()]
    .map((j) => [j.id, j.title, j.company, j.loc].join('|'))
    .join('\n');

window.__grab();
