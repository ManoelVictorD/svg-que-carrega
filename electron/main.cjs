// Processo principal do aplicativo desktop.
// Janela isolada: sem integração com Node no renderizador, sem
// módulo remoto e navegação externa bloqueada. O conteúdo é o
// mesmo build estático da versão web, carregado de arquivo local.
const { app, BrowserWindow, shell } = require('electron');
const path = require('node:path');

function criarJanela() {
  const janela = new BrowserWindow({
    width: 1180,
    height: 820,
    webPreferences: {
      preload: path.join(__dirname, 'preload.cjs'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  });
  janela.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith('https://github.com/ManoelVictorD/')) shell.openExternal(url);
    return { action: 'deny' };
  });
  janela.webContents.on('will-navigate', (evento, url) => {
    if (!url.startsWith('file://')) evento.preventDefault();
  });
  janela.loadFile(path.join(__dirname, '..', 'dist', 'index.html'));
  return janela;
}
app.whenReady().then(criarJanela);
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
