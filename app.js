/* ============================================================
   Screenshot Beautifier — Main App Logic
   ------------------------------------------------------------
   Everything runs client-side: the uploaded image never leaves
   the browser. Sections below:

     1. i18n strings (English + Vietnamese)
     2. Style presets (gradients / solids / mesh backgrounds)
     3. App state (settings + persistence)
     4. Rendering (turns state into the live preview)
     5. Image upload / export / copy-to-clipboard
     6. Control panel wiring (init + event listeners)
     7. Mobile bottom-sheet behaviour
     8. PWA install flow (beforeinstallprompt + iOS fallback)
     9. Boot sequence
   ============================================================ */

'use strict';

// ── 1. i18n Strings ──────────────────────────────────────────
const STRINGS = {
  en: {
    'upload.title': 'Drop your screenshot here',
    'upload.sub': 'or click to browse files',
    'upload.browse': 'Browse Files',
    'upload.hint': 'Supports PNG, JPG, JPEG, WebP, GIF',
    'canvas.fit': 'Fit',
    'canvas.copy': 'Copy',
    'canvas.export': 'Export',
    'sheet.customize': 'Customize',
    'ctrl.bg': 'Background',
    'ctrl.bg.gradient': 'Gradient',
    'ctrl.bg.solid': 'Solid',
    'ctrl.bg.mesh': 'Mesh',
    'ctrl.bg.image': 'Image',
    'ctrl.bg.angle': 'Angle',
    'ctrl.bg.custom': 'Custom color',
    'ctrl.bg.upload': 'Upload background image',
    'ctrl.bg.blur': 'Blur',
    'ctrl.padding': 'Padding',
    'ctrl.frame': 'Frame',
    'ctrl.frame.none': 'None',
    'ctrl.frame.browser': 'Browser',
    'ctrl.frame.phone': 'Phone',
    'ctrl.frame.style': 'Style',
    'ctrl.frame.url': 'URL text',
    'ctrl.frame.light': 'Light',
    'ctrl.frame.dark': 'Dark',
    'ctrl.shadow': 'Shadow',
    'ctrl.shadow.size': 'Size',
    'ctrl.shadow.opacity': 'Opacity',
    'ctrl.shadow.color': 'Color',
    'ctrl.border': 'Border & Radius',
    'ctrl.border.radius': 'Radius',
    'ctrl.border.show': 'Show border',
    'ctrl.border.width': 'Width',
    'ctrl.border.color': 'Color',
    'ctrl.border.opacity': 'Opacity',
    'ctrl.export': 'Export',
    'ctrl.export.format': 'Format',
    'ctrl.export.quality': 'Quality',
    'ctrl.export.scale': 'Scale',
    'ctrl.reset': 'Reset all settings',
    'help.title': 'How to use',
    'help.step1.title': 'Upload Screenshot',
    'help.step1.desc': 'Drop or click to upload your screenshot image (PNG, JPG, WebP...).',
    'help.step2.title': 'Customize',
    'help.step2.desc': 'Adjust background, frame, shadow, border and more from the right panel.',
    'help.step3.title': 'Export',
    'help.step3.desc': 'Choose format, scale and click Export to download your beautiful image.',
    'export.processing': 'Processing...',
    'toast.copied': 'Copied to clipboard!',
    'toast.exported': 'Image exported!',
    'toast.reset': 'Settings reset',
    'toast.noimage': 'Please upload an image first',
    'toast.bgimage': 'Background image set',
    'toast.installed': 'App installed!',
    'pwa.banner.title': 'Install Screenshot Beautifier',
    'pwa.banner.desc': 'Add it to your home screen for full-screen, offline-ready access.',
    'pwa.banner.dismiss': 'Not now',
    'pwa.banner.install': 'Install',
    'pwa.ios.title': 'Install on iOS',
    'pwa.ios.step1.title': 'Tap the Share button',
    'pwa.ios.step1.desc': "Find it in Safari's toolbar.",
    'pwa.ios.step2.title': 'Choose "Add to Home Screen"',
    'pwa.ios.step2.desc': "Scroll the share sheet if you don't see it right away.",
    'pwa.ios.step3.title': 'Tap Add',
    'pwa.ios.step3.desc': 'The app icon will appear on your home screen, ready to open full-screen.',
  },
  vi: {
    'upload.title': 'Thả ảnh chụp màn hình vào đây',
    'upload.sub': 'hoặc nhấn để chọn tệp',
    'upload.browse': 'Chọn Tệp',
    'upload.hint': 'Hỗ trợ PNG, JPG, JPEG, WebP, GIF',
    'canvas.fit': 'Vừa khung',
    'canvas.copy': 'Sao chép',
    'canvas.export': 'Xuất ảnh',
    'sheet.customize': 'Tuỳ chỉnh',
    'ctrl.bg': 'Nền',
    'ctrl.bg.gradient': 'Chuyển màu',
    'ctrl.bg.solid': 'Đơn sắc',
    'ctrl.bg.mesh': 'Lưới',
    'ctrl.bg.image': 'Hình ảnh',
    'ctrl.bg.angle': 'Góc',
    'ctrl.bg.custom': 'Màu tuỳ chỉnh',
    'ctrl.bg.upload': 'Tải ảnh nền lên',
    'ctrl.bg.blur': 'Làm mờ',
    'ctrl.padding': 'Khoảng đệm',
    'ctrl.frame': 'Khung',
    'ctrl.frame.none': 'Không',
    'ctrl.frame.browser': 'Trình duyệt',
    'ctrl.frame.phone': 'Điện thoại',
    'ctrl.frame.style': 'Kiểu',
    'ctrl.frame.url': 'Địa chỉ URL',
    'ctrl.frame.light': 'Sáng',
    'ctrl.frame.dark': 'Tối',
    'ctrl.shadow': 'Bóng',
    'ctrl.shadow.size': 'Kích thước',
    'ctrl.shadow.opacity': 'Độ mờ',
    'ctrl.shadow.color': 'Màu sắc',
    'ctrl.border': 'Viền & Bo góc',
    'ctrl.border.radius': 'Bo góc',
    'ctrl.border.show': 'Hiển thị viền',
    'ctrl.border.width': 'Độ dày',
    'ctrl.border.color': 'Màu viền',
    'ctrl.border.opacity': 'Độ mờ',
    'ctrl.export': 'Xuất ảnh',
    'ctrl.export.format': 'Định dạng',
    'ctrl.export.quality': 'Chất lượng',
    'ctrl.export.scale': 'Tỉ lệ',
    'ctrl.reset': 'Đặt lại tất cả',
    'help.title': 'Hướng dẫn sử dụng',
    'help.step1.title': 'Tải ảnh lên',
    'help.step1.desc': 'Thả hoặc nhấn để tải ảnh chụp màn hình lên (PNG, JPG, WebP...).',
    'help.step2.title': 'Tuỳ chỉnh',
    'help.step2.desc': 'Điều chỉnh nền, khung, bóng, viền và nhiều hơn nữa từ bảng điều khiển bên phải.',
    'help.step3.title': 'Xuất ảnh',
    'help.step3.desc': 'Chọn định dạng, tỉ lệ và nhấn Xuất ảnh để tải xuống ảnh đẹp của bạn.',
    'export.processing': 'Đang xử lý...',
    'toast.copied': 'Đã sao chép!',
    'toast.exported': 'Đã xuất ảnh!',
    'toast.reset': 'Đã đặt lại cài đặt',
    'toast.noimage': 'Vui lòng tải ảnh lên trước',
    'toast.bgimage': 'Đã đặt ảnh nền',
    'toast.installed': 'Đã cài đặt ứng dụng!',
    'pwa.banner.title': 'Cài đặt Screenshot Beautifier',
    'pwa.banner.desc': 'Thêm vào màn hình chính để dùng toàn màn hình, hoạt động cả khi mất mạng.',
    'pwa.banner.dismiss': 'Để sau',
    'pwa.banner.install': 'Cài đặt',
    'pwa.ios.title': 'Cài đặt trên iOS',
    'pwa.ios.step1.title': 'Nhấn nút Chia sẻ',
    'pwa.ios.step1.desc': 'Biểu tượng này nằm trên thanh công cụ của Safari.',
    'pwa.ios.step2.title': 'Chọn "Thêm vào MH chính"',
    'pwa.ios.step2.desc': 'Cuộn danh sách chia sẻ nếu bạn chưa thấy ngay.',
    'pwa.ios.step3.title': 'Nhấn Thêm',
    'pwa.ios.step3.desc': 'Biểu tượng ứng dụng sẽ xuất hiện trên màn hình chính, sẵn sàng mở toàn màn hình.',
  }
};

// ── 2. Style Presets ─────────────────────────────────────────
const GRADIENT_PRESETS = [
  { label: 'Iris', value: 'linear-gradient(135deg, #5457E5 0%, #B9B8FF 100%)' },
  { label: 'Sunset', value: 'linear-gradient(135deg, #FF6B6B 0%, #FFE66D 100%)' },
  { label: 'Ocean', value: 'linear-gradient(135deg, #0F2027 0%, #203A43 50%, #2C5364 100%)' },
  { label: 'Peach', value: 'linear-gradient(135deg, #F093FB 0%, #F5576C 100%)' },
  { label: 'Forest', value: 'linear-gradient(135deg, #11998E 0%, #38EF7D 100%)' },
  { label: 'Twilight', value: 'linear-gradient(135deg, #1A1A2E 0%, #16213E 50%, #0F3460 100%)' },
  { label: 'Rose', value: 'linear-gradient(135deg, #FFECD2 0%, #FCB69F 100%)' },
  { label: 'Sky', value: 'linear-gradient(135deg, #89F7FE 0%, #66A6FF 100%)' },
  { label: 'Lavender', value: 'linear-gradient(135deg, #E0C3FC 0%, #8EC5FC 100%)' },
  { label: 'Mint', value: 'linear-gradient(135deg, #84FAB0 0%, #8FD3F4 100%)' },
  { label: 'Candy', value: 'linear-gradient(135deg, #FF9A9E 0%, #FAD0C4 100%)' },
  { label: 'Night', value: 'linear-gradient(135deg, #0C0C1E 0%, #1A1A3E 100%)' },
];

const SOLID_PRESETS = [
  '#5457E5', '#B9B8FF', '#F5576C', '#FFE66D',
  '#11998E', '#0F3460', '#FCB69F', '#84FAB0',
  '#FFFFFF', '#1C1B1F', '#E8EAF6', '#263238',
];

const MESH_PRESETS = [
  {
    label: 'Iris Dream',
    value: 'radial-gradient(at 20% 20%, #5457E5 0px, transparent 50%), radial-gradient(at 80% 80%, #B9B8FF 0px, transparent 50%), radial-gradient(at 50% 50%, #E1E0FF 0px, transparent 60%)'
  },
  {
    label: 'Ocean Breeze',
    value: 'radial-gradient(at 10% 90%, #0F2027 0px, transparent 50%), radial-gradient(at 90% 10%, #2C5364 0px, transparent 50%), radial-gradient(at 50% 50%, #203A43 0px, transparent 60%)'
  },
  {
    label: 'Sunset Glow',
    value: 'radial-gradient(at 30% 70%, #FF6B6B 0px, transparent 50%), radial-gradient(at 70% 30%, #FFE66D 0px, transparent 50%), radial-gradient(at 50% 50%, #F093FB 0px, transparent 60%)'
  },
  {
    label: 'Emerald',
    value: 'radial-gradient(at 20% 80%, #11998E 0px, transparent 50%), radial-gradient(at 80% 20%, #38EF7D 0px, transparent 50%), radial-gradient(at 50% 50%, #84FAB0 0px, transparent 60%)'
  },
  {
    label: 'Rose Quartz',
    value: 'radial-gradient(at 40% 20%, #FFECD2 0px, transparent 50%), radial-gradient(at 60% 80%, #FCB69F 0px, transparent 50%), radial-gradient(at 50% 50%, #FF9A9E 0px, transparent 60%)'
  },
  {
    label: 'Deep Space',
    value: 'radial-gradient(at 20% 20%, #1A1A2E 0px, transparent 50%), radial-gradient(at 80% 80%, #16213E 0px, transparent 50%), radial-gradient(at 50% 50%, #0F3460 0px, transparent 60%)'
  },
  {
    label: 'Cotton Candy',
    value: 'radial-gradient(at 30% 30%, #E0C3FC 0px, transparent 50%), radial-gradient(at 70% 70%, #8EC5FC 0px, transparent 50%), radial-gradient(at 50% 10%, #F5576C 0px, transparent 40%)'
  },
  {
    label: 'Arctic',
    value: 'radial-gradient(at 20% 50%, #89F7FE 0px, transparent 50%), radial-gradient(at 80% 50%, #66A6FF 0px, transparent 50%), radial-gradient(at 50% 90%, #8EC5FC 0px, transparent 40%)'
  },
];

// ── 3. App State ─────────────────────────────────────────────
const DEFAULT_SETTINGS = {
  bgType: 'gradient',
  gradientIndex: 0,
  gradientAngle: 135,
  solidIndex: 0,
  solidCustom: '#5457E5',
  meshIndex: 0,
  bgImageData: null,
  bgBlur: 0,
  padding: 60,
  frameType: 'none',
  browserStyle: 'light',
  browserUrl: 'yourwebsite.com',
  phoneStyle: 'dark',
  shadowEnabled: true,
  shadowSize: 30,
  shadowOpacity: 40,
  shadowColor: '#000000',
  radius: 12,
  borderEnabled: false,
  borderWidth: 1,
  borderColor: '#ffffff',
  borderOpacity: 30,
  exportFormat: 'png',
  exportQuality: 92,
  exportScale: 2,
  theme: 'system',
  lang: 'en',
};

let state = {};
let imageData = null;
let currentZoom = 'fit';

// ── Small utilities ──
function $(id) { return document.getElementById(id); }
function $$(sel) { return document.querySelectorAll(sel); }

function debounce(fn, ms) {
  let t;
  return (...args) => { clearTimeout(t); t = setTimeout(() => fn(...args), ms); };
}

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem('sb_settings') || '{}');
    state = { ...DEFAULT_SETTINGS, ...saved };
  } catch { state = { ...DEFAULT_SETTINGS }; }
}

function saveState() {
  try {
    const toSave = { ...state };
    delete toSave.bgImageData; // don't persist large data URLs
    localStorage.setItem('sb_settings', JSON.stringify(toSave));
  } catch { /* localStorage unavailable (private mode, quota, etc.) — fail silently */ }
}

function showToast(key, icon = 'check_circle') {
  const msg = STRINGS[state.lang]?.[key] || key;
  const el = document.createElement('div');
  el.className = 'toast';
  el.innerHTML = `<span class="material-icons-round">${icon}</span>${msg}`;
  $('toastContainer').appendChild(el);
  setTimeout(() => {
    el.classList.add('toast-out');
    setTimeout(() => el.remove(), 250);
  }, 2200);
}

// ── i18n ──
function applyLang() {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    const str = STRINGS[state.lang]?.[key];
    if (str) el.textContent = str;
  });
  document.documentElement.lang = state.lang;
}

// ── Theme ──
function applyTheme() {
  const t = state.theme;
  const resolved = t === 'system'
    ? (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
    : t;
  document.documentElement.setAttribute('data-theme', resolved);
  const icons = { light: 'light_mode', dark: 'dark_mode', system: 'brightness_auto' };
  $('themeIcon').textContent = icons[t] || 'brightness_auto';
}

function cycleTheme() {
  const order = ['system', 'light', 'dark'];
  const idx = order.indexOf(state.theme);
  state.theme = order[(idx + 1) % order.length];
  applyTheme();
  saveState();
}

// ── Populate swatch grids ──
function buildGradientSwatches() {
  const grid = $('gradientSwatches');
  grid.innerHTML = '';
  GRADIENT_PRESETS.forEach((p, i) => {
    const el = document.createElement('div');
    el.className = 'swatch-item' + (state.gradientIndex === i ? ' active' : '');
    el.style.background = p.value;
    el.title = p.label;
    el.addEventListener('click', () => {
      state.gradientIndex = i;
      grid.querySelectorAll('.swatch-item').forEach((s, j) => s.classList.toggle('active', j === i));
      renderOutput();
      saveState();
    });
    grid.appendChild(el);
  });
}

function buildSolidSwatches() {
  const grid = $('solidSwatches');
  grid.innerHTML = '';
  SOLID_PRESETS.forEach((c, i) => {
    const el = document.createElement('div');
    el.className = 'swatch-item' + (state.solidIndex === i ? ' active' : '');
    el.style.background = c;
    el.style.border = c === '#FFFFFF' ? '2px solid #e0e0e0' : '';
    el.addEventListener('click', () => {
      state.solidIndex = i;
      state.solidCustom = c;
      $('solidColorPicker').value = c;
      grid.querySelectorAll('.swatch-item').forEach((s, j) => s.classList.toggle('active', j === i));
      renderOutput();
      saveState();
    });
    grid.appendChild(el);
  });
}

function buildMeshSwatches() {
  const grid = $('meshSwatches');
  grid.innerHTML = '';
  MESH_PRESETS.forEach((p, i) => {
    const el = document.createElement('div');
    el.className = 'swatch-item' + (state.meshIndex === i ? ' active' : '');
    el.style.background = p.value;
    el.title = p.label;
    el.style.width = '100%';
    el.style.aspectRatio = '1';
    el.addEventListener('click', () => {
      state.meshIndex = i;
      grid.querySelectorAll('.swatch-item').forEach((s, j) => s.classList.toggle('active', j === i));
      renderOutput();
      saveState();
    });
    grid.appendChild(el);
  });
}

// ── Tab / segmented group helpers ──
function setupTabGroup(groupId, onChange) {
  const group = $(groupId);
  if (!group) return;
  group.addEventListener('click', e => {
    const btn = e.target.closest('.tab-btn');
    if (!btn) return;
    group.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    onChange(btn.dataset.tab);
  });
}

function setupSegmentedGroup(groupId, onChange) {
  const group = $(groupId);
  if (!group) return;
  group.addEventListener('click', e => {
    const btn = e.target.closest('.seg-btn');
    if (!btn) return;
    group.querySelectorAll('.seg-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    onChange(btn.dataset.val);
  });
}

function activateSegmented(groupId, val) {
  const group = $(groupId);
  if (!group) return;
  group.querySelectorAll('.seg-btn').forEach(b => b.classList.toggle('active', b.dataset.val === String(val)));
}

function activateTab(groupId, val) {
  const group = $(groupId);
  if (!group) return;
  group.querySelectorAll('.tab-btn').forEach(b => b.classList.toggle('active', b.dataset.tab === val));
}

// ── 4. Render Output ─────────────────────────────────────────
function getBgStyle() {
  if (state.bgType === 'gradient') {
    const preset = GRADIENT_PRESETS[state.gradientIndex]?.value || GRADIENT_PRESETS[0].value;
    return preset.replace(/\d+deg/, state.gradientAngle + 'deg');
  }
  if (state.bgType === 'solid') return state.solidCustom || SOLID_PRESETS[0];
  if (state.bgType === 'mesh') return MESH_PRESETS[state.meshIndex]?.value || MESH_PRESETS[0].value;
  if (state.bgType === 'image' && state.bgImageData) return `url(${state.bgImageData}) center/cover no-repeat`;
  return '#E1E0FF';
}

function renderOutput() {
  if (!imageData) return;

  const bg = $('outputBg');
  const frame = $('outputFrame');
  const browserBar = $('browserBar');
  const phoneBar = $('phoneBar');

  // Background
  bg.style.background = getBgStyle();
  bg.style.padding = state.padding + 'px';

  // Frame corner radius
  frame.style.borderRadius = state.radius + 'px';
  frame.style.overflow = 'hidden';

  // Border
  if (state.borderEnabled) {
    const rgba = hexToRgba(state.borderColor, state.borderOpacity / 100);
    frame.style.border = `${state.borderWidth}px solid ${rgba}`;
  } else {
    frame.style.border = 'none';
  }

  // Shadow
  if (state.shadowEnabled) {
    const rgba = hexToRgba(state.shadowColor, state.shadowOpacity / 100);
    const s = state.shadowSize;
    frame.style.boxShadow = `0 ${s * 0.4}px ${s * 1.2}px ${rgba}`;
  } else {
    frame.style.boxShadow = 'none';
  }

  // Frame type (browser bar / phone notch)
  browserBar.style.display = state.frameType === 'browser' ? 'flex' : 'none';
  phoneBar.style.display = state.frameType === 'phone' ? 'flex' : 'none';
  if (state.frameType === 'browser') {
    browserBar.classList.toggle('dark-frame', state.browserStyle === 'dark');
    $('urlText').textContent = state.browserUrl || 'yourwebsite.com';
  }
  if (state.frameType === 'phone') {
    phoneBar.classList.toggle('light-frame', state.phoneStyle === 'light');
  }

  // Background image blur
  if (state.bgType === 'image') {
    bg.style.backdropFilter = state.bgBlur > 0 ? `blur(${state.bgBlur}px)` : '';
  }
}

function hexToRgba(hex, alpha) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r},${g},${b},${alpha})`;
}

// ── 5. Image Upload / Export / Copy ─────────────────────────
function loadImage(file) {
  if (!file || !file.type.startsWith('image/')) return;
  const reader = new FileReader();
  reader.onload = e => {
    imageData = e.target.result;
    $('outputImage').src = imageData;
    $('uploadZone').style.display = 'none';
    $('canvasWrap').style.display = 'flex';
    $('canvasWrap').style.flexDirection = 'column';
    renderOutput();
    fitZoom();
  };
  reader.readAsDataURL(file);
}

function fitZoom() {
  currentZoom = 'fit';
  $('btnZoomFit').classList.add('active');
  $('btnZoom100').classList.remove('active');
  $('btnZoom50').classList.remove('active');
  const stage = $('canvasStage');
  stage.style.transform = '';
  stage.style.transformOrigin = 'center center';
}

async function doExport() {
  if (!imageData) { showToast('toast.noimage', 'error'); return; }
  $('exportOverlay').style.display = 'flex';
  await new Promise(r => setTimeout(r, 50)); // let the overlay paint before the (blocking) capture
  try {
    const target = $('outputWrapper');
    const scale = state.exportScale;
    const canvas = await html2canvas(target, {
      scale, useCORS: true, allowTaint: true, backgroundColor: null, logging: false,
    });
    const fmt = state.exportFormat;
    const mime = fmt === 'jpg' ? 'image/jpeg' : fmt === 'webp' ? 'image/webp' : 'image/png';
    const q = fmt === 'png' ? 1 : state.exportQuality / 100;
    const url = canvas.toDataURL(mime, q);
    const a = document.createElement('a');
    a.href = url;
    a.download = `screenshot-beautifier.${fmt}`;
    a.click();
    showToast('toast.exported', 'download');
  } catch (err) {
    console.error(err);
    showToast('Export failed', 'error');
  } finally {
    $('exportOverlay').style.display = 'none';
  }
}

async function doCopy() {
  if (!imageData) { showToast('toast.noimage', 'info'); return; }
  try {
    const target = $('outputWrapper');
    const canvas = await html2canvas(target, {
      scale: 2, useCORS: true, allowTaint: true, backgroundColor: null, logging: false,
    });
    canvas.toBlob(async blob => {
      try {
        await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
        showToast('toast.copied', 'content_copy');
      } catch { showToast('Clipboard not supported', 'error'); }
    });
  } catch (err) { console.error(err); }
}

// ── 6. Control panel init + event wiring ─────────────────────
function initControls() {
  activateTab('bgTypeGroup', state.bgType);
  showBgPanel(state.bgType);

  activateTab('frameTypeGroup', state.frameType);
  showFramePanel(state.frameType);

  $('gradientAngle').value = state.gradientAngle;
  $('gradientAngleVal').textContent = state.gradientAngle + '°';

  $('paddingSlider').value = state.padding;
  $('paddingVal').textContent = state.padding + 'px';

  $('shadowToggle').checked = state.shadowEnabled;
  $('shadowSize').value = state.shadowSize;
  $('shadowSizeVal').textContent = state.shadowSize;
  $('shadowOpacity').value = state.shadowOpacity;
  $('shadowOpacityVal').textContent = state.shadowOpacity + '%';
  $('shadowColor').value = state.shadowColor;

  $('radiusSlider').value = state.radius;
  $('radiusVal').textContent = state.radius + 'px';
  $('borderToggle').checked = state.borderEnabled;
  if (state.borderEnabled) $('borderControls').classList.remove('hidden');

  $('borderWidth').value = state.borderWidth;
  $('borderWidthVal').textContent = state.borderWidth + 'px';
  $('borderColor').value = state.borderColor;
  $('borderOpacity').value = state.borderOpacity;
  $('borderOpacityVal').textContent = state.borderOpacity + '%';

  activateSegmented('exportFormatGroup', state.exportFormat);
  activateSegmented('exportScaleGroup', state.exportScale);
  $('exportQuality').value = state.exportQuality;
  $('exportQualityVal').textContent = state.exportQuality + '%';
  toggleQualityRow();

  $('browserUrl').value = state.browserUrl;
  activateSegmented('browserStyleGroup', state.browserStyle);
  activateSegmented('phoneStyleGroup', state.phoneStyle);

  buildGradientSwatches();
  buildSolidSwatches();
  buildMeshSwatches();

  $('solidColorPicker').value = state.solidCustom;

  if (state.bgImageData) showBgImagePreview(state.bgImageData); // not persisted, but restores mid-session
}

function showBgPanel(type) {
  ['gradient', 'solid', 'mesh', 'image'].forEach(t => {
    const el = $(`panel-${t}`);
    if (el) el.classList.toggle('hidden', t !== type);
  });
}

function showFramePanel(type) {
  ['none', 'browser', 'phone'].forEach(t => {
    const el = $(`frame-panel-${t}`);
    if (el) el.classList.toggle('hidden', t !== type);
  });
}

function toggleQualityRow() {
  $('qualityRow').style.display = state.exportFormat !== 'png' ? 'flex' : 'none';
}

function showBgImagePreview(data) {
  $('bgImagePreview').classList.remove('hidden');
  $('bgImageThumb').src = data;
}

function bindEvents() {
  // Upload
  const uploadZone = $('uploadZone');
  const fileInput = $('fileInput');
  uploadZone.addEventListener('click', e => {
    if (e.target.closest('#browseBtn') || e.target === uploadZone || e.target.closest('.upload-content')) {
      fileInput.click();
    }
  });
  fileInput.addEventListener('change', e => loadImage(e.target.files[0]));
  uploadZone.addEventListener('dragover', e => { e.preventDefault(); uploadZone.classList.add('drag-over'); });
  uploadZone.addEventListener('dragleave', () => uploadZone.classList.remove('drag-over'));
  uploadZone.addEventListener('drop', e => {
    e.preventDefault(); uploadZone.classList.remove('drag-over');
    loadImage(e.dataTransfer.files[0]);
  });

  // Paste from clipboard
  document.addEventListener('paste', e => {
    const items = e.clipboardData?.items;
    if (!items) return;
    for (const item of items) {
      if (item.type.startsWith('image/')) { loadImage(item.getAsFile()); break; }
    }
  });

  // Clear image
  $('clearBtn').addEventListener('click', () => {
    imageData = null;
    $('outputImage').src = '';
    $('uploadZone').style.display = '';
    $('canvasWrap').style.display = 'none';
    $('fileInput').value = '';
  });

  // Theme
  $('themeToggle').addEventListener('click', cycleTheme);
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
    if (state.theme === 'system') applyTheme();
  });

  // Language
  $('langToggle').addEventListener('click', () => {
    state.lang = state.lang === 'en' ? 'vi' : 'en';
    applyLang();
    saveState();
    showToast(state.lang === 'en' ? 'English' : 'Tiếng Việt', 'translate');
  });

  // Help dialog
  $('helpBtn').addEventListener('click', () => { $('helpOverlay').style.display = 'flex'; });
  $('closeHelp').addEventListener('click', () => { $('helpOverlay').style.display = 'none'; });
  $('helpOverlay').addEventListener('click', e => { if (e.target === $('helpOverlay')) $('helpOverlay').style.display = 'none'; });

  // BG type tabs
  setupTabGroup('bgTypeGroup', val => {
    state.bgType = val;
    showBgPanel(val);
    renderOutput();
    saveState();
  });

  // Gradient controls
  $('gradientAngle').addEventListener('input', () => {
    state.gradientAngle = +$('gradientAngle').value;
    $('gradientAngleVal').textContent = state.gradientAngle + '°';
    renderOutput();
    saveState();
  });

  // Solid color picker
  $('solidColorPicker').addEventListener('input', () => {
    state.solidCustom = $('solidColorPicker').value;
    renderOutput();
    saveState();
  });

  // Background image
  $('bgImageBtn').addEventListener('click', () => $('bgImageInput').click());
  $('bgImageInput').addEventListener('change', e => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => {
      state.bgImageData = ev.target.result;
      showBgImagePreview(ev.target.result);
      renderOutput();
      showToast('toast.bgimage', 'image');
    };
    reader.readAsDataURL(file);
  });
  $('removeBgImage').addEventListener('click', () => {
    state.bgImageData = null;
    $('bgImagePreview').classList.add('hidden');
    $('bgImageThumb').src = '';
    $('bgImageInput').value = '';
    renderOutput();
  });
  $('bgBlur').addEventListener('input', () => {
    state.bgBlur = +$('bgBlur').value;
    $('bgBlurVal').textContent = state.bgBlur + 'px';
    renderOutput();
    saveState();
  });

  // Padding
  $('paddingSlider').addEventListener('input', () => {
    state.padding = +$('paddingSlider').value;
    $('paddingVal').textContent = state.padding + 'px';
    renderOutput();
    saveState();
  });

  // Frame
  setupTabGroup('frameTypeGroup', val => {
    state.frameType = val;
    showFramePanel(val);
    renderOutput();
    saveState();
  });
  setupSegmentedGroup('browserStyleGroup', val => { state.browserStyle = val; renderOutput(); saveState(); });
  $('browserUrl').addEventListener('input', debounce(() => {
    state.browserUrl = $('browserUrl').value;
    renderOutput();
    saveState();
  }, 300));
  setupSegmentedGroup('phoneStyleGroup', val => { state.phoneStyle = val; renderOutput(); saveState(); });

  // Shadow
  $('shadowToggle').addEventListener('change', () => { state.shadowEnabled = $('shadowToggle').checked; renderOutput(); saveState(); });
  $('shadowSize').addEventListener('input', () => {
    state.shadowSize = +$('shadowSize').value;
    $('shadowSizeVal').textContent = state.shadowSize;
    renderOutput();
    saveState();
  });
  $('shadowOpacity').addEventListener('input', () => {
    state.shadowOpacity = +$('shadowOpacity').value;
    $('shadowOpacityVal').textContent = state.shadowOpacity + '%';
    renderOutput();
    saveState();
  });
  $('shadowColor').addEventListener('input', () => { state.shadowColor = $('shadowColor').value; renderOutput(); saveState(); });

  // Border / radius
  $('radiusSlider').addEventListener('input', () => {
    state.radius = +$('radiusSlider').value;
    $('radiusVal').textContent = state.radius + 'px';
    renderOutput();
    saveState();
  });
  $('borderToggle').addEventListener('change', () => {
    state.borderEnabled = $('borderToggle').checked;
    $('borderControls').classList.toggle('hidden', !state.borderEnabled);
    renderOutput();
    saveState();
  });
  $('borderWidth').addEventListener('input', () => {
    state.borderWidth = +$('borderWidth').value;
    $('borderWidthVal').textContent = state.borderWidth + 'px';
    renderOutput();
    saveState();
  });
  $('borderColor').addEventListener('input', () => { state.borderColor = $('borderColor').value; renderOutput(); saveState(); });
  $('borderOpacity').addEventListener('input', () => {
    state.borderOpacity = +$('borderOpacity').value;
    $('borderOpacityVal').textContent = state.borderOpacity + '%';
    renderOutput();
    saveState();
  });

  // Export settings
  setupSegmentedGroup('exportFormatGroup', val => { state.exportFormat = val; toggleQualityRow(); saveState(); });
  setupSegmentedGroup('exportScaleGroup', val => { state.exportScale = +val; saveState(); });
  $('exportQuality').addEventListener('input', () => {
    state.exportQuality = +$('exportQuality').value;
    $('exportQualityVal').textContent = state.exportQuality + '%';
    saveState();
  });

  // Export / copy actions
  $('exportBtn').addEventListener('click', doExport);
  $('exportBtnBottom').addEventListener('click', doExport);
  $('copyBtn').addEventListener('click', doCopy);
  $('mobileFab').addEventListener('click', doExport);

  // Zoom controls
  $('btnZoomFit').addEventListener('click', () => {
    currentZoom = 'fit';
    [$('btnZoomFit'), $('btnZoom100'), $('btnZoom50')].forEach(b => b.classList.remove('active'));
    $('btnZoomFit').classList.add('active');
    $('canvasStage').style.transform = 'scale(1)';
    $('canvasStage').style.transformOrigin = 'center center';
    $('canvasViewport').style.alignItems = 'center';
  });
  $('btnZoom100').addEventListener('click', () => {
    [$('btnZoomFit'), $('btnZoom100'), $('btnZoom50')].forEach(b => b.classList.remove('active'));
    $('btnZoom100').classList.add('active');
    $('canvasStage').style.transform = 'none';
  });
  $('btnZoom50').addEventListener('click', () => {
    [$('btnZoomFit'), $('btnZoom100'), $('btnZoom50')].forEach(b => b.classList.remove('active'));
    $('btnZoom50').classList.add('active');
    $('canvasStage').style.transform = 'scale(0.5)';
    $('canvasStage').style.transformOrigin = 'top center';
  });

  // Reset
  $('resetBtn').addEventListener('click', () => {
    if (!confirm('Reset all settings?')) return;
    const { lang, theme } = state;
    state = { ...DEFAULT_SETTINGS, lang, theme };
    saveState();
    initControls();
    renderOutput();
    showToast('toast.reset', 'restart_alt');
  });

  // Top bar elevation on scroll
  window.addEventListener('scroll', () => {
    $('topBar').classList.toggle('scrolled', window.scrollY > 0);
  });

  bindSheetEvents();
  bindInstallEvents();
}

// ── 7. Mobile bottom-sheet behaviour ──────────────────────────
// Below 768px the controls panel becomes a draggable-feeling
// Material bottom sheet (see the CSS "Responsive" section). This
// just toggles the `expanded` / `sheet-open` classes that drive it.
function setSheetExpanded(expanded) {
  $('controlsPanel').classList.toggle('expanded', expanded);
  document.body.classList.toggle('sheet-open', expanded);
  $('sheetHandle').setAttribute('aria-expanded', String(expanded));
}

function bindSheetEvents() {
  $('sheetHandle').addEventListener('click', () => {
    const isExpanded = $('controlsPanel').classList.contains('expanded');
    setSheetExpanded(!isExpanded);
  });
  $('sheetBackdrop').addEventListener('click', () => setSheetExpanded(false));
}

// ── 8. PWA install flow ───────────────────────────────────────
// Chromium browsers fire `beforeinstallprompt`; we stash the event
// and trigger it later from either the top-bar button or the
// dismissible banner. iOS Safari has no such API, so we detect it
// separately and show manual "Add to Home Screen" instructions.
let deferredInstallPrompt = null;
const INSTALL_DISMISS_KEY = 'sb_install_dismissed';

function isStandalone() {
  return window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
}

function isIos() {
  return /iphone|ipad|ipod/i.test(navigator.userAgent);
}

function maybeShowInstallBanner() {
  if (localStorage.getItem(INSTALL_DISMISS_KEY)) return;
  $('installBanner').hidden = false;
}

function dismissInstallUi() {
  $('installBanner').hidden = true;
  try { localStorage.setItem(INSTALL_DISMISS_KEY, '1'); } catch { /* ignore */ }
}

async function triggerInstall() {
  if (deferredInstallPrompt) {
    deferredInstallPrompt.prompt();
    const { outcome } = await deferredInstallPrompt.userChoice;
    deferredInstallPrompt = null;
    $('installBtn').hidden = true;
    $('installBanner').hidden = true;
    if (outcome === 'accepted') showToast('toast.installed', 'check_circle');
  } else if (isIos()) {
    $('iosInstallOverlay').style.display = 'flex';
  }
}

function bindInstallEvents() {
  $('installBtn').addEventListener('click', triggerInstall);
  $('installBannerInstall').addEventListener('click', triggerInstall);
  $('installBannerDismiss').addEventListener('click', dismissInstallUi);
  $('closeIosInstall').addEventListener('click', () => { $('iosInstallOverlay').style.display = 'none'; });
  $('iosInstallOverlay').addEventListener('click', e => {
    if (e.target === $('iosInstallOverlay')) $('iosInstallOverlay').style.display = 'none';
  });
}

function initInstallUi() {
  if (isStandalone()) return; // already running as an installed app — nothing to offer

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    $('installBtn').hidden = false;
    maybeShowInstallBanner();
  });

  window.addEventListener('appinstalled', () => {
    $('installBtn').hidden = true;
    $('installBanner').hidden = true;
    deferredInstallPrompt = null;
    showToast('toast.installed', 'check_circle');
  });

  // iOS never fires beforeinstallprompt, so surface the button
  // immediately and rely on triggerInstall()'s manual-steps dialog.
  if (isIos()) {
    $('installBtn').hidden = false;
    maybeShowInstallBanner();
  }
}

// ── 9. Boot sequence ──────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  loadState();
  applyTheme();
  applyLang();

  // Simulated skeleton loading — a brief, intentional pause so the
  // control panel doesn't just "pop in" once fonts/icons settle.
  setTimeout(() => {
    $('skeletonGroup').style.display = 'none';
    const inner = $('controlsInner');
    inner.style.opacity = '0';
    inner.style.display = 'block';
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        inner.style.transition = 'opacity 400ms ease';
        inner.style.opacity = '1';
        initControls();
      });
    });
  }, 800);

  bindEvents();
  initInstallUi();

  setTimeout(() => { $('splash').classList.add('hidden'); }, 1200);
});

// Register the service worker for offline support + installability.
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js').catch(() => { /* offline support is a bonus, not required */ });
  });
}
