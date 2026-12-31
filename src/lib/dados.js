// dados.js - fatos, fontes, campos e validade do Biometria na Porta.
// Cada regra carrega fonte e data. O campo validoAte é a marca de
// frescor: o teste de frescor FALHA quando a data passa, obrigando
// reconferir as fontes. Número que a fonte não pública não e
// inventado: aparece como não publicado ou não entra.

export const FRESCOR = {
  atualizadoEm: '2026-12-31',
  validoAte: '2027-03-31',
};

export const PRODUTO = {
  repo: 'biometria-na-porta',
  nome: "Biometria na Porta",
  tipo: "Desktop",
};

export const REGRAS = {
  "sensivel": {
    "fonte": "Lei 13.709/2018 (LGPD), art. 5º, II e art. 11: dado biométrico é dado pessoal sensível é o tratamento exige hipótese específica, com consentimento específico e destacado ou outra hipótese legal registrada",
    "dataFonte": "2026-12-15"
  },
  "anpd": {
    "fonte": "ANPD abriu processo sancionador pelo reconhecimento facial de cerca de 1 milhão de alunos no Paraná, divulgado em 03/12/2026, após suspensão preventiva em 06/08/2026 (Revista do Administrador, 15/12/2026)",
    "dataFonte": "2026-12-03"
  },
  "crianca": {
    "fonte": "Lei 13.709/2018 (LGPD), art. 14: tratamento de dado de criança e adolescente exige melhor interesse e, para criança, consentimento específico de pai, mãe ou responsável legal",
    "dataFonte": "2026-12-15"
  },
  "sancao": {
    "fonte": "Lei 13.709/2018 (LGPD), art. 52: sanções incluem multa de até 2% do faturamento no Brasil, limitada a 50 milhões de reais por infração, além de suspensão e eliminação dos dados",
    "dataFonte": "2026-12-15"
  }
};

export const CAMPOS = [
  {
    "id": "local",
    "rotulo": "Onde a biometria é usada?",
    "tipo": "select",
    "obrigatorio": true
  },
  {
    "id": "publico",
    "rotulo": "Quem passa pela câmera?",
    "tipo": "select",
    "obrigatorio": true
  },
  {
    "id": "pontos",
    "rotulo": "Quantos pontos de coleta existem?",
    "tipo": "numero",
    "obrigatorio": true
  },
  {
    "id": "finalidade",
    "rotulo": "A finalidade está escrita e é específica?",
    "tipo": "select",
    "obrigatorio": true
  },
  {
    "id": "baseLegal",
    "rotulo": "Qual base legal foi registrada?",
    "tipo": "select",
    "obrigatorio": true
  },
  {
    "id": "retencao",
    "rotulo": "Por quanto tempo o template fica guardado?",
    "tipo": "select",
    "obrigatorio": true
  },
  {
    "id": "alternativa",
    "rotulo": "Quem recusa tem alternativa sem biometria?",
    "tipo": "select",
    "obrigatorio": true
  },
  {
    "id": "fornecedor",
    "rotulo": "O contrato com o fornecedor regula o dado?",
    "tipo": "select",
    "obrigatorio": true
  },
  {
    "id": "encarregado",
    "rotulo": "Há encarregado e canal do titular?",
    "tipo": "select",
    "obrigatorio": true
  }
];

export const OPCOES = {
  "local": [
    "condominio",
    "escola",
    "academia",
    "empresa",
    "clube"
  ],
  "publico": [
    "adultos",
    "criancas",
    "misto",
    "visitantes"
  ],
  "finalidade": [
    "escrita",
    "generica",
    "nenhuma"
  ],
  "baseLegal": [
    "consentimento",
    "outra",
    "nenhuma",
    "nao-sei"
  ],
  "retencao": [
    "prazo",
    "contrato",
    "indefinido",
    "nao-sei"
  ],
  "alternativa": [
    "sim",
    "precaria",
    "nao"
  ],
  "fornecedor": [
    "regula",
    "parcial",
    "nada",
    "nao-sei"
  ],
  "encarregado": [
    "sim",
    "parcial",
    "nao"
  ]
};

export const ROTULOS_OPCAO = {
  "local": {
    "condominio": "Condomínio",
    "escola": "Escola",
    "academia": "Academia",
    "empresa": "Empresa ou PME",
    "clube": "Clube ou associação"
  },
  "publico": {
    "adultos": "Só adultos",
    "criancas": "Crianças ou adolescentes",
    "misto": "Adultos e crianças",
    "visitantes": "Visitantes e prestadores também"
  },
  "finalidade": {
    "escrita": "Escrita, específica e comunicada",
    "generica": "Genérica, tipo segurança",
    "nenhuma": "Não está escrita"
  },
  "baseLegal": {
    "consentimento": "Consentimento específico e destacado",
    "outra": "Outra hipótese do art. 11 registrada",
    "nenhuma": "Nenhuma registrada",
    "nao-sei": "Não sei"
  },
  "retencao": {
    "prazo": "Prazo definido com eliminação",
    "contrato": "Enquanto durar o contrato, sem eliminação definida",
    "indefinido": "Indefinido",
    "nao-sei": "Não sei"
  },
  "alternativa": {
    "sim": "Sim, equivalente e sem constrangimento",
    "precaria": "Existe, mas é pior ou constrangedora",
    "nao": "Não existe"
  },
  "fornecedor": {
    "regula": "Regula acesso, suboperadores, eliminação e incidente",
    "parcial": "Regula parte disso",
    "nada": "Não regula nada disso",
    "nao-sei": "Não sei"
  },
  "encarregado": {
    "sim": "Sim, nomeado e divulgado",
    "parcial": "Existe, mas não é divulgado",
    "nao": "Não há"
  }
};

export const EXEMPLO = {
  "local": "escola",
  "publico": "criancas",
  "pontos": 4,
  "finalidade": "generica",
  "baseLegal": "nenhuma",
  "retencao": "indefinido",
  "alternativa": "nao",
  "fornecedor": "nada",
  "encarregado": "nao"
};
