// Permissões do Electron: o inventário não usa câmera, microfone,
// geolocalização nem notificação, então o processo principal nega
// toda permissão pedida pelo conteúdo, sem exceção nomeada.
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const main = readFileSync(new URL('../desktop/main.cjs', import.meta.url), 'utf8');

describe('desktop: permissões negadas por padrão', () => {
  it('registra setPermissionRequestHandler negando com callback(false)', () => {
    expect(main).toContain('setPermissionRequestHandler');
    expect(main).toContain('callback(false)');
    expect(main).not.toContain('callback(true)');
  });

  it('consulta de permissão também nega, sem estado concedido', () => {
    expect(main).toContain('setPermissionCheckHandler(() => false)');
  });

  it('handler é registrado antes de criar a janela', () => {
    const registro = main.indexOf('negarPermissoes();');
    const janela = main.indexOf('criarJanela();', registro);
    expect(registro).toBeGreaterThan(-1);
    expect(janela).toBeGreaterThan(registro);
  });
});
