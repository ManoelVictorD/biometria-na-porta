// Testes antecipatórios do inventário de biometria: metamórfico,
// golden e combinatorial (pairwise sobre os campos que decidem risco).
import { describe, expect, it } from 'vitest';
import { avaliar } from '../src/lib/regras.js';
import { EXEMPLO } from '../src/lib/dados.js';

const HOJE = '2026-12-31';
const ADEQUADO = {
  local: 'condominio', publico: 'adultos', pontos: 1, finalidade: 'escrita',
  baseLegal: 'consentimento', retencao: 'prazo', alternativa: 'sim',
  fornecedor: 'regula', encarregado: 'sim',
};

describe('antecipatórios: biometria na porta', () => {
  it('metamórfico: piorar alternativa ou retenção nunca reduz a pontuação de risco', () => {
    const base = avaliar(ADEQUADO, HOJE).pontuacao;
    for (const alternativa of ['sim', 'precaria', 'nao']) {
      const pontos = avaliar({ ...ADEQUADO, alternativa }, HOJE).pontuacao;
      expect(pontos).toBeGreaterThanOrEqual(base);
    }
    const ordemAlternativa = ['sim', 'precaria', 'nao']
      .map((alternativa) => avaliar({ ...ADEQUADO, alternativa }, HOJE).pontuacao);
    expect(ordemAlternativa[1]).toBeGreaterThanOrEqual(ordemAlternativa[0]);
    expect(ordemAlternativa[2]).toBeGreaterThanOrEqual(ordemAlternativa[1]);
    const ordemRetencao = ['prazo', 'contrato', 'indefinido']
      .map((retencao) => avaliar({ ...ADEQUADO, retencao }, HOJE).pontuacao);
    expect(ordemRetencao[1]).toBeGreaterThanOrEqual(ordemRetencao[0]);
    expect(ordemRetencao[2]).toBeGreaterThanOrEqual(ordemRetencao[1]);
    // Mais pontos de coleta nunca melhoram o veredito sozinhos.
    const poucos = avaliar({ ...ADEQUADO, pontos: 1 }, HOJE).pontuacao;
    const muitos = avaliar({ ...ADEQUADO, pontos: 12 }, HOJE).pontuacao;
    expect(muitos).toBeGreaterThanOrEqual(poucos);
  });

  it('golden: exemplo da escola sem base legal fecha no resultado versionado', () => {
    const resultado = avaliar(EXEMPLO, HOJE);
    expect(resultado.rotulo).toBe('RISCO ALTO: PARE E ADEQUE');
    expect(resultado.veredito).toBe('risco-alto');
    expect(resultado.pontuacao).toBe(100);
    expect(resultado.graves).toBe(5);
    expect(resultado.atencoes).toBe(3);
    expect(resultado.cumpridos).toBe(0);
    expect(resultado.sinais.map((s) => s.titulo)).toEqual([
      'Criança na câmera eleva tudo',
      'Sem base legal registrada',
      'Finalidade genérica ou ausente',
      'Retenção sem prazo',
      'Sem alternativa para quem recusa',
      'Fornecedor sem regulação do dado',
      'Sem encarregado nem canal do titular',
      'Sanção não é só multa',
    ]);
  });

  it('combinatorial pairwise: base legal, alternativa e retenção sempre coerentes', () => {
    let combinacoes = 0;
    for (const baseLegal of ['consentimento', 'outra', 'nenhuma', 'nao-sei']) {
      for (const alternativa of ['sim', 'precaria', 'nao']) {
        for (const retencao of ['prazo', 'contrato', 'indefinido', 'nao-sei']) {
          const resultado = avaliar({ ...ADEQUADO, baseLegal, alternativa, retencao }, HOJE);
          combinacoes += 1;
          expect(resultado.ok).toBe(true);
          expect(resultado.pontuacao).toBeGreaterThanOrEqual(0);
          expect(resultado.pontuacao).toBeLessThanOrEqual(100);
          const esperado = resultado.pontuacao >= 55 ? 'risco-alto'
            : resultado.pontuacao >= 25 ? 'risco-medio' : 'adequacao-em-curso';
          expect(resultado.veredito).toBe(esperado);
          for (const sinal of resultado.sinais) {
            expect(sinal.fonte.length).toBeGreaterThan(10);
            expect(sinal.dataFonte).toMatch(/^\d{4}-\d{2}-\d{2}$/);
          }
          expect(resultado.graves + resultado.atencoes + resultado.cumpridos
            + resultado.impeditivos).toBe(resultado.sinais.length);
        }
      }
    }
    expect(combinacoes).toBe(48);
  });
});
