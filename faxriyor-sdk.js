/**
 * Faxriyor SDK — masofaviy bo'lim sahifalari uchun.
 * Sahifaga ulang: <script src="faxriyor-sdk.js"></script>
 *
 *   await Faxriyor.ready;                       // kengaytma bilan bog'lanish
 *   await Faxriyor.library.addItems('Bayram', ['🎄', 'Salom!', 'https://.../a.png']);
 *   await Faxriyor.snow.command('burst');       // joriy saytda qor portlashi
 *
 * Sahifa kengaytmadan tashqarida ochilsa, Faxriyor.connected === false bo'ladi.
 */
(function () {
  'use strict';
  const pending = new Map();
  let seq = 0;
  let resolveReady;
  const inFrame = window.parent && window.parent !== window;

  const api = {
    connected: false,
    info: null,
    theme: null,
    ready: new Promise((resolve) => { resolveReady = resolve; }),

    call(method, params) {
      if (!inFrame) return Promise.reject(new Error('Faxriyor kengaytmasi ichida ochilmagan'));
      const id = `r${++seq}`;
      return new Promise((resolve, reject) => {
        const timer = setTimeout(() => {
          pending.delete(id);
          reject(new Error(`Javob kelmadi: ${method}`));
        }, 30000);
        pending.set(id, { resolve, reject, timer });
        window.parent.postMessage({ faxriyor: 'request', id, method, params }, '*');
      });
    },

    library: {
      list: () => api.call('library.list'),
      addItems: (folder, items) => api.call('library.addItems', { folder, items }),
      removeItem: (folder, itemId) => api.call('library.removeItem', { folder, itemId }),
      setFolderActive: (folder, active) => api.call('library.setFolderActive', { folder, active }),
      setOptions: (options) => api.call('library.setOptions', options)
    },
    snow: {
      getSettings: () => api.call('snow.getSettings'),
      setSettings: (settings) => api.call('snow.setSettings', settings),
      /** start | stop | burst | wind | glyphs | gif | clearEffects */
      command: (command, params, scope) => api.call('snow.command', { command, params, scope })
    },
    storage: {
      get: () => api.call('storage.get'),
      set: (data) => api.call('storage.set', data)
    },
    apiKeys: {
      get: (name) => api.call('apiKeys.get', { name })
    },
    ui: {
      openTab: (url) => api.call('ui.openTab', { url }),
      close: () => api.call('ui.close')
    }
  };

  /**
   * Kengaytmaning joriy dizayni (Kun / Tun / Shimol yog'dusi): <html data-faxriyor-theme="day|night|aurora">
   * va CSS o'zgaruvchilari (--fx-text, --fx-accent, --fx-gradient, ...). Bo'lim sahifasi ulardan
   * foydalansa, kengaytma bilan bir xil ko'rinadi. Har almashganda "faxriyor:theme" hodisasi keladi.
   */
  function applyTheme(theme) {
    if (!theme || typeof theme !== 'object') return;
    const root = document.documentElement;
    root.dataset.faxriyorTheme = String(theme.name || '');
    for (const [name, value] of Object.entries(theme.vars || {})) {
      if (/^--fx-[a-z0-9-]+$/.test(name) && typeof value === 'string') root.style.setProperty(name, value);
    }
    api.theme = theme;
    window.dispatchEvent(new CustomEvent('faxriyor:theme', { detail: theme }));
  }

  window.addEventListener('message', (event) => {
    if (event.source !== window.parent) return;
    if (!/^chrome-extension:\/\/|^moz-extension:\/\//.test(event.origin)) return;
    const msg = event.data || {};
    if (msg.faxriyor === 'hello') {
      api.connected = true;
      api.info = msg;
      api.origin = event.origin;
      applyTheme(msg.theme);
      resolveReady(msg);
    } else if (msg.faxriyor === 'theme') {
      applyTheme(msg.theme);
    } else if (msg.faxriyor === 'response' && pending.has(msg.id)) {
      const p = pending.get(msg.id);
      pending.delete(msg.id);
      clearTimeout(p.timer);
      if (msg.ok) p.resolve(msg.result);
      else p.reject(new Error(msg.error));
    }
  });

  if (!inFrame) resolveReady(null);
  window.Faxriyor = api;
})();
