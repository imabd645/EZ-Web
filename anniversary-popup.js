(function () {
  var isLocalPreview =
    (window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1") &&
    new URLSearchParams(window.location.search).has("aniv");
  var now = new Date();
  if (!isLocalPreview && (now.getFullYear() !== 2026 || now.getMonth() !== 11 || now.getDate() < 25)) return;

  var dismissedKey = isLocalPreview
    ? "ez-anniversary-popup-preview-dismissed"
    : "ez-anniversary-popup-dismissed-2026";
  try {
    if (window.localStorage.getItem(dismissedKey) === "1") return;
  } catch (error) {
    // Keep the popup available when browser storage is disabled.
  }

  var style = document.createElement("style");
  style.textContent =
    ".ez-anniversary-overlay{position:fixed;z-index:10000;inset:0;box-sizing:border-box;display:grid;place-items:center;" +
    "padding:20px;background:rgba(8,17,34,.62);backdrop-filter:blur(7px);-webkit-backdrop-filter:blur(7px);" +
    "animation:ez-anniversary-fade-in .28s ease-out both;font-family:'Bricolage Grotesque',system-ui,-apple-system,'Segoe UI',sans-serif}" +
    ".ez-anniversary-popup{position:relative;box-sizing:border-box;width:min(560px,100%);max-height:calc(100vh - 40px);" +
    "overflow:auto;padding:42px clamp(24px,6vw,54px) 40px;border:1px solid rgba(255,255,255,.72);border-radius:24px;" +
    "background:linear-gradient(145deg,#fff 5%,#f4f7ff 100%);color:#13203a;text-align:center;" +
    "box-shadow:0 30px 100px rgba(4,13,31,.38);animation:ez-anniversary-card-in .55s cubic-bezier(.2,.8,.2,1) both}" +
    ".ez-anniversary-popup::before{content:'';position:absolute;inset:0;pointer-events:none;border-radius:inherit;" +
    "background:radial-gradient(ellipse at 50% 0,rgba(11,95,255,.13),transparent 56%)}" +
    ".ez-anniversary-popup h2{position:relative;margin:20px 0 10px;font-size:clamp(30px,6vw,43px);line-height:1.05;letter-spacing:-.045em}" +
    ".ez-anniversary-popup p{position:relative;max-width:410px;margin:0 auto 23px;color:#51607a;font-size:17px;line-height:1.55}" +
    ".ez-anniversary-popup .ez-anniversary-mark{position:relative;display:grid;place-items:center;width:78px;height:78px;margin:0 auto;" +
    "border-radius:24px;background:linear-gradient(145deg,#1769ff,#0645cf);color:#fff;font-size:30px;font-weight:800;" +
    "letter-spacing:-.08em;box-shadow:0 12px 28px rgba(11,95,255,.3);transform:rotate(-4deg)}" +
    ".ez-anniversary-popup .ez-anniversary-date{position:relative;display:inline-block;margin-top:22px;padding:7px 12px;" +
    "border:1px solid #d6e2f5;border-radius:999px;background:rgba(255,255,255,.7);color:#496080;" +
    "font:500 11px 'IBM Plex Mono',ui-monospace,Consolas,monospace;letter-spacing:.045em;text-transform:uppercase}" +
    ".ez-anniversary-popup .ez-anniversary-cta{position:relative;display:inline-flex;align-items:center;justify-content:center;" +
    "gap:9px;padding:12px 19px;border:1px solid #0b5fff;border-radius:10px;background:#0b5fff;color:#fff;" +
    "font-size:15px;font-weight:700;text-decoration:none;box-shadow:0 6px 16px rgba(11,95,255,.2);" +
    "transition:transform .18s ease,box-shadow .18s ease,background .18s ease}" +
    ".ez-anniversary-popup .ez-anniversary-cta:hover{transform:translateY(-2px);background:#064bd4;" +
    "box-shadow:0 10px 22px rgba(11,95,255,.28)}" +
    ".ez-anniversary-popup button{position:absolute;z-index:1;top:15px;right:15px;display:grid;place-items:center;" +
    "width:38px;height:38px;border:1px solid #dfe6f1;border-radius:50%;background:rgba(255,255,255,.8);" +
    "color:#51607a;font-size:23px;line-height:1;cursor:pointer;transition:background .15s ease,transform .15s ease}" +
    ".ez-anniversary-popup button:hover{transform:rotate(90deg);background:#edf1f6;color:#13203a}" +
    ".ez-anniversary-popup button:focus-visible,.ez-anniversary-popup a:focus-visible{outline:3px solid #0b5fff;outline-offset:4px}" +
    ".ez-anniversary-sparkle{position:absolute;pointer-events:none;color:#1769ff;animation:ez-anniversary-twinkle 2.4s ease-in-out infinite}" +
    ".ez-anniversary-sparkle.one{top:29%;left:14%;font-size:25px}.ez-anniversary-sparkle.two{top:24%;right:15%;font-size:18px;animation-delay:.7s}" +
    ".ez-anniversary-sparkle.three{bottom:23%;left:19%;font-size:16px;animation-delay:1.2s}" +
    "@keyframes ez-anniversary-fade-in{from{opacity:0}to{opacity:1}}" +
    "@keyframes ez-anniversary-card-in{from{opacity:0;transform:translateY(22px) scale(.94)}to{opacity:1;transform:translateY(0) scale(1)}}" +
    "@keyframes ez-anniversary-twinkle{0%,100%{opacity:.35;transform:scale(.8) rotate(0)}50%{opacity:1;transform:scale(1.15) rotate(18deg)}}" +
    "@media(prefers-color-scheme:dark){.ez-anniversary-popup{border-color:#34496d;background:linear-gradient(145deg,#1b2a46,#111d33);color:#e8eefa}" +
    ".ez-anniversary-popup p{color:#aab8d2}.ez-anniversary-popup .ez-anniversary-date{border-color:#34496d;background:rgba(14,22,38,.7);color:#b6c8e8}" +
    ".ez-anniversary-popup button{border-color:#34496d;background:#1a2943;color:#b6c8e8}" +
    ".ez-anniversary-popup button:hover{background:#263755;color:#fff}}" +
    "@media(max-width:520px){.ez-anniversary-overlay{padding:16px}.ez-anniversary-popup{padding:36px 23px 30px;border-radius:20px}" +
    ".ez-anniversary-popup .ez-anniversary-mark{width:68px;height:68px;border-radius:21px;font-size:27px}" +
    ".ez-anniversary-sparkle.one{left:8%}.ez-anniversary-sparkle.two{right:8%}}" +
    "@media(prefers-reduced-motion:reduce){.ez-anniversary-overlay,.ez-anniversary-popup,.ez-anniversary-sparkle{animation:none}" +
    ".ez-anniversary-popup .ez-anniversary-cta,.ez-anniversary-popup button{transition:none}}";
  document.head.appendChild(style);

  var previousFocus = document.activeElement;
  var overlay = document.createElement("div");
  overlay.className = "ez-anniversary-overlay";
  var popup = document.createElement("aside");
  popup.className = "ez-anniversary-popup";
  popup.setAttribute("role", "dialog");
  popup.setAttribute("aria-modal", "true");
  popup.setAttribute("aria-labelledby", "ez-anniversary-heading");
  popup.setAttribute("aria-describedby", "ez-anniversary-description");

  var close = document.createElement("button");
  close.type = "button";
  close.setAttribute("aria-label", "Close anniversary message");
  close.textContent = "×";
  function dismiss() {
    try {
      window.localStorage.setItem(dismissedKey, "1");
    } catch (error) {
      // Dismissal still works for the current page if storage is disabled.
    }
    document.removeEventListener("keydown", onKeyDown);
    overlay.remove();
    if (previousFocus && typeof previousFocus.focus === "function") previousFocus.focus();
  }
  close.addEventListener("click", dismiss);

  var badge = document.createElement("div");
  badge.className = "ez-anniversary-mark";
  badge.setAttribute("aria-hidden", "true");
  badge.textContent = "EZ";
  var heading = document.createElement("h2");
  heading.id = "ez-anniversary-heading";
  heading.textContent = "One year of EZ!";
  var message = document.createElement("p");
  message.id = "ez-anniversary-description";
  message.textContent = "From a first interpreter to a language you can ship. Celebrate the journey and see what comes next.";
  var link = document.createElement("a");
  link.className = "ez-anniversary-cta";
  link.href = "/anniversary/";
  link.textContent = "Explore the anniversary";
  var date = document.createElement("div");
  date.className = "ez-anniversary-date";
  date.textContent = "December 25, 2025  →  December 25, 2026";

  var sparkles = ["one", "two", "three"].map(function (position) {
    var sparkle = document.createElement("span");
    sparkle.className = "ez-anniversary-sparkle " + position;
    sparkle.setAttribute("aria-hidden", "true");
    sparkle.textContent = "✦";
    return sparkle;
  });

  function onKeyDown(event) {
    if (event.key === "Escape") {
      event.preventDefault();
      dismiss();
      return;
    }
    if (event.key !== "Tab") return;
    var focusable = [close, link];
    if (event.shiftKey && document.activeElement === focusable[0]) {
      event.preventDefault();
      focusable[focusable.length - 1].focus();
    } else if (!event.shiftKey && document.activeElement === focusable[focusable.length - 1]) {
      event.preventDefault();
      focusable[0].focus();
    }
  }

  overlay.addEventListener("click", function (event) {
    if (event.target === overlay) dismiss();
  });
  popup.append(close, badge, ...sparkles, heading, message, link, date);
  overlay.appendChild(popup);
  document.addEventListener("keydown", onKeyDown);
  document.body.appendChild(overlay);
  close.focus({ preventScroll: true });
})();
