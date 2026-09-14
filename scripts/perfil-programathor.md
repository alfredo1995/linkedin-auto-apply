# Por que o ProgramaThor barrava as candidaturas

O site nao deixa se candidatar quando o **perfil** do candidato nao bate com
a vaga. Duas barreiras, nessa ordem:

1. **Habilidade ausente** — "esta vaga requer habilidade(s) que voce nao
   possui". Basta uma skill da vaga faltar no perfil.
2. **Taxa de match** — "sua taxa de match e 49%". Mesmo com as skills
   certas, abaixo de um limiar o botao some.

O perfil que estava la era de anos atras e sabotava tudo:

| Campo | Estava | Ficou |
|---|---|---|
| Titulo | Desenvolvedor de Front End Junior | Desenvolvedor Full Stack Pleno \| .NET, Node/TypeScript, React |
| Foco de carreira | Front-End | Full Stack |
| Nivel | Junior | Pleno |
| Ingles | Nulo ou pouco conhecimento | Nivel intermediario |
| Descricao | "Logica de Programacao, HTML5, CSS3, MySQL e Javascript Basico" | reescrita a partir do CV atual |
| Skills | HTML, CSS, JavaScript, SQL, MySQL | + C#, .NET, TypeScript, Node.js, ReactJS, React Native, PostgreSQL, Docker, Unity |
| LinkedIn | /in/alfredo1995/ (perfil antigo) | /in/alfredo-gomess/ |
| Sobrenome | de Oliveira | Pereira (como no CV) |

## Mecanica do formulario

Rails puro, campos `user[...]`. As skills sao linhas
`user[attached_skills_attributes][N][skill_id]` com um radio de tempo
`[N][expertise]` de valores `0-1 / 1-2 / 2-3 / 3-4 / 4-5 / 5+`.

O select de skill tem **762 opcoes**, o que estoura o limite das
ferramentas de leitura de pagina — `find` retorna erro de prompt grande
demais. Casar por texto exato via DOM resolve:

```js
const opt = [...select.options].find(o => o.text.trim().toLowerCase() === nome.toLowerCase());
```

Para adicionar linhas, clique no link "Adicionar uma habilidade" quantas
vezes precisar antes de preencher; o formulario cria os selects vazios.

## Cuidado no fim do fluxo

Vaga presencial dispara uma confirmacao explicita:

> Esta vaga e presencial. Voce esta ciente de que precisara comparecer
> fisicamente ao local de trabalho?

Isso e compromisso do candidato sobre mudanca de cidade. Nao confirme por
ele — cancele e siga para as remotas.
