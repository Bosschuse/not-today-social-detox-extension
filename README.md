# 🌿 Facebook Detox

A tiny Chrome extension for taking a break from the scroll. Every time you try to open Facebook, it intercepts the tab and replaces it with a fun, motivational detox page — random GIFs, rotating pep-talks, and a counter tracking how many times you've resisted.

Your tabs are never closed — Facebook is just swapped out for a friendly nudge to go do something that actually matters.

## ✨ Features

- **Blocks Facebook, Messenger & fb.com** the moment a tab tries to load them.
- **Never kills your tabs** — it redirects the page instead of closing it.
- **Lively detox page** with a random GIF, rotating headlines, and an animated background.
- **Resistance counter** — see how many visits you've blocked, in the page and in the toolbar popup.
- **Graceful fallback** — a bouncing emoji shows if a GIF can't load.

## 📦 Installation

1. Clone or download this repo.
2. Open `chrome://extensions` in Chrome.
3. Turn on **Developer mode** (top-right).
4. Click **Load unpacked** and select this folder.
5. Try opening `facebook.com` — you'll be greeted with the detox page instead. 💪

## ⚙️ Customizing

- **Blocked sites:** edit `BLOCKED_HOSTS` in `background.js`.
- **Messages & GIFs:** edit `LINES` and `GIFS` in `blocked.js`.
- **Use your own GIFs offline:** drop `.gif` files into a `gifs/` folder and reference them with `chrome.runtime.getURL("gifs/yourfile.gif")`.

## 🛠️ Built with

Manifest V3 · `webNavigation` + `tabs` APIs · `chrome.storage` · plain HTML/CSS/JS — no dependencies, no build step.

## 📄 License

MIT — do whatever helps you log off. 🌿
