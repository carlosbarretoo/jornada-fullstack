# Evidência 02 — GitHub

- Data: 15/12/2026
- Ambiente: Ubuntu 24.04 no WSL, Git e GitHub CLI
- Objetivo: versionar o projeto e publicá-lo em um repositório próprio no GitHub
- Repositório: https://github.com/carlosbarretoo/jornada-fullstack

## Histórico

**Comando:** `git log --oneline`

```text
6f2953e (HEAD -> main, origin/main) feat: adiciona jornada fullstack dockerizada
```

## Envio ao GitHub

**Comando:** `git push -u origin main`

```text
To https://github.com/carlosbarretoo/jornada-fullstack.git
 * [new branch]      main -> main
branch 'main' set up to track 'origin/main'.
```

## Verificação

- O código da aplicação e o `Dockerfile` aparecem no repositório pelo navegador: sim.

## Minha explicação

- Commit versus push: o commit salva as mudanças no meu computador e o push envia para o GitHub.
