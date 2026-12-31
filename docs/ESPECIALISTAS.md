# Especialistas: Biometria na Porta

Passadas de especialistas aplicadas no nascimento, com evidência executavel:

- ESP-01 a ESP-07: selo de contagem, persistencia, sync periodico, camadas de cascata, foco e movimento reduzido, testados em `tests/esp01-07-2026-12-24.test.js` adaptado ao produto.
- ESP-16: teclado em uso, ordem de tabulacao e foco visível, `scripts/teclado-check.mjs`.
- ESP-17: lint real e format check reprovando de verdade.
- Qualidade A132: inventário de endpoints e contrato de dados em `tests/a132-qualidade.test.js`.
- Design A160: design-lint com ratchet de tokens.
- Segurança: CSP, sem innerHTML, entrada saneada, canario A49, secret scan e SAST no CI.
- Acessibilidade: axe em 3 viewports, alvos de 44px, contraste conferido.
- Dados: fonte e data por regra, frescor com validade, não publicado nunca zero.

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
