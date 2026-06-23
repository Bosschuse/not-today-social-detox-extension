// Fun, randomized detox page.

// Punchy headlines + matching one-liners. One pair is picked at random.
const LINES = [
  { title: "🌿 Not today.", msg: "You're on a detox. Go do something that actually matters." },
  { title: "🚫 Nope!", msg: "Facebook can wait. Your goals can't." },
  { title: "💪 Stay strong!", msg: "That scroll was about to steal an hour of your life." },
  { title: "🧠 Touch grass.", msg: "Real life is happening outside this tab." },
  { title: "✋ Caught you!", msg: "Close this, take a breath, and get back to it." },
  { title: "🎯 Focus mode.", msg: "Future-you is grateful you turned back." },
  { title: "🔥 You got this!", msg: "Another scroll dodged. Keep the streak alive." },
];

// Animated GIFs (Giphy direct URLs). Swap in any you like, or drop your own
// .gif into a gifs/ folder and use chrome.runtime.getURL("gifs/yours.gif").
const GIFS = [
  "https://media.giphy.com/media/3o7aCSPqXE5C6T8tBC/giphy.gif", // no / shaking head
  "https://media.giphy.com/media/l46Cy1rHbQ92uuLXa/giphy.gif", // dramatic no
  "https://media.giphy.com/media/3o6Mb5Z1HnGMZH5RxC/giphy.gif", // thumbs up / you got this
  "https://media.giphy.com/media/26FPJGjhefSJuaRhu/giphy.gif",  // celebrate
  "https://media.giphy.com/media/l0HlBO7eyXzSZkJri/giphy.gif",  // nope cat
];

function pick(arr) {
  // No Math.random restriction here — this runs in a normal page context.
  return arr[Math.floor(Math.random() * arr.length)];
}

const line = pick(LINES);
document.getElementById("title").textContent = line.title;
document.getElementById("message").textContent = line.msg;

const gif = document.getElementById("gif");
gif.src = pick(GIFS);
// If a GIF fails to load (offline, link rot), swap in a bouncing emoji.
gif.addEventListener("error", () => {
  const fallback = document.createElement("div");
  fallback.className = "emoji-fallback";
  fallback.textContent = "🙅";
  gif.replaceWith(fallback);
});

chrome.storage.local.get("blockedCount").then(({ blockedCount = 0 }) => {
  document.getElementById("count").textContent = blockedCount;
});
