# Currículo da Gupy: habilidades estavam vazias

A Gupy calcula compatibilidade entre candidato e vaga. O curriculo do
candidato nao tinha **nenhuma habilidade cadastrada**, o que derrubava a
pontuacao em toda candidatura — e aparecia no proprio fluxo:

> Voce ainda nao adicionou habilidades ao seu curriculo.

Corrigido em `login.gupy.io/candidates/curriculum`, secao Habilidades
(limite de 30). Ficaram 11: C#, .NET, TypeScript, Node.js, React,
React Native, PostgreSQL, Microsoft SQL Server, Docker, Git, Unity3D.

## Cuidado com o autocomplete

O campo e um autocomplete que **nao casa por prefixo exato**. Digitar
"SQL Server" e clicar na primeira opcao adicionou **"Windows Server"**.

Sempre leia a lista antes de clicar. "SQL Serv" trouxe, em ordem:
Microsoft SQL Server / SSAS / SSIS. A opcao certa nem sempre e a primeira.

Habilidade adicionada por engano sai pelo "x" e vai para a lista
"Habilidades a serem excluidas" — so efetiva no Salvar.

## Fluxo de candidatura

```
/candidates/jobs/<id>/apply
  -> Continuar
  -> Dados adicionais (indicacao / trabalha na empresa)  -> Salvar e continuar
  -> Perguntas da empresa  -> Responder agora  -> Salvar e continuar
  -> Apresente-se (opcional, 1500 chars)  -> Finalizar candidatura
  -> "Candidatura finalizada!"
```

O botao "Continuar" da primeira tela costuma engolir o primeiro clique
apos o carregamento. Recarregue a URL da application e clique de novo.

Vale sempre preencher o "Apresente-se": e texto livre que vai direto para
o recrutador.

## O muro recorrente

Quatro vagas travaram em dado pessoal que so o candidato tem:

| Empresa | Pede |
|---|---|
| Banco Bmg | numero do RG e cidade de emissao |
| Sesc em Minas | upload do diploma de graduacao |
| Grupo SysMap | nome completo da mae, remuneracao atual |
| Prothera | remuneracao atual e valores dos beneficios |

**Remuneracao atual** e o pedido mais frequente. Ter esse numero em maos
destrava boa parte das vagas da Gupy.
