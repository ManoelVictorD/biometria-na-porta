# Design: Biometria na Porta

## Identidade propria

prancheta de síndico em papel pautado, violeta de carimbo, grade de portaria e selos de conferência. Paleta propria, nunca a paleta de consultoria do mantenedor e nunca o molde do projeto-modelo: papel #f3efe7, tinta #23201b, primaria #4a2c6d, secundaria #0f5e52, destaque #b7791f, alerta #9c2b2e.

## Decisoes

- Tipografia de display serifada nos titulos e sans auto-hospedada no texto, sem fonte externa.
- Tokens de cor, espaco, raio e tipo em `src/styles.css`, com design-lint reprovando valor cru novo.
- Alvos de toque de pelo menos 44px, foco visível, movimento reduzido respeitado, skip link.
- Responsivo total: grade fluida, tabela com rolagem propria, nenhum overflow horizontal nos viewports do gate.
- Resultado como cartao de veredito com selo, medidor quando ha pontuação, sinais com nível e fonte.
- Sem imagem decorativa generica, sem gradiente de molde, sem texto cortado ou sobreposto: conferido em captura desktop, tablet e celular.

## Referencias e anti-referencias

Referencia de ofício: documento de trabalho real do contexto do produto (prancheta de síndico em papel pautado, violeta de carimbo, grade de portaria e selos de conferência). Anti-referência: dashboard generico de molde, cartao flutuante sem hierarquia e paleta reaproveitada de outro projeto do portfolio.
