(() => {
  const card = document.querySelector('#support .address');
  if (!card) return;
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'address';
  button.append(...card.childNodes);
  const label = button.querySelector('small');
  const address = button.querySelector('.email-value');
  const value = address.textContent.trim();
  const copy = {
    ru: ['Скопировать адрес', 'Почта скопирована', 'Скопируй выделенный адрес'],
    en: ['Copy email address', 'Email copied', 'Copy the selected address'],
    'zh-Hans': ['复制邮箱地址', '邮箱地址已复制', '请手动复制选中的地址'],
    'pt-BR': ['Copiar e-mail', 'E-mail copiado', 'Copie o endereço selecionado']
  };
  const messages = copy[document.documentElement.lang] || copy.en;
  const original = label.textContent;
  button.title = messages[0];
  button.setAttribute('aria-label', messages[0] + ' ' + value);
  button.insertAdjacentHTML('beforeend','<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><rect x="8" y="8" width="13" height="13" rx="3"/><path d="M15 5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2"/></svg>');
  card.replaceWith(button);
  let timer;
  button.addEventListener('click', async () => {
    let copied = false;
    try {
      await navigator.clipboard.writeText(value);
      copied = true;
    } catch {
      const range = document.createRange();
      range.selectNodeContents(address);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      try { copied = document.execCommand('copy'); } catch {}
      if (copied) selection.removeAllRanges();
    }
    clearTimeout(timer);
    label.textContent = messages[copied ? 1 : 2];
    button.classList.toggle('done',copied);
    timer = setTimeout(() => {
      label.textContent = original;
      button.classList.remove('done');
    },copied ? 2600 : 7000);
  });
})();
