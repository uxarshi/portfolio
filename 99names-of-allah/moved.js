/* The book used to be at uxarshi.com/beautiful-names-of-Allah/. The page there now leads here, and brings along what
   the reader's browser kept for the book: the bookmark and the choice of sound. What is already kept here stays. */
(() => {
  const found = location.hash.match(/[#&]moved=([^&]*)/);
  if (!found) return;
  const rest = location.hash.replace(found[0], "").replace(/^&/, "#");
  history.replaceState(history.state, "", location.pathname + location.search + rest);
  const right = {
    "beautiful-names-bookmark": v => /^[a-z0-9-]{1,30}$/.test(JSON.parse(v).at),
    "beautiful-names-sound": v => /^(on|off)$/.test(v),
    "beautiful-names-nudged": v => v === "1"
  };
  try {
    const kept = JSON.parse(decodeURIComponent(found[1]));
    for (const key in right)
      if (typeof kept[key] === "string" && localStorage.getItem(key) === null && right[key](kept[key])) localStorage.setItem(key, kept[key]);
  } catch {}
})();
