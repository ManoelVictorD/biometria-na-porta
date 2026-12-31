import { describe, expect, it } from 'vitest';
import { planoDeAdequacao, resumoInventario } from '../src/lib/extra.js';

describe('plano de adequação', () => {
  it('ordena grave antes de atenção e ignora ok', () => {
    const plano = planoDeAdequacao([
      { nivel: 'atencao', titulo: 'A' }, { nivel: 'ok', titulo: 'B' }, { nivel: 'grave', titulo: 'C' },
    ]);
    expect(plano.map((p) => p.titulo)).toEqual(['C', 'A']);
    expect(plano[0].prazo).toContain('antes de coletar');
  });
  it('resumo do inventário', () => {
    expect(resumoInventario({ local: 'escola', pontos: '4', publico: 'criancas', alternativa: 'nao' }))
      .toEqual({ local: 'escola', pontos: 4, publico: 'criancas', alternativa: 'nao' });
  });
});
