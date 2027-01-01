# Modelo de ameacas: Biometria na Porta

## Ativos

- A confiança de quem usa a ferramenta para decidir sobre o proprio caso.
- As conferências salvas no aparelho da pessoa.
- A integridade das regras, fontes e datas exibidas.

## Superficie

Aplicação web estática (PWA) servida no GitHub Pages, sem backend, sem conta, sem coleta. Código-fonte aberto neste repositorio. Tipo do projeto: Desktop.

## Ameacas e controles

| Ameaca | Controle |
|---|---|
| Link forjado mudando veredito | URL aceita só `exemplo=1`; nenhum parametro muda regra ou resultado, com teste estatico |
| XSS por campo de texto ou importação | DOM só com createElement e textContent; sem innerHTML, com teste estatico e de UI hostil |
| Dado salvo vazando | localStorage só neste aparelho, sem rede, sem telemetria; exportação e ação explicita da pessoa |
| Regra vencida exibida como atual | Frescor com validade até 31/03/2027; teste e workflow diário reprovam vencido |
| Fonte inventada ou numero sem prova | Fonte nomeada e data em cada regra; não publicado nunca vira zero |
| Framing e clickjacking | Frame-buster em JS, porque o GitHub Pages não permite header de framing; CSP restritiva via meta |
| Supply chain de dependências | Lockfile versionado, Dependabot, auditoria no CI, actions com SHA pinado e actions.lock |
| Copia indevida do repositorio | Canario A49 plantado abaixo; acesso dispara alerta |
| Console vazando erro ou dado | Gate de console silencioso no fluxo principal |
| Acessibilidade quebrada | Axe sem violacao critica ou seria em 3 viewports, foco visível, alvos de toque de 44px |

## Fora de escopo declarado

- A ferramenta não decide pela instituicao, órgão ou profissional responsável pelo caso.
- Não substitui fonte oficial, parecer jurídico, atendimento de saúde ou orientacao contábil.
- Não coleta rosto, senha, CPF, cartao nem conversa.

## Canario

- **Canary token (A49) plantado em 31/12/2026:** https://yrobwkfh36cl99jyobe7cqc5r.canarytokens.com/ - tripwire de detecção. Não acesse: o acesso dispara alerta ao mantenedor, por desenho.

## Catálogo de ameaças aplicado (A57 a A64)

Matriz conferida em 31/12/2026 contra a superfície real deste
produto: inventário local de biometria facial em PWA estática e
casca Electron em `desktop/`, sem backend, sem conta e sem coleta
de rosto, template ou senha.

| Item | O que significa aqui | Controle existente ou motivo |
|---|---|---|
| A57 cobertura por catálogo | Ameaças do catálogo autoritativo cruzadas com LGPD e ANPD, porque o dado inventariado é sensível e o caso fonte é processo sancionador | Regras com fonte e data em `src/lib/dados.js`, validade até 31/03/2027 e frescor que reprova vencido em `tests/frescor.test.js` |
| A58 ASVS por risco | Aplicação estática sem login pede nível básico de verificação, mas a decisão apoiada é de alto impacto para quem passa pela câmera | CSP restritiva e frame-buster em `index.html` e `public/frame-buster.js`, DOM só com createElement e textContent em `src/ui.js`, teste de dado hostil em `tests/ui-estados.test.js` |
| A59 LLM, agente e MCP | Não há modelo, agente nem ferramenta MCP neste produto: o formulário é entrada determinística de quem responde pelo local | Não aplicável por superfície inexistente: nenhum prompt é montado, nenhuma saída de modelo é exibida e `src/lib/regras.js` é regra pura testada |
| A60 KEV e inventário | Dependência vulnerável conhecida explorada não pode ficar no lockfile da PWA nem da casca desktop | `package-lock.json` versionado, Dependabot em `.github/dependabot.yml`, auditoria de dependências e secret scan nos workflows de `.github/workflows/` |
| A61 SLSA e proveniência | Release pública precisa de origem verificável para quem instala a casca desktop | Workflow `.github/workflows/release.yml` gera SBOM SPDX e atestação de proveniência por tag, com verificação em `scripts/verificar-atestacao.sh` |
| A62 superfícies | Desktop e PWA existem e têm trilha própria; nuvem, Kubernetes, IoT e mobile nativo não existem aqui | Electron com contextIsolation, sandbox e permissão negada por padrão em `desktop/main.cjs`, preload fechado em `desktop/preload.cjs`; demais superfícies não aplicáveis por inexistentes |
| A63 humano | Síndico, escola ou academia podem ser pressionados pelo fornecedor da câmera a aceitar coleta sem alternativa, e voz ou vídeo não autenticam ninguém | O roteiro em `src/lib/regras.js` exige alternativa equivalente, encarregado nomeado e canal do titular; nenhuma decisão sensível é tomada dentro da ferramenta |
| A64 detecção e resposta exercitada | Incidente aqui é vazamento de template no fornecedor ou regra vencida exibida como atual | Plano em `docs/INCIDENT-RESPONSE.md`, exportação e importação JSON locais em `src/lib/store.js` como restauração exercitável, uptime e frescor agendados nos workflows |
