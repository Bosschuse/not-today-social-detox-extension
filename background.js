// Facebook Detox — closes any tab that tries to load a blocked social site.

const BLOCKED_HOSTS = [
  "facebook.com",
  "www.facebook.com",
  "m.facebook.com",
  "web.facebook.com",
  "fb.com",
  "www.fb.com",
  "messenger.com",
  "www.messenger.com",
];

function isBlocked(urlString) {
  try {
    const host = new URL(urlString).hostname.toLowerCase();
    return BLOCKED_HOSTS.some((h) => host === h || host.endsWith("." + h));
  } catch (e) {
    return false;
  }
}

async function bumpCounter() {
  const { blockedCount = 0 } = await chrome.storage.local.get("blockedCount");
  await chrome.storage.local.set({ blockedCount: blockedCount + 1 });
}

async function handle(tabId, url) {
  if (!isBlocked(url)) return;
  await bumpCounter();

  // Never close the tab — just replace Facebook with the detox page.
  chrome.tabs.update(tabId, { url: chrome.runtime.getURL("blocked.html") });
}

// Fires the moment a navigation begins — catches it before the page loads.
chrome.webNavigation.onBeforeNavigate.addListener((details) => {
  if (details.frameId !== 0) return; // top frame only
  handle(details.tabId, details.url);
});

// Backstop: catch URL changes (e.g. SPA redirects) the early hook misses.
chrome.tabs.onUpdated.addListener((tabId, changeInfo) => {
  if (changeInfo.url) handle(tabId, changeInfo.url);
});
