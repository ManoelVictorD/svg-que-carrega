// Processo principal do aplicativo desktop.
// Janela isolada: sem integração com Node no renderizador, sem
// módulo remoto e navegação externa bloqueada. O conteúdo é o
// mesmo build estático da versão web, carregado de arquivo local.
const { app, BrowserWindow, session, shell } = require('electron');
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
      webviewTag: false,
    },
  });
  janela.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith('https://github.com/ManoelVictorD/')) shell.openExternal(url);
    return { action: 'deny' };
  });
  janela.webContents.on('will-navigate', (evento, url) => {
    if (!url.startsWith('file://')) evento.preventDefault();
  });
  registrarGuardaWebview(janela.webContents);
  janela.loadFile(path.join(__dirname, '..', 'dist', 'index.html'));
  return janela;
}
// A204 ESP-08 (2027-01-01): anexacao de webview validada. Este app
// nao usa webview (webviewTag desligado acima); se algum conteudo
// tentar anexar uma, a anexacao e recusada e qualquer preload
// nomeado e removido antes, porque preload de webview executa com
// integracao Node mesmo com nodeIntegration desligado no hospedeiro.
// A guarda vale para toda janela, inclusive criada depois, via
// web-contents-created.
function registrarGuardaWebview(contents) {
  contents.on('will-attach-webview', (evento, webPreferences) => {
    delete webPreferences.preload;
    delete webPreferences.preloadURL;
    webPreferences.nodeIntegration = false;
    webPreferences.contextIsolation = true;
    webPreferences.sandbox = true;
    evento.preventDefault();
  });
}
app.on('web-contents-created', (_evento, contents) => {
  registrarGuardaWebview(contents);
});

// Inspecionar SVG e ler texto: camera, microfone, localizacao e
// notificacao nao tem uso aqui, entao toda permissao do renderer e
// negada por padrao, sem excecao nomeada.
app.whenReady().then(() => {
  session.defaultSession.setPermissionRequestHandler((_wc, _permissao, callback) => callback(false));
  session.defaultSession.setPermissionCheckHandler(() => false);
  criarJanela();
});
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
