/* A shortcut to the book on the reader's home screen, on phones and tablets. No website can make it by itself,
   so a small card shows how: from the button in the top bar, and once by itself, to someone who has stayed on a few Names.
   It is a shortcut and not an app: "display": "browser" in manifest.json.
   Browsers don't say whether a shortcut has been made. The button goes when the reader says so, or comes in
   by the shortcut, whose address ends in ?home (start_url in manifest.json).
   icon/home-firefox.png is not quite square on purpose. Firefox on Android throws away a square icon after its first
   use, and until it is restarted the next shortcut has none. It takes the largest "maskable" one, and makes it square
   again itself. Chrome passes over it, for the square ones. */
window.createHomeCard = ({ flip, card, button, keyHere }) => {
  const KEY = "beautiful-names-home", NAMES = 3, REST = 1500;
  const ua = navigator.userAgent;
  // iPads call themselves a Mac, and large Android tablets a Linux computer.
  const apple = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  const android = /Android/.test(ua) || (/X11; Linux/.test(ua) && matchMedia("(hover: none) and (pointer: coarse)").matches);
  // Inside another app, such as Instagram, there is usually no way to add it.
  const inApp = /; wv\)|FBA[NV]|Instagram|GSA\//.test(ua) || (apple && !/Safari\//.test(ua));
  // Whose steps to show. On an iPhone or iPad they are Safari's: the others don't all offer it, so they lead there.
  const browser = () => {
    if (apple) return /Version\//.test(ua) && !/CriOS|FxiOS|EdgiOS|OPT\/|OPR\/|OPiOS|DuckDuckGo|Ddg\/|YaBrowser|Brave/.test(ua) && !navigator.brave ? "safari" : "iphone";
    if (/SamsungBrowser/.test(ua)) return "samsung";
    if (/Firefox/.test(ua)) return "firefox";
    const brands = navigator.userAgentData?.brands;      // the surest sign of Chrome itself, where there is one
    // Brave has the same menu as Chrome, with the same words.
    const chrome = brands ? brands.some(b => b.brand === "Google Chrome" || b.brand === "Brave") : /Chrome\//.test(ua) && !/EdgA|OPR\/|YaBrowser|Vivaldi|DuckDuckGo/.test(ua);
    return chrome ? "chrome" : "other";
  };
  const keep = what => { try { localStorage.setItem(KEY, what); } catch {} };
  let added = navigator.standalone || matchMedia("(display-mode: standalone)").matches;
  if (new URLSearchParams(location.search).has("home")) {
    added = true; keep("added");
    history.replaceState(history.state, "", location.pathname + location.hash);      // so a link shared from here doesn't say it too
  }
  let asked = false;                                 // the card has been seen
  try { const kept = localStorage.getItem(KEY); asked = !!kept; added ||= kept === "added"; } catch {}
  if (!(apple || android) || inApp || added) return;

  const text = card.querySelector(".ask__text"), [no, yes] = card.querySelectorAll("button");
  const steps = card.querySelector(`[data-for="${browser()}"]`);
  const renamed = steps.querySelector("[data-old-name]");      // only the name that is in this reader's menu
  if (renamed && +ua.match(/Chrome\/(\d+)/)?.[1] < 150) renamed.textContent = renamed.dataset.oldName;
  const seen = new Set();
  let resting;
  const move = up => { card.classList.toggle("is-up", up); button.setAttribute("aria-expanded", up); };
  const raise = () => { clearTimeout(resting); asked = true; keep("1"); move(true); };
  const lower = () => move(false);
  const done = () => { keep("added"); lower(); button.hidden = true; };
  card.hidden = button.hidden = false;               // the card is still below the screen

  flip.on("changeState", e => {
    clearTimeout(resting);
    if (e.data === "flipping") lower();              // reading on puts it away
    if (asked) return;
    resting = setTimeout(() => {
      if (flip.getState() !== "read" || document.hidden || document.querySelector("dialog[open]")) return;
      if (document.documentElement.classList.contains("is-bare")) return;      // the reader wants only the book (hide.js)
      const name = keyHere().match(/^name-\d+/);
      if (name) seen.add(name[0]);
      if (name && seen.size >= NAMES) raise();
    }, REST);
  });

  function explain() {
    text.textContent = "Add 99 Names to your home screen";
    steps.hidden = false;
    yes.textContent = "I’ve added it";
    text.focus({ preventScroll: true });             // so a screen reader goes on to the steps
  }
  button.addEventListener("click", () => {
    if (card.classList.contains("is-up")) return lower();
    raise(); explain();
  });
  no.addEventListener("click", () => { lower(); button.focus({ preventScroll: true }); });
  yes.addEventListener("click", () => (steps.hidden ? explain() : done()));
  addEventListener("appinstalled", done);            // for a reader whose browser made an app of it instead
};
