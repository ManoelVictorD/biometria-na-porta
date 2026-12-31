// extra.js - lógica pura do plano de adequação exportavel.
export function planoDeAdequacao(lacunas) {
  const ordem = { grave: 0, atencao: 1, ok: 2 };
  return [...lacunas]
    .filter((sinal) => sinal.nivel !== 'ok')
    .sort((a, b) => ordem[a.nivel] - ordem[b.nivel])
    .map((sinal, indice) => ({
      passo: indice + 1,
      titulo: sinal.titulo,
      nivel: sinal.nivel,
      prazo: sinal.nivel === 'grave' ? 'antes de coletar de novo' : 'na revisao do trimestre',
    }));
}

export function resumoInventario(entrada) {
  return {
    local: entrada.local,
    pontos: Number(entrada.pontos) || 0,
    publico: entrada.publico,
    alternativa: entrada.alternativa,
  };
}
