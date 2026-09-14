# Candidatura em ATS sem criar conta

Boards de emprego (Gupy, Catho, InfoJobs, Vagas.com, ProgramaThor) exigem
cadastro com senha antes de deixar voce se candidatar. Os ATS que as
empresas usam por tras, nao: **Lever, Greenhouse e Workable aceitam
candidatura so com nome, e-mail e upload do curriculo.**

Como achar:

```
site:jobs.lever.co OR site:apply.workable.com OR site:boards.greenhouse.io
"full stack" developer brazil remote
```

E depois ir direto no board da empresa, que lista tudo:
`jobs.lever.co/<empresa>`.

## Diferenca em relacao ao LinkedIn

Aqui o formulario fica no documento principal, nao num iframe opaco. Isso
muda tudo:

- `read_page` / `find` enxergam os campos, entao **o upload do curriculo
  funciona** (`file_upload` com o ref do input `ATTACH RESUME/CV`)
- da para preencher e conferir os campos por DOM, sem depender de
  coordenada
- o Lever faz parsing do PDF e pre-preenche nome, telefone, localidade e
  empresa atual sozinho

## A pegadinha do submit

**Nao clique no botao de envio via JavaScript.** O Lever roda uma
verificacao anti-bot no submit e responde:

> There was an error verifying your application. Please try again.

Pior: ele limpa o curriculo anexado, entao e preciso subir de novo.

O que funciona e o clique real do mouse. Role ate o fim da pagina e clique
na coordenada do botao:

```
scroll down 15  ->  screenshot  ->  left_click no SUBMIT APPLICATION
```

Confirme lendo a pagina depois: `Application submitted!` e a URL termina em
`/thanks`.

## Checklist por vaga

1. navegar para `<url-da-vaga>/apply`
2. `find` o input de curriculo -> `file_upload`
3. esperar o parsing (uns 4s) antes de ler os campos
4. sobrescrever e-mail e telefone (o parsing pega os do PDF, que podem
   diferir dos do perfil)
5. conferir que nao sobrou campo obrigatorio vazio
6. rolar ate o fim e clicar no submit **com o mouse**
7. confirmar o `/thanks`
