import { ESPLoader, Transport } from 'https://unpkg.com/esptool-js@0.4.5/bundle.js';

const I18N = {
  pt: {
    title: 'endAP Web Flasher',
    subtitle: 'Instalador USB oficial para controladores ESP32',
    themeToggleDark: 'Tema Escuro',
    themeToggleLight: 'Tema Claro',
    step1Title: '1. Selecione a placa e o firmware',
    boardLabel: 'Placa / Perfil',
    versionLabel: 'Versão do Firmware',
    eraseLabel: 'Apagar flash antes de gravar (recomendado na primeira instalação)',
    step2Title: '2. Conectar e gravar',
    otgHint: 'No computador use Chrome/Edge. No smartphone Android use Chrome com cabo USB-OTG (via WebUSB).',
    connectBtn: 'Conectar USB',
    flashBtn: 'Gravar Firmware',
    disconnectBtn: 'Desconectar',
    logsTitle: 'Console de gravação',
    clearLogBtn: 'Limpar',
    unsupported: 'Este navegador não suporta Web Serial nem WebUSB. Use Chrome/Edge no PC ou Chrome com cabo USB-OTG no Android.',
  },
  en: {
    title: 'endAP Web Flasher',
    subtitle: 'Official USB installer for ESP32 controllers',
    themeToggleDark: 'Dark Theme',
    themeToggleLight: 'Light Theme',
    step1Title: '1. Select board and firmware',
    boardLabel: 'Board / Profile',
    versionLabel: 'Firmware Version',
    eraseLabel: 'Erase flash before writing (recommended on first install)',
    step2Title: '2. Connect and flash',
    otgHint: 'On desktop use Chrome/Edge. On Android smartphone use Chrome with a USB-OTG cable (via WebUSB).',
    connectBtn: 'Connect USB',
    flashBtn: 'Flash Firmware',
    disconnectBtn: 'Disconnect',
    logsTitle: 'Flash console',
    clearLogBtn: 'Clear',
    unsupported: 'This browser supports neither Web Serial nor WebUSB. Use Chrome/Edge on PC or Chrome with USB-OTG on Android.',
  },
  es: {
    title: 'endAP Web Flasher',
    subtitle: 'Instalador USB oficial para controladores ESP32',
    themeToggleDark: 'Tema Oscuro',
    themeToggleLight: 'Tema Claro',
    step1Title: '1. Selecciona la placa y el firmware',
    boardLabel: 'Placa / Perfil',
    versionLabel: 'Versión del Firmware',
    eraseLabel: 'Borrar flash antes de grabar (recomendado en la primera instalación)',
    step2Title: '2. Conectar y grabar',
    otgHint: 'En PC usa Chrome/Edge. En smartphone Android usa Chrome con cable USB-OTG (vía WebUSB).',
    connectBtn: 'Conectar USB',
    flashBtn: 'Grabar Firmware',
    disconnectBtn: 'Desconectar',
    logsTitle: 'Consola de grabación',
    clearLogBtn: 'Limpiar',
    unsupported: 'Este navegador no soporta Web Serial ni WebUSB. Usa Chrome/Edge en PC o Chrome con USB-OTG en Android.',
  },
};

const els = {
  langSelect: document.getElementById('langSelect'),
  themeToggle: document.getElementById('themeToggle'),
  browserWarning: document.getElementById('browserWarning'),
  boardSelect: document.getElementById('boardSelect'),
  versionInput: document.getElementById('versionInput'),
  firmwareMeta: document.getElementById('firmwareMeta'),
  eraseFlash: document.getElementById('eraseFlash'),
  connectBtn: document.getElementById('connectBtn'),
  flashBtn: document.getElementById('flashBtn'),
  disconnectBtn: document.getElementById('disconnectBtn'),
  progressFill: document.getElementById('progressFill'),
  progressText: document.getElementById('progressText'),
  logOutput: document.getElementById('logOutput'),
  clearLogBtn: document.getElementById('clearLogBtn'),
};

let currentLang = 'pt';
let manifest = null;
let transport = null;
let esploader = null;
let serialPort = null;

function log(msg) {
  const ts = new Date().toLocaleTimeString();
  els.logOutput.textContent += `[${ts}] ${msg}\n`;
  els.logOutput.scrollTop = els.logOutput.scrollHeight;
}

function applyI18n(lang) {
  currentLang = lang;
  const dict = I18N[lang] || I18N.pt;
  document.querySelectorAll('[data-i18n]').forEach((node) => {
    const key = node.getAttribute('data-i18n');
    if (dict[key]) node.textContent = dict[key];
  });
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  els.themeToggle.textContent = isDark ? dict.themeToggleLight : dict.themeToggleDark;
}

function toggleTheme() {
  const html = document.documentElement;
  const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  applyI18n(currentLang);
}

async function getSerialInterface() {
  if ('serial' in navigator) return navigator.serial;
  if ('usb' in navigator) {
    const mod = await import('https://unpkg.com/web-serial-polyfill@1.0.15/dist/serial.js');
    return mod.serial;
  }
  return null;
}

async function loadManifest() {
  const res = await fetch('./firmware/manifest.json', { cache: 'no-store' });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  manifest = await res.json();
  const boards = manifest.boards || [
    {
      id: 'esp32-wroom',
      name: 'ESP32 WROOM-32 (4MB)',
      chip: manifest.chip || 'ESP32',
      version: manifest.version,
      merged_bin: manifest.merged_bin,
      size_bytes: manifest.size_bytes,
      sha256: manifest.sha256,
    },
  ];
  els.boardSelect.innerHTML = '';
  boards.forEach((b, idx) => {
    const opt = document.createElement('option');
    opt.value = String(idx);
    opt.textContent = b.name;
    els.boardSelect.appendChild(opt);
  });
  updateSelectedBoard();
}

function getSelectedBoard() {
  if (!manifest) return null;
  const boards = manifest.boards || [];
  return boards[Number(els.boardSelect.value || 0)] || manifest;
}

function updateSelectedBoard() {
  const b = getSelectedBoard();
  if (!b) return;
  els.versionInput.value = b.version || manifest.version || '-';
  const mb = b.size_bytes ? `${(b.size_bytes / (1024 * 1024)).toFixed(2)} MB` : '-';
  els.firmwareMeta.textContent = `Chip: ${b.chip || 'ESP32'} • Size: ${mb} • SHA-256: ${(b.sha256 || '').slice(0, 16)}...`;
}

async function connectUsb() {
  const serialApi = await getSerialInterface();
  if (!serialApi) {
    els.browserWarning.textContent = I18N[currentLang].unsupported;
    els.browserWarning.classList.remove('hidden');
    return;
  }
  serialPort = await serialApi.requestPort();
  transport = new Transport(serialPort, true);
  esploader = new ESPLoader({
    transport,
    baudrate: 460800,
    terminal: {
      clean: () => { els.logOutput.textContent = ''; },
      writeLine: (d) => log(d),
      write: (d) => { els.logOutput.textContent += d; },
    },
  });
  const chip = await esploader.main();
  log(`Connected: ${chip}`);
  els.flashBtn.disabled = false;
  els.disconnectBtn.disabled = false;
  els.connectBtn.disabled = true;
}

async function flashFirmware() {
  const b = getSelectedBoard();
  if (!esploader || !b) return;
  els.flashBtn.disabled = true;
  try {
    log(`Downloading ${b.merged_bin}...`);
    const resp = await fetch(`./firmware/${b.merged_bin}`, { cache: 'no-store' });
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    const buf = new Uint8Array(await resp.arrayBuffer());
    if (b.sha256 && window.crypto?.subtle) {
      const digest = await crypto.subtle.digest('SHA-256', buf);
      const hex = Array.from(new Uint8Array(digest))
        .map((x) => x.toString(16).padStart(2, '0'))
        .join('');
      if (hex.toLowerCase() !== b.sha256.toLowerCase()) {
        throw new Error(`SHA-256 mismatch (got ${hex.slice(0, 16)}...)`);
      }
      log('SHA-256 OK.');
    }
    let binStr = '';
    for (let i = 0; i < buf.length; i += 0x8000) {
      binStr += String.fromCharCode(...buf.subarray(i, i + 0x8000));
    }

    await esploader.writeFlash({
      fileArray: [{ data: binStr, address: 0x0 }],
      flashSize: 'keep',
      eraseAll: els.eraseFlash.checked,
      compress: true,
      reportProgress: (_idx, written, total) => {
        const pct = Math.round((written / total) * 100);
        els.progressFill.style.width = `${pct}%`;
        els.progressText.textContent = `${pct}%`;
      },
    });
    log('Flash complete! Resetting board...');
    await esploader.hardReset();
  } finally {
    els.flashBtn.disabled = false;
  }
}

async function disconnectUsb() {
  if (transport) await transport.disconnect();
  transport = null;
  esploader = null;
  serialPort = null;
  els.connectBtn.disabled = false;
  els.flashBtn.disabled = true;
  els.disconnectBtn.disabled = true;
  log('Disconnected.');
}

els.langSelect.addEventListener('change', (e) => applyI18n(e.target.value));
els.themeToggle.addEventListener('click', toggleTheme);
els.boardSelect.addEventListener('change', updateSelectedBoard);
els.connectBtn.addEventListener('click', () => connectUsb().catch((e) => log(`Error: ${e.message}`)));
els.flashBtn.addEventListener('click', () => flashFirmware().catch((e) => log(`Error: ${e.message}`)));
els.disconnectBtn.addEventListener('click', () => disconnectUsb().catch((e) => log(`Error: ${e.message}`)));
els.clearLogBtn.addEventListener('click', () => { els.logOutput.textContent = ''; });

applyI18n('pt');
loadManifest().catch((e) => log(`Manifest error: ${e.message}`));
