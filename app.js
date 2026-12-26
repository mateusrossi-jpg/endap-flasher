// esptool-js is loaded lazily on Connect USB so the guide, i18n, and theme
// remain instant even if the CDN is slow or offline.
let ESPLoaderClass = null;
let TransportClass = null;

const I18N = {
  pt: {
    title: 'endAP Web Flasher',
    subtitle: 'Instalador USB oficial para controladores ESP32',
    guideJump: 'Guia de Instalação',
    themeToggleDark: 'Tema Escuro',
    themeToggleLight: 'Tema Claro',
    step1Title: '1. Selecione a placa e o firmware',
    boardLabel: 'Placa / Perfil',
    versionLabel: 'Versão do Firmware',
    compatOk: '✓ Aceitas: ESP32 clássico (WROOM-32 / 32D / 32E / 32U e WROVER · DevKit 30/38 pinos · NodeMCU-32S · Flash ≥ 4 MB).',
    compatNo: '✕ Não compatíveis: ESP32-S2, ESP32-S3, ESP32-C3, ESP32-C6, ESP32-H2, ESP8266 e placas de 2 MB.',
    eraseLabel: 'Apagar flash antes de gravar (recomendado na primeira instalação)',
    step2Title: '2. Conectar e gravar',
    otgHint: 'No computador use Chrome/Edge. No smartphone Android use Chrome com cabo USB-OTG (via WebUSB).',
    connectBtn: 'Conectar USB',
    flashBtn: 'Gravar Firmware',
    disconnectBtn: 'Desconectar',
    logsTitle: 'Console de gravação',
    clearLogBtn: 'Limpar',
    unsupported: 'Este navegador não suporta Web Serial nem WebUSB. Use Chrome/Edge no PC ou Chrome com cabo USB-OTG no Android.',
    guideTitle: 'Guia passo a passo — Instalação e 1ª conexão',
    guideSubtitle: 'Escolha o método de gravação ou baixe o Guia Rápido em PDF para imprimir e compartilhar.',
    pdfBarLabel: 'Baixar Guia Rápido (PDF A4):',
    flow1Title: '1. GRAVAR USB',
    flow1Sub: 'Android OTG ou PC Chrome/Edge',
    flow2Title: '2. CONECTAR WI-FI',
    flow2Sub: 'ENDAP-XXXXXX · 192.168.4.1',
    flow3Title: '3. TESTAR & OTA',
    flow3Sub: 'Q0.7 (GPIO2) · Mapa de GPIOs',
    tabAndroid: 'Android (USB-OTG)',
    tabPc: 'PC (Web Flasher)',
    tabOta: 'Wi-Fi, 1º Teste & OTA',
    stepsAndroid: [
      'Abra o app endAP (v1.1.0 ou superior) e toque na aba CLP.',
      'Expanda "Gravar placa nova (USB) ou atualizar ESP32 via OTA" e toque em "Gravar via USB-OTG".',
      'Conecte o ESP32 com um cabo USB-OTG de DADOS (cabos só de carga não funcionam) e aprove a permissão USB.',
      'Toque em "Atualizar USB", selecione sua placa (CP2102, CH340, FTDI ou CDC-ACM) e toque em "Gravar Firmware".',
      'O app baixa o firmware v1.0.22, valida SHA-256 e grava automaticamente até 100%.',
    ],
    androidTip: 'Dica de campo: após o primeiro download, o pacote fica salvo em cache offline para gravar outras placas sem internet.',
    stepsPc: [
      'Conecte o ESP32 ao computador usando um cabo USB de DADOS.',
      'Acima, confirme o perfil ESP32 WROOM-32 (4MB · Board-Agnostic) e a versão v1.0.22.',
      'Marque "Apagar flash antes de gravar" (recomendado na primeira instalação).',
      'Clique em "Conectar USB" e selecione a porta serial (COMx no Windows ou /dev/ttyUSB0 no Linux).',
      'Clique em "Gravar Firmware" e aguarde chegar a 100% + reinício automático.',
    ],
    pcBootTip: 'Ficou em "Connecting..."? Segure o botão BOOT (IO0) do ESP32 por ~2 segundos ao clicar em Conectar/Gravar e solte assim que iniciar a transferência.',
    driversLabel: 'Drivers Windows (se a porta COM não aparecer):',
    credSsidLabel: 'Rede Wi-Fi',
    credPassLabel: 'Senha padrão',
    credIpLabel: 'IP fixo',
    credTestLabel: '1º teste (sem fios)',
    stepsOta: [
      'No celular, conecte-se ao Wi-Fi ENDAP-XXXXXX (senha 12345678). Se o Android avisar "sem internet", toque em "Manter conexão".',
      'No app endAP (aba CLP), valide o hardware acionando Q0.7 (GPIO2 — LED azul onboard).',
      'Para atualizar depois sem cabos: baixe o pacote OTA com internet, reconecte ao Wi-Fi do ESP32 e toque em "Instalar atualização OTA".',
    ],
    otaTip: 'Segurança dual-slot: a gravação OTA usa a partição inativa (ota_0 / ota_1) com rollback automático caso ocorra falha no boot.',
    pinoutTitle: 'Mapa padrão de GPIOs (ESP32 WROOM-32 · Board-Agnostic)',
    colType: 'Tipo',
    colAddr: 'Endereço',
    colFunc: 'Função Padrão',
    pinoutRows: [
      ['DI', 'I0.0 – I0.5', '16, 17, 18, 19, 27, 13', 'Entradas Digitais DI00 a DI05'],
      ['AI', 'AI0.0 / AI0.1', '34 / 35', 'Entradas Analógicas ADC1 (somente entrada, Wi-Fi safe)'],
      ['DO', 'Q0.0 – Q0.3', '4, 21, 22, 23', 'Saídas Digitais Relé 1 a 4'],
      ['DO', 'Q0.4 – Q0.6', '33, 32, 14', 'Saídas Digitais Relé 5 a 7'],
      ['DO', 'Q0.7', '2', 'Saída Digital LED Onboard (ideal para 1º teste)'],
      ['AO', 'AO0.0 / AO0.1', '25 / 26', 'Saídas Analógicas DAC 8-bit (0–100%)'],
    ],
    reservedNote: 'GPIOs reservados (NÃO usar): GPIO1 e GPIO3 (UART0) • GPIO6 a GPIO11 (Flash SPI interna). No app, abra CLP → Ver Mapa de GPIOs para remapear livremente.',
    faqTitle: 'Solução rápida de problemas (Troubleshooting)',
    faqs: [
      ['Placa não detectada no USB (PC ou Android)', 'Use um cabo USB de DADOS (cabo só de carga não funciona). No Windows, instale driver CP210x ou CH340. No Android, ative OTG nas configurações.'],
      ['Travado em "Connecting..." ou Failed to connect', 'Mantenha pressionado o botão BOOT (IO0) por ~2 segundos ao clicar em Conectar/Gravar e solte quando iniciar a barra de progresso.'],
      ['Conectado no ENDAP-XXXXXX mas não acessa 192.168.4.1', 'Toque em "Manter conectado sem internet" no aviso do Android e desative a troca automática para dados móveis durante a configuração.'],
      ['Esqueceu a senha personalizada / reset de fábrica', 'Regrave via USB marcando "Apagar flash antes de gravar". A placa volta para ENDAP-XXXXXX / 12345678.'],
    ],
  },
  en: {
    title: 'endAP Web Flasher',
    subtitle: 'Official USB installer for ESP32 controllers',
    guideJump: 'Install Guide',
    themeToggleDark: 'Dark Theme',
    themeToggleLight: 'Light Theme',
    step1Title: '1. Select board and firmware',
    boardLabel: 'Board / Profile',
    versionLabel: 'Firmware Version',
    compatOk: '✓ Accepted: Classic ESP32 (WROOM-32 / 32D / 32E / 32U & WROVER · DevKit 30/38-pin · NodeMCU-32S · Flash ≥ 4 MB).',
    compatNo: '✕ Not compatible: ESP32-S2, ESP32-S3, ESP32-C3, ESP32-C6, ESP32-H2, ESP8266, and 2 MB boards.',
    eraseLabel: 'Erase flash before writing (recommended on first install)',
    step2Title: '2. Connect and flash',
    otgHint: 'On desktop use Chrome/Edge. On Android smartphone use Chrome with a USB-OTG cable (via WebUSB).',
    connectBtn: 'Connect USB',
    flashBtn: 'Flash Firmware',
    disconnectBtn: 'Disconnect',
    logsTitle: 'Flash console',
    clearLogBtn: 'Clear',
    unsupported: 'This browser supports neither Web Serial nor WebUSB. Use Chrome/Edge on PC or Chrome with USB-OTG on Android.',
    guideTitle: 'Step-by-step guide — Install & 1st connection',
    guideSubtitle: 'Pick your flashing method or download the printable Quick-Start PDF.',
    pdfBarLabel: 'Download Quick-Start Guide (PDF A4):',
    flow1Title: '1. FLASH USB',
    flow1Sub: 'Android OTG or PC Chrome/Edge',
    flow2Title: '2. JOIN WI-FI',
    flow2Sub: 'ENDAP-XXXXXX · 192.168.4.1',
    flow3Title: '3. TEST & OTA',
    flow3Sub: 'Q0.7 (GPIO2) · GPIO Map',
    tabAndroid: 'Android (USB-OTG)',
    tabPc: 'PC (Web Flasher)',
    tabOta: 'Wi-Fi, 1st Test & OTA',
    stepsAndroid: [
      'Open the endAP app (v1.1.0 or newer) and tap the PLC (CLP) tab.',
      'Expand "Flash new board (USB) or update ESP32 via OTA" and tap "Flash via USB-OTG".',
      'Connect the ESP32 with a DATA USB-OTG cable (charge-only cables do not work) and accept the USB permission dialog.',
      'Tap "Refresh USB", select your board (CP2102, CH340, FTDI, or CDC-ACM), and tap "Flash Firmware".',
      'The app downloads v1.0.22, verifies SHA-256, and flashes automatically to 100%.',
    ],
    androidTip: 'Field tip: after the first download, the firmware is cached offline so you can flash additional boards with no internet.',
    stepsPc: [
      'Connect the ESP32 to your computer using a DATA USB cable.',
      'Above, verify profile ESP32 WROOM-32 (4MB · Board-Agnostic) and version v1.0.22.',
      'Check "Erase flash before writing" (recommended on first install).',
      'Click "Connect USB" and pick the serial port (COMx on Windows or /dev/ttyUSB0 on Linux).',
      'Click "Flash Firmware" and wait until 100% + automatic reboot.',
    ],
    pcBootTip: 'Stuck at "Connecting..."? Hold the BOOT (IO0) button for ~2 seconds while clicking Connect/Flash, then release once progress starts.',
    driversLabel: 'Windows drivers (if COM port does not appear):',
    credSsidLabel: 'Wi-Fi SSID',
    credPassLabel: 'Default password',
    credIpLabel: 'Fixed IP',
    credTestLabel: '1st test (no wires)',
    stepsOta: [
      'Connect your phone to Wi-Fi ENDAP-XXXXXX (password 12345678). If Android warns "no internet", tap "Stay connected".',
      'In the endAP app (PLC tab), verify hardware by toggling Q0.7 (GPIO2 — onboard blue LED).',
      'For future cable-free updates: download the OTA package while online, rejoin the ESP32 Wi-Fi, and tap "Install OTA update".',
    ],
    otaTip: 'Dual-slot safety: OTA writes to the inactive partition (ota_0 / ota_1) with automatic rollback if boot fails.',
    pinoutTitle: 'Default GPIO Pinout (ESP32 WROOM-32 · Board-Agnostic)',
    colType: 'Kind',
    colAddr: 'Address',
    colFunc: 'Default Function',
    pinoutRows: [
      ['DI', 'I0.0 – I0.5', '16, 17, 18, 19, 27, 13', 'Digital Inputs DI00 to DI05'],
      ['AI', 'AI0.0 / AI0.1', '34 / 35', 'Analog Inputs ADC1 (input-only, Wi-Fi safe)'],
      ['DO', 'Q0.0 – Q0.3', '4, 21, 22, 23', 'Digital Outputs Relay 1 to 4'],
      ['DO', 'Q0.4 – Q0.6', '33, 32, 14', 'Digital Outputs Relay 5 to 7'],
      ['DO', 'Q0.7', '2', 'Digital Output Onboard LED (best for 1st test)'],
      ['AO', 'AO0.0 / AO0.1', '25 / 26', 'Analog Outputs DAC 8-bit (0–100%)'],
    ],
    reservedNote: 'Reserved GPIOs (DO NOT use): GPIO1 & GPIO3 (UART0) • GPIO6–GPIO11 (Internal SPI Flash). In the app, open PLC → View GPIO Map to remap freely.',
    faqTitle: 'Troubleshooting',
    faqs: [
      ['Board not detected on USB (PC or Android)', 'Use a DATA USB cable (charge-only cables will not work). On Windows install CP210x or CH340 driver. On Android enable USB-OTG in settings.'],
      ['Stuck at "Connecting..." or Failed to connect', 'Hold the BOOT (IO0) button for ~2 seconds while clicking Connect/Flash, then release when progress begins.'],
      ['Connected to ENDAP-XXXXXX but 192.168.4.1 fails', 'Tap "Stay connected without internet" on Android and disable auto-switch to mobile data while configuring.'],
      ['Forgot custom Wi-Fi password / factory reset', 'Re-flash via USB with "Erase flash before writing" checked to restore ENDAP-XXXXXX / 12345678.'],
    ],
  },
  es: {
    title: 'endAP Web Flasher',
    subtitle: 'Instalador USB oficial para controladores ESP32',
    guideJump: 'Guía de Instalación',
    themeToggleDark: 'Tema Oscuro',
    themeToggleLight: 'Tema Claro',
    step1Title: '1. Selecciona la placa y el firmware',
    boardLabel: 'Placa / Perfil',
    versionLabel: 'Versión del Firmware',
    compatOk: '✓ Aceptadas: ESP32 clásico (WROOM-32 / 32D / 32E / 32U y WROVER · DevKit 30/38 pines · NodeMCU-32S · Flash ≥ 4 MB).',
    compatNo: '✕ No compatibles: ESP32-S2, ESP32-S3, ESP32-C3, ESP32-C6, ESP32-H2, ESP8266 y placas de 2 MB.',
    eraseLabel: 'Borrar flash antes de grabar (recomendado en la primera instalación)',
    step2Title: '2. Conectar y grabar',
    otgHint: 'En PC usa Chrome/Edge. En smartphone Android usa Chrome con cable USB-OTG (vía WebUSB).',
    connectBtn: 'Conectar USB',
    flashBtn: 'Grabar Firmware',
    disconnectBtn: 'Desconectar',
    logsTitle: 'Consola de grabación',
    clearLogBtn: 'Limpiar',
    unsupported: 'Este navegador no soporta Web Serial ni WebUSB. Usa Chrome/Edge en PC o Chrome con USB-OTG en Android.',
    guideTitle: 'Guía paso a paso — Instalación y 1ª conexión',
    guideSubtitle: 'Elige tu método de grabación o descarga la Guía Rápida en PDF para imprimir y compartir.',
    pdfBarLabel: 'Descargar Guía Rápida (PDF A4):',
    flow1Title: '1. GRABAR USB',
    flow1Sub: 'Android OTG o PC Chrome/Edge',
    flow2Title: '2. CONECTAR WI-FI',
    flow2Sub: 'ENDAP-XXXXXX · 192.168.4.1',
    flow3Title: '3. PROBAR & OTA',
    flow3Sub: 'Q0.7 (GPIO2) · Mapa de GPIOs',
    tabAndroid: 'Android (USB-OTG)',
    tabPc: 'PC (Web Flasher)',
    tabOta: 'Wi-Fi, 1ª Prueba & OTA',
    stepsAndroid: [
      'Abre la app endAP (v1.1.0 o superior) y entra en la pestaña CLP.',
      'Despliega "Grabar placa nueva (USB) o actualizar ESP32 vía OTA" y toca "Grabar vía USB-OTG".',
      'Conecta el ESP32 con un cable USB-OTG de DATOS (los solo carga no sirven) y acepta el permiso USB.',
      'Toca "Actualizar USB", elige tu placa (CP2102, CH340, FTDI o CDC-ACM) y toca "Grabar Firmware".',
      'La app descarga v1.0.22, verifica SHA-256 y graba automáticamente hasta el 100%.',
    ],
    androidTip: 'Consejo de campo: tras la primera descarga, el firmware queda en caché offline para grabar otras placas sin internet.',
    stepsPc: [
      'Conecta el ESP32 al computador con un cable USB de DATOS.',
      'Arriba, confirma el perfil ESP32 WROOM-32 (4MB · Board-Agnostic) y la versión v1.0.22.',
      'Marca "Borrar flash antes de grabar" (recomendado en la primera instalación).',
      'Haz clic en "Conectar USB" y elige el puerto serial (COMx en Windows o /dev/ttyUSB0 en Linux).',
      'Haz clic en "Grabar Firmware" y espera al 100% + reinicio automático.',
    ],
    pcBootTip: '¿Se queda en "Connecting..."? Mantén pulsado el botón BOOT (IO0) ~2 segundos al pulsar Conectar/Grabar y suelta cuando inicie la barra.',
    driversLabel: 'Drivers Windows (si no aparece el puerto COM):',
    credSsidLabel: 'Red Wi-Fi',
    credPassLabel: 'Clave inicial',
    credIpLabel: 'IP fija',
    credTestLabel: '1ª prueba (sin cables)',
    stepsOta: [
      'Conecta tu móvil al Wi-Fi ENDAP-XXXXXX (clave 12345678). Si Android avisa "sin internet", pulsa "Mantener conectado".',
      'En la app endAP (pestaña CLP), valida el hardware activando Q0.7 (GPIO2 — LED azul integrado).',
      'Para actualizar después sin cables: descarga el paquete OTA con internet, reconecta al Wi-Fi del ESP32 y toca "Instalar actualización OTA".',
    ],
    otaTip: 'Seguridad dual-slot: OTA escribe en la partición inactiva (ota_0 / ota_1) con rollback automático si falla el arranque.',
    pinoutTitle: 'Mapa predeterminado de GPIOs (ESP32 WROOM-32 · Board-Agnostic)',
    colType: 'Tipo',
    colAddr: 'Dirección',
    colFunc: 'Función Predeterminada',
    pinoutRows: [
      ['DI', 'I0.0 – I0.5', '16, 17, 18, 19, 27, 13', 'Entradas Digitales DI00 a DI05'],
      ['AI', 'AI0.0 / AI0.1', '34 / 35', 'Entradas Analógicas ADC1 (solo entrada, Wi-Fi safe)'],
      ['DO', 'Q0.0 – Q0.3', '4, 21, 22, 23', 'Salidas Digitales Relé 1 a 4'],
      ['DO', 'Q0.4 – Q0.6', '33, 32, 14', 'Salidas Digitales Relé 5 a 7'],
      ['DO', 'Q0.7', '2', 'Salida Digital LED Integrado (ideal para 1ª prueba)'],
      ['AO', 'AO0.0 / AO0.1', '25 / 26', 'Salidas Analógicas DAC 8-bit (0–100%)'],
    ],
    reservedNote: 'GPIOs reservados (NO usar): GPIO1 y GPIO3 (UART0) • GPIO6–GPIO11 (Flash SPI interna). En la app abre CLP → Ver Mapa de GPIOs para reasignar pines.',
    faqTitle: 'Solución rápida de problemas',
    faqs: [
      ['La placa no aparece en USB (PC o Android)', 'Usa un cable USB de DATOS (los solo carga no funcionan). En Windows instala CP210x o CH340. En Android activa OTG en ajustes.'],
      ['Se queda en "Connecting..." o Failed to connect', 'Mantén pulsado el botón BOOT (IO0) ~2 segundos al pulsar Conectar/Grabar y suelta cuando inicie la barra de progreso.'],
      ['Conectado a ENDAP-XXXXXX pero no abre 192.168.4.1', 'Pulsa "Mantener conectado sin internet" en Android y desactiva el cambio automático a datos móviles durante la configuración.'],
      ['Olvidaste la clave Wi-Fi / reinicio de fábrica', 'Regraba por USB marcando "Borrar flash antes de grabar" para volver a ENDAP-XXXXXX / 12345678.'],
    ],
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
  stepsAndroid: document.getElementById('stepsAndroid'),
  stepsPc: document.getElementById('stepsPc'),
  stepsOta: document.getElementById('stepsOta'),
  pinoutBody: document.getElementById('pinoutBody'),
  faqList: document.getElementById('faqList'),
};

const tabPairs = [
  { btn: document.getElementById('tabBtnAndroid'), panel: document.getElementById('tabPanelAndroid') },
  { btn: document.getElementById('tabBtnPc'), panel: document.getElementById('tabPanelPc') },
  { btn: document.getElementById('tabBtnOta'), panel: document.getElementById('tabPanelOta') },
];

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

function renderList(target, items) {
  if (!target) return;
  target.innerHTML = '';
  (items || []).forEach((text) => {
    const li = document.createElement('li');
    li.textContent = text;
    target.appendChild(li);
  });
}

function renderPinout(rows) {
  if (!els.pinoutBody) return;
  els.pinoutBody.innerHTML = '';
  (rows || []).forEach(([kind, addr, gpio, fn]) => {
    const tr = document.createElement('tr');
    [kind, addr, gpio, fn].forEach((val, idx) => {
      const td = document.createElement('td');
      if (idx === 1 || idx === 2) {
        const c = document.createElement('code');
        c.textContent = val;
        td.appendChild(c);
      } else {
        td.textContent = val;
      }
      tr.appendChild(td);
    });
    els.pinoutBody.appendChild(tr);
  });
}

function renderFaqs(faqs) {
  if (!els.faqList) return;
  els.faqList.innerHTML = '';
  (faqs || []).forEach(([q, a]) => {
    const div = document.createElement('div');
    div.className = 'faq-item';
    const strong = document.createElement('strong');
    strong.textContent = q;
    const p = document.createElement('p');
    p.textContent = a;
    div.appendChild(strong);
    div.appendChild(p);
    els.faqList.appendChild(div);
  });
}

function applyI18n(lang) {
  currentLang = lang;
  const dict = I18N[lang] || I18N.pt;
  document.documentElement.lang = lang === 'pt' ? 'pt-BR' : lang;
  document.querySelectorAll('[data-i18n]').forEach((node) => {
    const key = node.getAttribute('data-i18n');
    if (typeof dict[key] === 'string') node.textContent = dict[key];
  });
  renderList(els.stepsAndroid, dict.stepsAndroid);
  renderList(els.stepsPc, dict.stepsPc);
  renderList(els.stepsOta, dict.stepsOta);
  renderPinout(dict.pinoutRows);
  renderFaqs(dict.faqs);
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  els.themeToggle.textContent = isDark ? dict.themeToggleLight : dict.themeToggleDark;
}

function selectTab(activeIdx) {
  tabPairs.forEach((pair, idx) => {
    const isActive = idx === activeIdx;
    pair.btn.classList.toggle('active', isActive);
    pair.btn.setAttribute('aria-selected', String(isActive));
    pair.panel.classList.toggle('hidden', !isActive);
    pair.panel.classList.toggle('active', isActive);
  });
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

let connecting = false;
async function connectUsb() {
  if (connecting || esploader) { log('Already connecting/connected.'); return; }
  connecting = true;
  els.connectBtn.disabled = true;
  try {
    await connectUsbInner();
  } catch (e) {
    // Limpa estado parcial para permitir nova tentativa limpa
    try { if (transport) await transport.disconnect(); } catch (_) {}
    transport = null; esploader = null; serialPort = null;
    els.connectBtn.disabled = false;
    throw e;
  } finally {
    connecting = false;
  }
}

async function connectUsbInner() {
  const serialApi = await getSerialInterface();
  if (!serialApi) {
    els.browserWarning.textContent = I18N[currentLang].unsupported;
    els.browserWarning.classList.remove('hidden');
    return;
  }
  if (!ESPLoaderClass || !TransportClass) {
    log('Loading Web Serial flasher library...');
    const mod = await import('https://unpkg.com/esptool-js@0.4.5/bundle.js');
    ESPLoaderClass = mod.ESPLoader;
    TransportClass = mod.Transport;
  }
  serialPort = await serialApi.requestPort();
  transport = new TransportClass(serialPort, true);
  esploader = new ESPLoaderClass({
    transport,
    baudrate: 115200, // 460800 gera "invalid response" na gravacao com CP210x + esptool-js 0.4.5
    terminal: {
      clean: () => { els.logOutput.textContent = ''; },
      writeLine: (d) => log(d),
      write: (d) => { els.logOutput.textContent += d; },
    },
  });
  const chip = await Promise.race([
    esploader.main(),
    new Promise((_, reject) => setTimeout(
      () => reject(new Error('Timeout connecting (30s). Close other tabs/programs using the port, unplug and replug the board, hold BOOT while clicking Connect.')),
      30000)),
  ]);
  log(`Connected: ${chip}`);
  autoSelectBoardForChip(chip);
  els.flashBtn.disabled = false;
  els.disconnectBtn.disabled = false;
  els.connectBtn.disabled = true;
}

function setWizardStep(step) {
  const pills = [
    document.getElementById('stepPill1'),
    document.getElementById('stepPill2'),
    document.getElementById('stepPill3'),
  ];
  pills.forEach((p, idx) => {
    if (!p) return;
    p.classList.toggle('done', idx + 1 < step);
    p.classList.toggle('active', idx + 1 === step);
  });
}

function autoSelectBoardForChip(chipName) {
  const norm = String(chipName || '').toUpperCase();
  let matchedIdx = -1;
  for (let i = 0; i < boards.length; i++) {
    const bc = String(boards[i].chip || 'ESP32').toUpperCase();
    if (norm.startsWith(bc) || (bc === 'ESP32' && norm.startsWith('ESP32-D'))) {
      matchedIdx = i;
      break;
    }
  }
  if (matchedIdx >= 0) {
    els.boardSelect.value = String(matchedIdx);
    updateSelectedBoard();
  }
  const b = getSelectedBoard();
  const statusEl = document.getElementById('detectedStatus');
  const titleEl = document.getElementById('detectedChipText');
  const subEl = document.getElementById('detectedSubText');
  if (statusEl) statusEl.classList.add('connected');
  if (titleEl) titleEl.textContent = `✓ ${chipName} conectado`;
  if (subEl && b) subEl.textContent = `${b.name || 'ESP32'} · ${b.version || ''}`;
  setWizardStep(3);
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

    // Chip-erase do esptool-js 0.4.5 estoura o timeout ("invalid response") no ESP32 + CP210x.
    // A imagem merged cobre 0x0..fim e ja sobrescreve NVS, otadata, phy_init, coredump e
    // storage com 0xFF; o writeFlash apaga cada setor antes de gravar, entao o resultado
    // equivale a uma instalacao limpa (Wi-Fi/senhas restaurados ao padrao de fabrica).
    if (els.eraseFlash.checked) {
      log('Full-image write will reset NVS/OTA/data partitions (factory defaults).');
    }
    await esploader.writeFlash({
      fileArray: [{ data: binStr, address: 0x0 }],
      flashSize: 'keep',
      eraseAll: false,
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
  const statusEl = document.getElementById('detectedStatus');
  const titleEl = document.getElementById('detectedChipText');
  const subEl = document.getElementById('detectedSubText');
  if (statusEl) statusEl.classList.remove('connected');
  if (titleEl) titleEl.textContent = 'Conecte o ESP32 via USB para identificar a placa automaticamente';
  if (subEl) subEl.textContent = 'A placa e o firmware serão selecionados automaticamente ao conectar.';
  setWizardStep(1);
  log('Disconnected.');
}

const guideModal = document.getElementById('guideModal');
const guideJumpBtn = document.getElementById('guideJumpBtn');
const closeGuideBtn = document.getElementById('closeGuideBtn');
if (guideJumpBtn && guideModal) {
  guideJumpBtn.addEventListener('click', () => guideModal.showModal());
}
if (closeGuideBtn && guideModal) {
  closeGuideBtn.addEventListener('click', () => guideModal.close());
}

function openConsoleOnError() {
  const details = document.getElementById('consoleDetails');
  if (details) details.open = true;
}

els.langSelect.addEventListener('change', (e) => applyI18n(e.target.value));
els.themeToggle.addEventListener('click', toggleTheme);
els.boardSelect.addEventListener('change', updateSelectedBoard);
els.connectBtn.addEventListener('click', () => connectUsb().catch((e) => { openConsoleOnError(); log(`Error: ${e.message}`); }));
els.flashBtn.addEventListener('click', () => flashFirmware().catch((e) => {
  openConsoleOnError();
  log(`Error: ${e.message}`);
  log('Tip: click Disconnect, unplug/replug the board (hold BOOT while connecting) and try again.');
}));
els.disconnectBtn.addEventListener('click', () => disconnectUsb().catch((e) => log(`Error: ${e.message}`)));
els.clearLogBtn.addEventListener('click', () => { els.logOutput.textContent = ''; });
tabPairs.forEach((pair, idx) => pair.btn.addEventListener('click', () => selectTab(idx)));

applyI18n('pt');
selectTab(0);
loadManifest().catch((e) => log(`Manifest error: ${e.message}`));
