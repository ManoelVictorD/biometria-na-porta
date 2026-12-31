# Dicionario de dados: Biometria na Porta

| Campo | Tipo | Origem | Observacao |
|---|---|---|---|
| local | select | formulario da pessoa | Onde a biometria é usada? |
| público | select | formulario da pessoa | Quem passa pela câmera? |
| pontos | numero | formulario da pessoa | Quantos pontos de coleta existem? |
| finalidade | select | formulario da pessoa | A finalidade está escrita e é específica? |
| baseLegal | select | formulario da pessoa | Qual base legal foi registrada? |
| retencao | select | formulario da pessoa | Por quanto tempo o template fica guardado? |
| alternativa | select | formulario da pessoa | Quem recusa tem alternativa sem biometria? |
| fornecedor | select | formulario da pessoa | O contrato com o fornecedor regula o dado? |
| encarregado | select | formulario da pessoa | Há encarregado e canal do titular? |

| Saida | Tipo | Observacao |
|---|---|---|
| veredito | texto | identificador estável do resultado |
| rótulo | texto | veredito em linguagem comum |
| sinais | lista | nível, título, detalhe, fonte e data por regra |
| listaConferencia | lista | itens para conferir antes de agir |
| textoPronto | texto | mensagem pronta para copiar |
| roteiro | lista | passos em ordem |
| alertas | lista | limites honestos da ferramenta |

Dado salvo fica só no aparelho, em JSON exportavel pela propria pessoa.
