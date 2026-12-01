/* Shared preferences and cancellable round timers. No network dependency. */
(() => {
  'use strict';
  const memory = new Map();
  window.GameStore = {
    getItem(key) { try { return localStorage.getItem(key) ?? memory.get(key) ?? null; } catch (_) { return memory.get(key) ?? null; } },
    setItem(key, value) { memory.set(key, String(value)); try { localStorage.setItem(key, String(value)); } catch (_) {} },
    removeItem(key) { memory.delete(key); try { localStorage.removeItem(key); } catch (_) {} }
  };
  window.GamePrefs = {
    get paused() { return document.hidden || !!document.querySelector('dialog[open]'); }
  };
  const commonUrl = document.currentScript?.src || location.href;
  const heartUrl = new URL('assets/ui/heart-pixel.svg', commonUrl).href;
  const stickerBase = new URL('assets/ui/stickers/', commonUrl);
  window.GameStickers = {
    create(name, className = 'sticker-icon') {
      const image = document.createElement('img');
      image.src = new URL(`${name}.svg`, stickerBase).href;
      image.alt = '';
      image.className = className;
      image.setAttribute('aria-hidden', 'true');
      return image;
    },
    render(target, name, text) {
      target.replaceChildren(this.create(name), document.createTextNode(text ? ` ${text}` : ''));
    }
  };
  window.GameHearts = {
    render(target, lives, total = 3) {
      if (!target) return;
      const remaining = Math.max(0, Math.min(total, Number(lives) || 0));
      target.replaceChildren();
      target.classList.add('pixel-hearts');
      for (let index = 0; index < total; index++) {
        const heart = document.createElement('img');
        heart.src = heartUrl;
        heart.alt = '';
        heart.className = `pixel-heart ${index < remaining ? 'is-full' : 'is-empty'}`;
        heart.setAttribute('aria-hidden', 'true');
        target.appendChild(heart);
      }
      target.setAttribute('aria-label', `${remaining} ${remaining === 1 ? 'vida' : 'vidas'}`);
    }
  };
  window.GameScore = {
    pointsPerAnswer: 100,
    add(score, correctAnswers = 1) {
      return (Number(score) || 0) + this.pointsPerAnswer * Math.max(0, Number(correctAnswers) || 0);
    },
    accuracy(correctAnswers, attempts) {
      const total = Math.max(0, Number(attempts) || 0);
      return total ? Math.round((Math.max(0, Number(correctAnswers) || 0) / total) * 100) : 100;
    },
    stars(correctAnswers, attempts) {
      const accuracy = this.accuracy(correctAnswers, attempts);
      return accuracy >= 90 ? 3 : accuracy >= 70 ? 2 : 1;
    }
  };
  window.GameStars = {
    render(target, earned, total = 3) {
      if (!target) return;
      const count = Math.max(0, Math.min(total, Number(earned) || 0));
      target.replaceChildren();
      for (let index = 0; index < total; index++) target.appendChild(GameStickers.create('star', 'sticker-star'));
      target.setAttribute('aria-label', `${count} de ${total} estrelas`);
    }
  };
  const pending = new Set();
  window.GameSession = {
    after(callback, delay) {
      const token = {remaining: delay, previous: performance.now(), id: null};
      function tick() {
        const now = performance.now();
        if (!GamePrefs.paused) token.remaining -= Math.min(now - token.previous, 100);
        token.previous = now;
        if (token.remaining <= 0) { pending.delete(token); callback(); }
        else token.id = setTimeout(tick, 40);
      }
      pending.add(token); token.id = setTimeout(tick, 40); return token;
    },
    cancel() { pending.forEach(token => clearTimeout(token.id)); pending.clear(); }
  };
})();
