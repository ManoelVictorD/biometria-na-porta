# Biometria na Porta

Desktop 100% local de inventário de biometria facial para condomínio, escola, academia e PME: pontos de coleta, finalidade, público, retenção, alternativa e fornecedor entram, sai o mapa de risco com lacunas, alternativa sem biometria e plano de adequação exportável, sem coletar nenhum rosto. Caso fonte: processo sancionador da ANPD divulgado em 03/12/2026.

**Usar agora:** https://manoelvictord.github.io/biometria-na-porta/

## A dor

Biometria é dado sensível e ninguém sabe base legal, prazo de retenção, quem acessa o template nem qual alternativa existe para quem recusa.

A ANPD abriu processo sancionador contra o governo do Paraná pelo reconhecimento facial de presença de cerca de 1 milhão de alunos, divulgado em 03/12/2026, após suspender a biometria de forma preventiva em 06/08/2026; a LGPD classifica biometria como dado sensível (Revista do Administrador, 15/12/2026).

## Como funciona

1. Conte o caso no formulario. Tudo roda neste aparelho, sem cadastro e sem enviar dado para servidor.
2. O resultado sai regra por regra, cada uma com fonte nomeada e data de conferência.
3. Você recebe lista de conferência, texto pronto para usar e roteiro passo a passo.
4. Salve conferências neste aparelho, exporte e importe em JSON, imprima ou copie o resumo.
5. A secao Explorar aprofunda o tema do tipo Desktop com a lógica pura testada deste repositorio.

Nunca pede senha, CPF ou cartao. Ferramenta educativa, sem vínculo com órgão público ou empresa citada. A decisão final e sempre de quem responde pelo caso, com a fonte oficial conferida.

## Fontes e validade

Regras conferidas em 31/12/2026, válidas até 31/03/2027. O teste de frescor reprova depois dessa data até as fontes serem reconferidas. Número que a fonte não pública aparece como não publicado, nunca como zero inventado.

- Lei 13.709/2018 (LGPD), art. 5º, II e art. 11: dado biométrico é dado pessoal sensível é o tratamento exige hipótese específica, com consentimento específico e destacado ou outra hipótese legal registrada (conferido em 2026-12-15).
- ANPD abriu processo sancionador pelo reconhecimento facial de cerca de 1 milhão de alunos no Paraná, divulgado em 03/12/2026, após suspensão preventiva em 06/08/2026 (Revista do Administrador, 15/12/2026) (conferido em 2026-12-03).
- Lei 13.709/2018 (LGPD), art. 14: tratamento de dado de criança e adolescente exige melhor interesse e, para criança, consentimento específico de pai, mãe ou responsável legal (conferido em 2026-12-15).
- Lei 13.709/2018 (LGPD), art. 52: sanções incluem multa de até 2% do faturamento no Brasil, limitada a 50 milhões de reais por infração, além de suspensão e eliminação dos dados (conferido em 2026-12-15).

## Rodar localmente

```bash
npm ci --ignore-scripts
npm run dev
npm test
npm run test:coverage
npm run build
```

Gates do nascimento: lint, design-lint, knip, links, typecheck, testes com coverage, fuzz, gate visual com console silencioso, axe, regressão visual em 3 viewports e orçamento de performance. Workflows de CI, Pages, frescor, secret scan, Scorecard, ZAP e canario rodam no GitHub Actions.

## Estrutura

- `src/lib/dados.js`: fatos, fontes, campos e validade.
- `src/lib/regras.js`: regras de negocio puras e deterministicas.
- `src/lib/extra.js`: lógica pura da secao Explorar.
- `src/ui.js` e `src/extra-ui.js`: DOM só com createElement e textContent, sem innerHTML.
- `src/lib/store.js`: conferências salvas só no aparelho.
- `tests/`: regras, store, validators, UI, estática, frescor, extra, especialistas e qualidade.
- `docs/`: produto, design, arquitetura, matriz de testes, ameacas e operação.

## Segurança e privacidade

- Sem rede com dado do usuário, sem telemetria, sem conta.
- CSP restritiva, frame-buster, service worker só do shell.
- Entrada hostil vira texto ou erro legível, nunca marcacao nem excecao.
- **Canary token (A49) plantado em 31/12/2026:** https://yrobwkfh36cl99jyobe7cqc5r.canarytokens.com/ - tripwire de detecção de cópia indevida do repositorio. Não acesse: o acesso dispara alerta ao mantenedor, por desenho.

## Licença

MIT. Veja `LICENSE`.
