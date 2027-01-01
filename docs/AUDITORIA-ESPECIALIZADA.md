# Auditoria especializada: Biometria na Porta

Lentes aplicadas: segurança de aplicação, privacidade e LGPD, acessibilidade, performance, dados e frescor, design e narrativa, operação e rollback. Achado corrigivel entra na mesma passada e e reverificado; nada fica como excecao registrada sem correcao. Evidencia executavel mora em `tests/`, `scripts/` e nos workflows do CI.

## Reauditoria de 31/12/2026

Verificação refeita nesta data sobre a árvore corrigida, com os
comandos citados rodados de verdade antes do registro. Auditor sem
superfície neste produto não ganha linha: não há backend nem API
própria para auditar, o inventário inteiro roda no aparelho.

- AUD-01 design e personalidade: PASSA, identidade de prancheta de síndico conferida em `docs/DESIGN.md` e nos tokens de `src/styles.css`, com design-lint executado e aprovado sem valor cru novo nesta passada.
- AUD-02 layout visual: PASSA, rubrica de overflow e viewport exercitada pelo gate em `scripts/gate-visual.mjs` e pela regressão em `scripts/visual-regression.mjs` nos três tamanhos de tela, com altura reservada do estado carregando em `src/styles.css`.
- AUD-03 ux e navegação: PASSA, percurso dos 9 campos até o veredito conferido em `src/main.js`, estados carregando, vazio e erro com recuperação testados em `tests/ui-estados.test.js` e foco visível mantido no CSS.
- AUD-04 acessibilidade e performance: PASSA, axe em `scripts/axe-check.mjs`, teclado em `scripts/teclado-check.mjs`, orçamento em `scripts/performance-budget.mjs` e `lighthouserc.json`, com aria-busy e role status no carregando de `src/ui.js`.
- AUD-05 front-end e código: PASSA, console silencioso em `scripts/console-check.mjs`, nenhum innerHTML em `src/ui.js` e `src/extra-ui.js`, lint executado nesta passada aprovando 47 arquivos e typecheck declarado em `package.json`.
- AUD-08 arsenal e referências: PASSA, cadeia referência, decisão e evidência registrada em `docs/ESPECIALISTAS.md` e em `docs/ARSENAL-2026-12-31.md`, com a decisão de dado local aplicada em `desktop/main.cjs` e `src/lib/store.js`.
- AUD-09 cético e segunda verificação: PASSA, refutação independente tentada com 48 combinações de base legal, alternativa e retenção em `tests/antecipatorios.test.js`, golden do exemplo fechando em 100 pontos e permissão do Electron negada provada em `tests/desktop-permissoes.test.js`.
