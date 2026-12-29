/* The full screen button. On phones it puts every control away and leaves only the book, a little larger,
   and the button itself, which brings them back. An Android phone goes full screen with it; an iPhone has no such thing
   for a web page. On wider screens it is only the browser's full screen. */
window.createHiding = ({ flip, button, book }) => {
  const root = document.documentElement;
  const phone = matchMedia("(max-width: 720px)"), touch = matchMedia("(pointer: coarse)"), calm = matchMedia("(prefers-reduced-motion: reduce)");
  const enter = () => root.requestFullscreen?.()?.catch?.(() => {});
  const leave = () => { if (document.fullscreenElement) document.exitFullscreen(); };
  let bare = false;                                  // the controls are away

  const label = () => button.setAttribute("aria-label", !phone.matches ? "Toggle fullscreen" : bare ? "Show the controls" : "Hide the controls");

  // The book takes the room they leave, or gives it back, once no page is turning. It is measured at its
  // new size straight away, and only looks as if it grows.
  function fit() {
    if (!["read", "fold_corner"].includes(flip.getState())) return requestAnimationFrame(fit);
    if (root.classList.contains("is-roomy") === bare) return;
    const from = book.getBoundingClientRect(), measure = () => dispatchEvent(new Event("resize"));
    root.classList.toggle("is-roomy", bare);
    measure();
    if (calm.matches) return;
    const to = book.getBoundingClientRect();
    book.animate([
      { transformOrigin: "0 0", transform: `translate(${from.left - to.left}px, ${from.top - to.top}px) scale(${from.width / to.width})` },
      { transformOrigin: "0 0", transform: "none" }
    ], { duration: 450, easing: "cubic-bezier(.45, .05, .2, 1)" }).onfinish = measure;      // for a bookmark left somewhere on the page
  }
  function hide(to) {
    if (bare === to) return;
    bare = to;
    root.classList.toggle("is-bare", bare);
    label();
    fit();
  }
  const show = () => { if (bare) { hide(false); leave(); } };

  button.addEventListener("click", () => {
    if (!phone.matches) return document.fullscreenElement ? leave() : enter();
    if (bare) return show();
    hide(true);
    if (touch.matches) enter();
  });
  // They come back by themselves when full screen is left some other way, when the book is closed, and with Esc.
  document.addEventListener("fullscreenchange", () => { if (!document.fullscreenElement) hide(false); });
  new MutationObserver(() => { if (root.classList.contains("is-shut")) show(); }).observe(root, { attributeFilter: ["class"] });
  addEventListener("keydown", e => { if (e.key === "Escape") show(); });
  phone.addEventListener("change", () => { if (!phone.matches) hide(false); label(); });
  label();
};
