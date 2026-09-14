# linkedin-auto-apply

Registro e ferramental da campanha de candidaturas no LinkedIn feita em
**14/09/2026** para o perfil [alfredo-gomess](https://www.linkedin.com/in/alfredo-gomess/).

Nao e um bot autonomo. E o que sobrou de util de uma sessao dirigida por
navegador: os scripts de coleta, as notas de como o modal do Easy Apply se
comporta, e o dataset do que foi enviado, com as respostas dadas em cada
formulario.

## Resultado

| | |
|---|---|
| Vagas varridas | 57 (paginas 1-3 da busca) |
| Selecionadas | 25 (14 alta aderencia + 11 media) |
| **Candidaturas enviadas** | **15** |
| Falhou no envio | 1 (Expertise Solutions) |
| Bloqueadas | 3 (2x CPF exigido, 1x limite diario) |
| Descartadas na leitura da vaga | 4 (stack Java/Kotlin/RoR) |
| Vaga fechada | 1 |

Detalhe por vaga em [`data/applications-2026-09-14.csv`](data/applications-2026-09-14.csv),
incluindo a resposta dada em cada pergunta extra.

### Criterio de busca

`Desenvolvedor Full Stack` · Belo Horizonte + 40 km (pega remoto Brasil e
LatAm) · ultima semana · filtro Candidatura Simplificada · ordenado por mais
recentes.

### Criterio de corte

Entrou: full stack web, .NET/C#, Node/TypeScript, React, e vagas presenciais
ou hibridas na Grande BH.

Ficou de fora: Ruby on Rails, QA, ADVPL, Adobe Journey Optimizer, iOS,
Android, Data Engineer, SAP, DevOps/Kubernetes, DBA.

Quatro vagas do grupo de aderencia media foram descartadas so depois de
abrir o formulario, quando ficou claro que o requisito central era Java,
Kotlin ou Ruby on Rails — stacks que o CV nao cobre. Responder zero em todas
as perguntas nao ajuda ninguem.

## Respostas padronizadas

Definidas com o candidato antes do lote, para nao inventar dado pessoal:

| Pergunta | Resposta |
|---|---|
| Nivel de ingles | Intermediario / Conversational |
| Anos de React | 1 |
| Anos de Node.js | 1 |
| Pretensao salarial (CLT) | R$ 4.000 |
| Stacks fora do CV (Java, SAP, AWS, Python, Angular) | 0 |
| Genero | Prefiro nao responder |
| Elegivel para trabalhar no Brasil / precisa de visto | Sim / Nao |

CPF e outros documentos de identificacao nao foram preenchidos. As duas
vagas do Inter que exigem CPF ficaram salvas em "Em andamento" para o
candidato concluir.

## Conteudo

```
data/
  targets.csv                    lista selecionada antes do envio
  applications-2026-09-14.csv    resultado final, com as respostas dadas
scripts/
  scrape-jobs.js                 coleta os cards da busca (lista virtualizada)
  open-easy-apply.js             abre o modal de candidatura
  easy-apply-notes.md            como dirigir o modal e onde ele quebra
```

## Pendencias

- [ ] Reenviar **Expertise Solutions** (`4465209801`) — o formulario foi
      preenchido mas o envio nao registrou
- [ ] Concluir as duas vagas do **Inter** (`4430717237`, `4431128233`) — pedem CPF
- [ ] Retomar o resto do grupo B quando o limite diario resetar:
      Avenue Code (`4409712648`), Luxoft Azure (`4459323241`)
- [ ] Corrigir as datas do CV: TrackMax esta como `08/2026 a 09/2027`, com
      termino no futuro, o que torna "anos de experiencia" impossivel de
      derivar do documento
