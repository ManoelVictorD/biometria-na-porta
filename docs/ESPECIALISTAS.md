# Especialistas: Biometria na Porta

Vereditos por disciplina conferidos em 31/12/2026 sobre a árvore
corrigida. Cada linha nomeia o que foi conferido neste produto e a
evidência; departamento sem superfície recebe o motivo nomeado, sem
veredito emprestado.

- ESP-01 produto e requisitos: PASSA, dor do inventário de biometria sem base legal nem alternativa descrita em `docs/PRODUTO.md`, com os 9 campos que decidem o caso em `src/lib/dados.js`.
- ESP-02 arquitetura: PASSA, regra pura separada da tela em `src/lib/regras.js`, persistência local isolada em `src/lib/store.js` e casca desktop fina em `desktop/`.
- ESP-03 ux e design system: PASSA, identidade de prancheta de síndico em `docs/DESIGN.md`, tokens em `src/styles.css` e estados carregando, vazio e erro com recuperação em `src/ui.js`.
- ESP-04 front-end: PASSA, DOM só com createElement e textContent em `src/ui.js`, CSP restritiva em `index.html` e console silencioso cobrado por `scripts/console-check.mjs`.
- ESP-05 back-end e API: N/A, sem servidor nem API própria: a superfície é PWA estática e desktop local, e o único contrato é o JSON exportado e importado validado em `src/lib/store.js`.
- ESP-06 dados e BI: PASSA, dicionário em `docs/DICIONARIO-DE-DADOS.md`, fonte e data por regra em `src/lib/dados.js` e frescor até 31/03/2027 reprovando vencido.
- ESP-07 mobile e PWA: PASSA, manifesto em `public/manifest.webmanifest`, service worker só do shell em `public/sw.js` e responsivo conferido nos três viewports do gate visual.
- ESP-08 desktop: PASSA, Electron com contextIsolation, sandbox, preload fechado e permissão negada por padrão em `desktop/main.cjs`, provado em `tests/desktop-permissoes.test.js`.
- ESP-09 IoT e embarcados: N/A, sem firmware, sensor nem hardware próprio: a câmera inventariada é do local avaliado, nunca controlada por este produto.
- ESP-10 cloud, DevOps e SRE: PASSA, Pages e Actions com actions pinadas por SHA em `.github/workflows/`, SLO em `docs/SLO.md` e rollback em `docs/ROLLBACK.md`.
- ESP-11 segurança ofensiva: PASSA, entrada hostil virando texto em `tests/ui-estados.test.js`, fuzz em `scripts/fuzz.mjs` e matriz de ameaças em `THREAT-MODEL.md`.
- ESP-12 AppSec defensiva: PASSA, secret scan, SAST e auditoria de dependências nos workflows, lockfile versionado e canário de cópia plantado sem acesso.
- ESP-13 privacidade, LGPD e governança: PASSA, nenhum rosto coletado, dado sensível tratado como inventário em `PRIVACY.md` e alternativa para quem recusa cobrada pela regra em `src/lib/regras.js`.
- ESP-14 QA e testes: PASSA, matriz em `docs/MATRIZ-TESTES.md`, metamórfico, golden e combinatorial em `tests/antecipatorios.test.js` e cobertura com ratchet em `package.json`.
- ESP-15 performance: PASSA, orçamento executável em `scripts/performance-budget.mjs`, `lighthouserc.json` e altura reservada do carregando sem salto de layout.
- ESP-16 acessibilidade: PASSA, axe em `scripts/axe-check.mjs`, teclado em `scripts/teclado-check.mjs`, foco visível, alvos de 44px e cores forçadas no CSS.
- ESP-17 código limpo: PASSA, lint real e design-lint executados nesta passada, typecheck declarado e módulos abaixo do teto de linhas.
- ESP-18 documentação e DX: PASSA, README com uso local, produto, design, arquitetura, matriz e operação em `docs/`, com `llms.txt` na raiz.
- ESP-19 release e supply chain: PASSA, SBOM SPDX e atestação de proveniência em `.github/workflows/release.yml`, Dependabot com cooldown e verificação em `scripts/verificar-atestacao.sh`.
- ESP-20 observabilidade e incidente: PASSA, uptime agendado, console silencioso, `docs/INCIDENT-RESPONSE.md` e runbook próprio em `docs/RUNBOOK.md`, sem telemetria de quem usa.
- ESP-21 dados, ML e IA Aplicada: N/A, sem modelo treinado nem decisão automatizada sobre pessoa: o veredito é regra determinística com fonte, e nenhum rosto é processado.

## Arsenal aplicado (referência, decisão, evidência)

Ordem de Manoel em 31/12/2026: arsenal é para aplicar, não para colecionar.
Referências de ~/workspace/referencias-github-arsenal.md e da fila A108 da
varredura de 31/12/2026, com a decisão que cada uma sustentou neste produto.

- **tauri-apps/tauri (arsenal, Desktop)**
  - Decisão: Desktop com frontend web e dado local: inventário nunca sai da máquina; empacotamento Electron registrado como ressalva frente ao Tauri.
  - Evidência: desktop/ com main do Electron e inventário local em src/lib/store.js.
- **ActivityWatch/activitywatch (A108, local-first)**
  - Decisão: Registro local com dono e sem nuvem para dado sensível de biometria.
  - Evidência: src/lib/store.js com persistência local e exportação do plano.
- **hashicorp/vault (arsenal, segredos)**
  - Decisão: Nenhum rosto, template ou segredo coletado ou guardado pelo produto.
  - Evidência: THREAT-MODEL.md e testes de entrada hostil em tests/.
