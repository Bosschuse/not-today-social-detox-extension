chrome.storage.local.get("blockedCount").then(({ blockedCount = 0 }) => {
  document.getElementById("count").textContent = blockedCount;
});
