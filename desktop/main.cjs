// main.cjs - casca desktop (Electron) do Biometria na Porta.
// Janela local sem rede: carrega o build estatico, bloqueia
// navegação externa e não coleta rosto nenhum. O inventário vive
// só no aparelho de quem responde pelo local.

const { app, BrowserWindow, session, shell } = require('electron');
const path = require('node:path');

// Permissão negada por padrão: o inventário não usa câmera, microfone,
// geolocalização, notificação nem mídia. Nenhuma página, nem a nossa,
// recebe permissão do sistema, e a consulta de permissão também nega,
// para nenhum estado "concedido" aparecer para o conteúdo.
function negarPermissoes() {
  session.defaultSession.setPermissionRequestHandler((webContents, permission, callback) => {
    void webContents;
    void permission;
    callback(false);
  });
  session.defaultSession.setPermissionCheckHandler(() => false);
}

function criarJanela() {
  const janela = new BrowserWindow({
    width: 1180,
    height: 820,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      preload: path.join(__dirname, 'preload.cjs'),
    },
  });
  janela.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith('https://')) shell.openExternal(url);
    return { action: 'deny' };
  });
  janela.webContents.on('will-navigate', (evento, url) => {
    if (!url.startsWith('file://')) evento.preventDefault();
  });
  janela.loadFile(path.join(__dirname, '..', 'dist', 'index.html'));
  return janela;
}

app.whenReady().then(() => {
  negarPermissoes();
  criarJanela();
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) criarJanela();
  });
});
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
