// regras.js - regras de negócio puras do Biometria na Porta.
// Sem DOM, sem rede, sem relógio escondido: a data de referência entra
// como parâmetro é o mesmo caso sempre produz o mesmo veredito.

import { CAMPOS, OPCOES, REGRAS } from './dados.js';

export function formatarData(iso) {
  if (typeof iso !== 'string') return 'data não informada';
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!m) return iso;
  return `${m[3]}/${m[2]}/${m[1]}`;
}

export function validarEntrada(entrada) {
  const erros = [];
  if (!entrada || typeof entrada !== 'object' || Array.isArray(entrada)) {
    return ['Preencha o formulario para ver o resultado.'];
  }
  for (const campo of CAMPOS) {
    const valor = entrada[campo.id];
    if (campo.tipo === 'select') {
      if (!OPCOES[campo.id].includes(valor)) {
        if (campo.obrigatorio) erros.push(`Responda: ${campo.rotulo}`);
      }
    } else if (campo.tipo === 'numero') {
      const numero = Number(valor);
      if (valor === '' || valor == null || !Number.isFinite(numero) || numero < 0 || numero > 100000000) {
        if (campo.obrigatorio) erros.push(`Informe um número válido: ${campo.rotulo}`);
      }
    } else if (campo.tipo === 'checkbox') {
      if (typeof valor !== 'boolean' && campo.obrigatorio) erros.push(`Responda: ${campo.rotulo}`);
    }
  }
  return erros;
}

function sinal(nivel, titulo, detalhe, regra) {
  const fonte = REGRAS[regra];
  return { nivel, titulo, detalhe, regra, fonte: fonte.fonte, dataFonte: fonte.dataFonte };
}

function finalizar(veredito, rotulo, sinais, extra) {
  const contar = (nivel) => sinais.filter((s) => s.nivel === nivel).length;
  return {
    ok: true,
    veredito,
    rotulo,
    sinais,
    graves: contar('grave'),
    atencoes: contar('atencao'),
    impeditivos: contar('impeditivo'),
    cumpridos: contar('ok'),
    pontuacao: extra.pontuacao ?? null,
    listaConferencia: extra.listaConferencia,
    textoPronto: extra.textoPronto,
    roteiro: extra.roteiro,
    alertas: extra.alertas,
  };
}

export function avaliar(entrada, hojeISO) {
  const erros = validarEntrada(entrada);
  if (erros.length) return { ok: false, erros };
  void hojeISO;

  const sinais = [];
  let pontosRisco = 0;
  const marca = (nivel, titulo, detalhe, regra, peso) => { sinais.push(sinal(nivel, titulo, detalhe, regra)); pontosRisco += peso; };
  if (entrada.publico === 'criancas' || entrada.publico === 'misto') marca('grave', 'Criança na câmera eleva tudo', 'Biometria de criança junta dado sensível com proteção reforçada de menor. Sem melhor interesse demonstrado e consentimento específico do responsável, o tratamento nasce frágil, como no caso dos alunos do Paraná.', 'crianca', 30);
  if (entrada.baseLegal === 'nenhuma' || entrada.baseLegal === 'nao-sei') marca('grave', 'Sem base legal registrada', 'Dado sensível sem hipótese do art. 11 registrada é a lacuna que a fiscalização encontra primeiro. Contrato com fornecedor não substitui base legal.', 'sensivel', 25);
  else marca('ok', 'Base legal registrada', 'Há hipótese registrada para o tratamento. Mantenha o registro acessível e revise quando a finalidade mudar.', 'sensivel', 0);
  if (entrada.finalidade !== 'escrita') marca('atencao', 'Finalidade genérica ou ausente', 'Segurança, sozinho, não é finalidade específica. Escreva o que a câmera decide, quem vê o resultado é o que ela nunca fará.', 'sensivel', 12);
  if (entrada.retencao === 'indefinido' || entrada.retencao === 'nao-sei') marca('grave', 'Retenção sem prazo', 'Template biométrico guardado para sempre é passivo permanente: não dá para trocar o rosto como se troca senha. Defina prazo e eliminação comprovável.', 'sensivel', 18);
  else if (entrada.retencao === 'contrato') marca('atencao', 'Eliminação amarrada ao contrato', 'O fim do contrato com o fornecedor precisa disparar eliminação ou devolução comprovada, não só desligar a câmera.', 'sensivel', 8);
  if (entrada.alternativa === 'nao') marca('grave', 'Sem alternativa para quem recusa', 'Se recusar a biometria impede a entrada, o consentimento não é livre. Alternativa equivalente, como cartão ou senha pessoal, é parte da adequação.', 'sensivel', 18);
  else if (entrada.alternativa === 'precaria') marca('atencao', 'Alternativa constrangedora', 'Alternativa que expõe ou atrasa quem recusa funciona como punição e enfraquece a liberdade da escolha.', 'sensivel', 8);
  if (entrada.fornecedor === 'nada' || entrada.fornecedor === 'nao-sei') marca('grave', 'Fornecedor sem regulação do dado', 'Quem opera a câmera acessa o dado sensível. Sem cláusula de acesso, suboperador, eliminação e aviso de incidente, o risco é de quem contratou.', 'anpd', 16);
  else if (entrada.fornecedor === 'parcial') marca('atencao', 'Contrato parcial com o fornecedor', 'Complete as cláusulas que faltam antes da renovação: acesso mínimo, suboperadores, eliminação e prazo de aviso de incidente.', 'anpd', 7);
  if (entrada.encarregado === 'nao') marca('atencao', 'Sem encarregado nem canal do titular', 'Titular precisa de canal para pedir acesso, eliminação e explicação. Sem encarregado nomeado, o pedido vira reclamação na ANPD.', 'sensivel', 8);
  if (Number(entrada.pontos) >= 5) marca('atencao', 'Muitos pontos de coleta', `${entrada.pontos} pontos de coleta multiplicam acesso, manutenção e chance de câmera esquecida coletando sem finalidade. Inventarie um a um.`, 'anpd', 6);
  sinais.push(sinal('atencao', 'Sanção não é só multa', 'Além de multa de até 2% do faturamento, a ANPD pode suspender o tratamento e mandar eliminar os dados, o que desliga a portaria de um dia para o outro.', 'sancao'));
  const veredito = pontosRisco >= 55 ? 'risco-alto' : pontosRisco >= 25 ? 'risco-medio' : 'adequacao-em-curso';
  const rotulo = veredito === 'risco-alto' ? 'RISCO ALTO: PARE E ADEQUE' : veredito === 'risco-medio' ? 'RISCO MÉDIO: LACUNAS REAIS' : 'ADEQUAÇÃO EM CURSO';
  return finalizar(veredito, rotulo, sinais, {
    pontuacao: Math.min(100, pontosRisco),
    listaConferencia: ['Inventário de cada ponto de coleta com foto e responsável', 'Finalidade específica escrita e comunicada', 'Base legal do art. 11 registrada por público', 'Prazo de retenção com eliminação comprovável', 'Alternativa sem biometria equivalente', 'Contrato do fornecedor com acesso, suboperadores e incidente', 'Encarregado nomeado e canal do titular divulgado'],
    textoPronto: `Solicito o inventário completo do tratamento de biometria facial neste local: pontos de coleta, finalidade, base legal registrada, prazo de retenção, quem acessa os templates, suboperadores do fornecedor e alternativa para quem não consente. Também peço o contato do encarregado pelo tratamento de dados pessoais.`,
    roteiro: ['Inventarie cada câmera e desligue ponto sem finalidade específica escrita.', 'Registre a base legal por público, com atenção redobrada se houver criança ou adolescente.', 'Defina retenção e eliminação, e cobre a prova do fornecedor.', 'Ofereça alternativa equivalente antes de exigir consentimento novo.', 'Nomeie o encarregado, divulgue o canal e guarde este mapa como evidência.'],
    alertas: ['Esta ferramenta não coleta rosto nenhum e não substitui parecer jurídico. Ela organiza o inventário para a decisão de quem responde pelo local.', 'Biometria é dado sensível: o erro aqui não se corrige trocando senha.'],
  });

}
