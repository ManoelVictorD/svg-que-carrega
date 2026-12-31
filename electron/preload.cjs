// Ponte mínima e somente leitura entre janela e processo principal.
// Nenhuma função de arquivo, rede ou comando é exposta ao conteúdo.
const { contextBridge } = require('electron');
contextBridge.exposeInMainWorld('desktopSeguro', Object.freeze({
  plataforma: process.platform,
  versao: '1.0.0',
}));
