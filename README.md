# Minha Jornada Full Stack — ITEAM

Aplicação didática pronta para a prática de Docker, Git, CI e CD. Não é necessário desenvolver a interface.

Página estática em HTML, CSS e JavaScript, sem dependências externas. A grade segue o [Edital nº 03/2026 do ITEAM — Boa Vista](https://drive.google.com/file/d/1ky9iNyfC0EFMc7sUQGVmF-e2IF3Ekjiv/view). A trilha é uma síntese didática, não uma página oficial do instituto.

## Estrutura

- `src/`: página, estilos, dados e filtro dos módulos.
- `test/`: quatro testes automatizados prontos, usando Node.js.
- `scripts/build.mjs`: gera `dist/` a partir dos arquivos estáticos.
- `package.json` e `package-lock.json`: scripts e instalação reproduzível.

Com Node.js 22, execute cada comando individualmente:

```bash
npm ci
npm test
npm run build
```

Resultado esperado: quatro testes aprovados e `dist/index.html` criado. Este projeto não utiliza Vite nem React e não baixa dependências npm. O build organiza os arquivos estáticos em `dist/`; não realiza compilação ou bundling de framework.

O Dockerfile, o .dockerignore e os workflows serão construídos durante a prática. Siga o roteiro entregue pelo professor. Não altere os testes para forçar aprovação. Não versione dist/ ou node_modules/.
