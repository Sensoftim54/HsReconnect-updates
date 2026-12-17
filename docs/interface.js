(() => {
const phrases = [
  [
    "Вернись в таверну",
    "одной кнопкой",
    "Пропускай долгие бои в «Полях сражений» без перезапуска игры. Реконнект бесплатный, ключ и Deck Tracker не нужны.",
    "С ключом можно смотреть бои на скорости ×5 и быстрее разыгрывать карты.",
    "Установка",
    "Как это работает",
    "Бесплатно",
    "С ключом",
    "Смотреть гайд",
    "Реконнект",
    "Бой ×5",
    "Карты",
    "Поделиться",
    "Ссылка скопирована",
    "Скопируй ссылку",
    "Права и файлы игры",
    "Все инструкции",
    "Скачать для Windows",
    "Купить ключ",
    "Играете в дуо?",
    "Отправь напарнику ссылку на бесплатный реконнект для Windows.",
    "Скопировать ссылку",
    "Смотреть на YouTube",
    "Видео на русском",
    "Начать с установки",
    "Открыть страницу загрузки"
  ],
  [
    "Back to the tavern",
    "in one click",
    "Skip long fights in Hearthstone Battlegrounds without restarting the game. Reconnect is free. No key or Deck Tracker needed.",
    "A key unlocks 5× combat playback and faster card animations.",
    "Installation",
    "See it in action",
    "Free",
    "With a key",
    "Watch guide",
    "Reconnect",
    "5× combat",
    "Cards",
    "Share",
    "Link copied",
    "Copy this link",
    "Permissions & game files",
    "All guides",
    "Download for Windows",
    "Buy a key",
    "Playing Duos?",
    "Send your teammate a link to the free Windows reconnect tool.",
    "Copy link",
    "Watch on YouTube",
    "English video",
    "Start with setup",
    "Open download page"
  ],
  [
    "一键重连",
    "回到酒馆",
    "无需重启《炉石传说》即可跳过漫长的战斗动画。重连免费，无需密钥或记牌器。",
    "激活密钥后，可以 5 倍速观看战斗并加快出牌动画。",
    "安装",
    "实战演示",
    "免费",
    "需要密钥",
    "观看英文教程",
    "重连",
    "5 倍速战斗",
    "出牌",
    "分享",
    "链接已复制",
    "复制此链接",
    "权限和游戏文件",
    "查看详情",
    "下载 Windows 版",
    "购买密钥",
    "和好友一起玩双打？",
    "把 Windows 免费重连工具的链接发给队友。",
    "复制链接",
    "在 YouTube 观看",
    "英文视频",
    "安装说明",
    "前往下载页面"
  ],
  [
    "Volte à taverna",
    "com um clique",
    "Pule combates longos nos Campos de Batalha sem reiniciar o Hearthstone. A reconexão é grátis e dispensa chave e Deck Tracker.",
    "Com uma chave, veja o combate em 5× e acelere as animações das cartas.",
    "Instalação",
    "Veja como funciona",
    "Grátis",
    "Com chave",
    "Ver guia em inglês",
    "Reconexão",
    "Combate 5×",
    "Cartas",
    "Compartilhar",
    "Link copiado",
    "Copie o link",
    "Permissões e arquivos",
    "Saiba mais",
    "Baixar para Windows",
    "Comprar chave",
    "Joga em Duplas?",
    "Envie ao seu parceiro o link da reconexão grátis para Windows.",
    "Copiar link",
    "Ver no YouTube",
    "Vídeo em inglês",
    "Como instalar",
    "Página de download"
  ]
];
const home = document.body.classList.contains('home');
const qs = s => document.querySelector(s);
const all = s => document.querySelectorAll(s);
const locales = ['ru','en','zh-Hans','pt-BR'];
const paths = ['', 'en/', 'zh-hans/', 'pt-br/'];
const base = '/HsReconnect-updates/';
const browserLang = navigator.language.split('-')[0].toLowerCase();
let i = locales.indexOf(document.documentElement.lang);
if (home) {
  i = ({ru:0, en:1, zh:2, pt:3})[browserLang] ?? 1;
  try {
    const choice = locales.indexOf(localStorage.getItem('hs-language'));
    if (choice >= 0) i = choice;
  } catch {}
  document.documentElement.lang = locales[i];
}
if (i < 0) i = 1;
const w = phrases[i];
const page = base + paths[i];
// Resolve the profile link with the same language preferences as the home page.
// No identifying parameters or invite tokens are copied to another device.
if (home && location.pathname === '/' && location.search === '?source=youtube' && !location.hash) {
  location.replace(page + '?source=youtube');
  return;
}
const downloads = qs('.downloads');
if (downloads) {
  const labels = [
    ['Сохранить ссылку для ПК', 'Ссылка скопирована. Отправь её себе и открой на ПК.', 'Скопируй ссылку для ПК'],
    ['Save link for PC', 'Link copied. Send it to yourself and open it on your PC.', 'Copy the link for your PC'],
    ['保存电脑版链接', '链接已复制。发送给自己，然后在电脑上打开。', '复制电脑版链接'],
    ['Salvar link para o PC', 'Link copiado. Envie para você e abra no PC.', 'Copie o link para o PC']
  ][i];
  const wrap = document.createElement('div');
  wrap.className = 'pc-transfer';
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.textContent = labels[0];
  const status = document.createElement('div');
  status.setAttribute('role', 'status');
  wrap.append(btn, status);
  downloads.before(wrap);
  btn.addEventListener('click', async () => {
    const url = new URL(page, location.origin);
    if (new URL(location.href).searchParams.get('source') === 'youtube') {
      url.searchParams.set('source', 'youtube');
    }
    status.replaceChildren();
    try {
      await navigator.clipboard.writeText(url.href);
      status.textContent = labels[1];
    } catch {
      const field = document.createElement('input');
      field.readOnly = true;
      field.value = url.href;
      field.setAttribute('aria-label', labels[2]);
      status.append(labels[2], field);
      field.focus();
      field.select();
    }
  });
}
const voice = i === 0 ? 'ru' : 'en';
const guide = base + (i === 0 ? '' : 'en/') + 'guides/windows-setup/#video';
all('nav a[hreflang]').forEach(a => {
  if (home && a.hreflang === locales[i]) a.classList.add('current');
  a.addEventListener('click', () => {
    try { localStorage.setItem('hs-language',a.hreflang); } catch {}
  });
});
if (home) {
  all('[data-word]').forEach(el => el.textContent = w[el.dataset.word]);
  all('[data-path]').forEach(el => el.href = page + el.dataset.path);
  qs('.duos h2').textContent = w[19];
  qs('.duos p').textContent = w[20];
  qs('.duos span').textContent = w[21];
  qs('.share span').textContent = w[12];
  qs('.play b').textContent = w[8];
  qs('.play time').textContent = i === 0 ? '2:23' : '2:24';
  qs('.play').href = guide;
  all('[data-seek] span').forEach((el,j) => el.textContent = w[j+9]);
  const get = qs('#get');
  get.href = page;
  // The localized release page remains the only source for the portable version.
  fetch(page, {cache:'no-cache'}).then(res => {
    if (!res.ok) throw Error('No release page');
    return res.text();
  }).then(html => {
    const doc = new DOMParser().parseFromString(html, 'text/html');
    const zip = doc.querySelector('.downloads .button:not(.purchase)');
    const version = zip?.querySelector('.version')?.textContent;
    const url = zip?.getAttribute('href') || '';
    if (version && /^https:\/\/raw\.githubusercontent\.com\/Sensoftim54\/HsReconnect-updates\/main\/HsReconnect-portable-\d+\.\d+\.\d+\.zip$/.test(url)) {
      get.href = url;
      get.querySelector('.version').textContent = version;
    }
  }).catch(() => { get.href = page; });
}
qs('.duos').hidden = false;
all('.js-share').forEach(button => {
  button.hidden = false;
  const label = button.querySelector('span');
  const original = label.textContent;
  let timer;
  label.setAttribute('aria-live','polite');
  button.addEventListener('click', async () => {
    const url = new URL(page, location.origin).href;
    if (button.classList.contains('share') && navigator.share) {
      try { await navigator.share({title:'HsReconnect',url}); return; }
      catch (err) { if(err.name === 'AbortError') return; }
    }
    try {
      await navigator.clipboard.writeText(url);
      clearTimeout(timer);
      label.textContent = w[13];
      timer = setTimeout(() => { label.textContent = original; },2400);
    } catch { window.prompt(w[14],url); }
  });
});
const player = qs('.screen');
let video;
function playAt(time) {
  if (!video) {
    video = document.createElement('video');
    video.controls = true;
    video.playsInline = true;
    video.muted = true;
    video.setAttribute('aria-label',w[23]);
    const track = document.createElement('track');
    track.kind = 'captions';
    track.srclang = voice;
    track.label = voice === 'ru' ? 'Русский' : 'English';
    track.src = base+'assets/setup-'+voice+'-0.9.32.vtt?v=2';
    track.default = true;
    video.append(track);
    video.src = base+'assets/setup-'+voice+'-0.9.32.mp4?v=3';
    player.replaceChildren(video);
    video.addEventListener('error',() => {
      const fallback = document.createElement('a');
      fallback.href = guide;
      fallback.textContent = w[8]+' ↗';
      player.replaceChildren(fallback);
      qs('.chapters').hidden = true;
    });
  }
  video.dataset.target = String(time);
  if (video.readyState >= 1) video.currentTime = time;
  else video.addEventListener('loadedmetadata', () => {
    video.currentTime = Number(video.dataset.target);
  }, {once:true});
  video.play().catch(() => {});
}
qs('.play').addEventListener('click',e => {
  if(e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
  e.preventDefault();
  playAt(0);
});
qs('.chapters').hidden = false;
all('[data-seek]').forEach(b => {
  b.setAttribute('aria-label',w[23]+' · '+b.textContent);
  b.addEventListener('click',() => playAt(Number(b.dataset.seek)));
});
const menu = qs('.language');
if (menu) {
  document.addEventListener('click', e => { if (!menu.contains(e.target)) menu.open = false; });
  document.addEventListener('keydown',e => { if(e.key === 'Escape' && menu.open){menu.open=false;menu.querySelector('summary').focus();} });
}

})();
