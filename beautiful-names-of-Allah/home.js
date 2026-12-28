/* A shortcut to the book on the reader's home screen: a small card offers it once, on phones and tablets,
   to someone who has stayed on a few Names. No website can make the shortcut by itself, so the card shows how.
   It is a shortcut and not an app: "display": "browser" in manifest.json. */
window.createHomeCard = ({ flip, card, keyHere }) => {
  const KEY = "beautiful-names-home", NAMES = 3, REST = 1500;
  const ua = navigator.userAgent;
  // iPads call themselves a Mac, and large Android tablets a Linux computer.
  const apple = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  const android = /Android/.test(ua) || (/X11; Linux/.test(ua) && matchMedia("(hover: none) and (pointer: coarse)").matches);
  // Inside another app, such as Instagram, there is usually no way to add it.
  const inApp = /; wv\)|FBA[NV]|Instagram|GSA\//.test(ua) || (apple && !/Safari\//.test(ua));
  const added = navigator.standalone || matchMedia("(display-mode: standalone)").matches;
  let asked = false;
  try { asked = !!localStorage.getItem(KEY); } catch {}
  if (!(apple || android) || inApp || added || asked) return;

  const text = card.querySelector(".ask__text"), [no, yes] = card.querySelectorAll("button");
  const steps = card.querySelector(`[data-for="${apple ? "apple" : /SamsungBrowser/.test(ua) ? "samsung" : "android"}"]`);
  const lower = () => card.classList.remove("is-up");
  const seen = new Set();
  let resting;
  card.hidden = false;                               // still below the screen

  flip.on("changeState", e => {
    clearTimeout(resting);
    if (asked) { if (e.data === "flipping") lower(); return; }       // reading on puts it away
    resting = setTimeout(() => {
      if (flip.getState() !== "read" || document.hidden || document.querySelector("dialog[open]")) return;
      const name = keyHere().match(/^name-\d+/);
      if (name) seen.add(name[0]);
      if (!name || seen.size < NAMES) return;
      asked = true;
      try { localStorage.setItem(KEY, "1"); } catch {}
      card.classList.add("is-up");
    }, REST);
  });

  no.addEventListener("click", lower);
  yes.addEventListener("click", () => {
    if (!steps.hidden) return lower();
    text.textContent = "Add 99 Names to your home screen";
    steps.hidden = false; no.hidden = true;
    yes.textContent = "Done";
    text.focus({ preventScroll: true });             // so a screen reader goes on to the steps
  });
};
