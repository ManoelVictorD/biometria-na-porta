# Operação do inventário: Biometria na Porta

Este roteiro serve para quem mantém a ferramenta que síndico, escola
e academia usam para mapear câmera de reconhecimento facial sem
entregar rosto nenhum. Duas superfícies vivem aqui: a página
publicada no GitHub Pages e a casca desktop em `desktop/`, que abre
o mesmo conteúdo local, sem rede e sem permissão de câmera.

## Subida de uma versão nova

1. Rode `npm ci --ignore-scripts` e depois `npm test`,
   `npm run lint`, `npm run typecheck` e `npm run build`. Qualquer
   vermelho para a subida: gate enfraquecido não é conserto.
2. Confira `src/lib/dados.js`: fonte nova só entra com data de
   conferência e validade futura, porque o frescor reprova regra
   vencida exibida como atual.
3. Faça o push na branch principal. O CI roda a suíte completa e o
   workflow de Pages publica o build; a casca desktop só muda quando
   `desktop/main.cjs` ou `desktop/preload.cjs` mudam, e aí a prova é
   abrir a janela e confirmar que nenhuma permissão é pedida.
4. Depois de publicar, abra a página como visitante, rode o exemplo
   da escola e confira o veredito de risco alto com os sinais e as
   fontes. Página no ar com veredito errado é incidente, não detalhe.

## Saúde do serviço

- Workflow de uptime vigia a página publicada; falha repetida abre
  alerta e só fecha com recuperação conferida na página, nunca por
  silêncio do monitor.
- Workflow de frescor reprova quando a validade das regras passa de
  31/03/2027. O conserto é reconferir LGPD e ANPD na fonte, atualizar
  `src/lib/dados.js`, os testes e o CHANGELOG na mesma passada.
- Console do navegador precisa ficar silencioso no fluxo principal:
  `npm run console-check` e o gate visual cobram isso antes da
  publicação, porque erro vazado pode expor o caso de quem usa.

## Diagnóstico por sintoma

| Sintoma | Primeira conferência | Caminho |
|---|---|---|
| Veredito não sai | Campos obrigatórios vazios mostram o estado de erro com recuperação | Preencher os 9 campos ou tocar no exemplo |
| Importação recusada | Arquivo fora do formato exportado aqui | Exportar de novo pelo botão da página e importar o JSON gerado |
| Desktop pede câmera | Regressão na casca, permissão deveria ser negada sempre | Conferir `desktop/main.cjs` e `tests/desktop-permissoes.test.js` antes de qualquer release |
| Fonte vencida no ar | Frescor reprovando no workflow agendado | Reconferir a fonte oficial e atualizar dados, testes e changelog |
| Página fora do ar | Uptime e último deploy de Pages | Republicar o último commit conhecido bom, ver rollback abaixo |

## Incidente com dado de verdade

A ferramenta não guarda rosto, mas o local avaliado pode sofrer
vazamento de template no fornecedor da câmera. Nesse caso o papel
deste projeto é orientar, não investigar: o roteiro do produto manda
registrar pontos de coleta, cobrar eliminação comprovável e acionar
o encarregado nomeado. O plano interno de resposta, com papéis e
prazos, mora em `docs/INCIDENT-RESPONSE.md`. Nunca peça senha, CPF
ou imagem de rosto a quem relatar problema: o relato útil é campo,
veredito e fonte exibida.

## Rollback

Republicar o commit anterior conhecido bom pela API do GitHub, sem
reescrever histórico, e conferir a página como visitante em seguida.
Se a regressão estiver só na casca desktop, a página publicada segue
no ar enquanto a casca volta à versão anterior: as duas superfícies
não precisam cair juntas. Rollback feito pede registro no CHANGELOG
com o motivo e o commit restaurado.

## Contatos e escalação

- Mantenedor do repositório: decisão de publicação, rollback e
  resposta a relato de regra errada.
- Encarregado pelo tratamento de dados do local avaliado: quem
  responde pelo inventário de verdade, fora deste projeto.
- ANPD: canal oficial para titular e para comunicação de incidente
  do controlador, quando o critério legal se aplicar.
- Fornecedor da câmera: eliminação de template, suboperadores e
  aviso de incidente são cobrados dele pelo contrato, com prazo.

Escalação interna é simples: regra errada ou página fora do ar sobe
para o mantenedor na hora; dúvida de interpretação jurídica nunca é
respondida pela ferramenta, vai para profissional responsável com o
mapa de risco impresso.
