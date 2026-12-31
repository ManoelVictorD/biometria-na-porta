// extra-ui.js - como o desktop local organiza o inventário.
import { el } from './ui.js';
import { planoDeAdequacao } from './lib/extra.js';

export function montarExtra(doc, container, callbacks = {}) {
  void callbacks;
  const titulo = el(doc, 'h3', 'subtitulo', 'Desktop local: inventário sem sair do aparelho');
  const texto = el(doc, 'p', null,
    'O aplicativo desktop deste repositorio (pasta desktop, Electron) roda a mesma interface 100% local: nenhum rosto e coletado, nenhum dado sai do computador do síndico, da escola ou da academia. O plano de adequação sai ordenado por gravidade, pronto para exportar e guardar como evidência.');
  const exemplo = planoDeAdequacao([
    { nivel: 'atencao', titulo: 'Finalidade generica ou ausente' },
    { nivel: 'grave', titulo: 'Sem base legal registrada' },
    { nivel: 'grave', titulo: 'Sem alternativa para quem recusa' },
    { nivel: 'ok', titulo: 'Encarregado nomeado' },
  ]);
  const lista = el(doc, 'ol', 'roteiro');
  for (const passo of exemplo) {
    lista.append(el(doc, 'li', null, `${passo.titulo} (${passo.nivel}, prazo: ${passo.prazo})`));
  }
  container.replaceChildren(titulo, texto, lista);
}
