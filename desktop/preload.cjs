// preload.cjs - ponte mínima e fechada entre janela e sistema.
// Nenhuma API de arquivo, rede ou camera e exposta a página.
const { contextBridge } = require('electron');

contextBridge.exposeInMainWorld('biometriaNaPorta', {
  plataforma: process.platform,
  local: true,
});
