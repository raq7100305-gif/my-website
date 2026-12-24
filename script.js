function openLoginModal() {
    document.getElementById('loginModal').style.display = 'flex';
}
function closeLoginModal() {
    document.getElementById('loginModal').style.display = 'none';
}
function handleLogin(e) {
    e.preventDefault();
    document.querySelector('#contact input[name="name"]').value = document.getElementById('popName').value;
    document.querySelector('#contact input[name="email"]').value = document.getElementById('popEmail').value;
    closeLoginModal();
    document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
}
(() => {
  const init = () => {
    if (!document.getElementById("fm-hover-style")) {
      const style = document.createElement("style");
      style.id = "fm-hover-style";
      style.textContent = `
        .fm-pop {
          transition:
            transform 0.22s cubic-bezier(0.22, 1, 0.36, 1),
            box-shadow 0.22s cubic-bezier(0.22, 1, 0.36, 1),
            color 0.2s ease !important;
          will-change: transform;
        }
        .fm-pop:hover {
          transform: translateY(-4px) scale(1.04) !important;
          box-shadow: 0 12px 26px rgba(10, 46, 40, 0.28) !important;
          position: relative;
          z-index: 5;
        }
        .fm-pop-text {
          transition:
            transform 0.2s ease,
            color 0.2s ease !important;
        }
        .fm-pop-text:hover {
          transform: translateY(-2px) translateX(4px) !important;
          color: #22c58b !important;
        }
        .fm-pop:active,
        .fm-pop-text:active {
          transform: translateY(0) scale(0.97) !important;
        }
      `;
      document.head.appendChild(style);
    }

    const attachHover = () => {
      const candidates = document.querySelectorAll(
        'a, button, [role="button"], [onclick], input[type="submit"], input[type="button"], div, span'
      );

      candidates.forEach((el) => {
        if (el.dataset.fmHoverDone) return;
        const tag = el.tagName.toLowerCase();
        const cs = window.getComputedStyle(el);

        const isNative =
          tag === "a" ||
          tag === "button" ||
          tag === "input" ||
          el.getAttribute("role") === "button" ||
          el.hasAttribute("onclick");

        if (!isNative && cs.cursor !== "pointer") return;
        if (el.children.length > 4) return;

        if (cs.display === "inline") {
          el.style.display = "inline-block";
        }

        const inFooter = Boolean(el.closest("footer"));
        const text = (el.textContent || "").trim();
        const hasBox =
          parseFloat(cs.borderTopWidth) > 0 ||
          (cs.backgroundColor !== "rgba(0, 0, 0, 0)" &&
            cs.backgroundColor !== "transparent") ||
          cs.position === "fixed";

        if (inFooter && !hasBox && text.length > 0) {
          el.classList.add("fm-pop-text");
        } else {
          el.classList.add("fm-pop");
        }

        el.dataset.fmHoverDone = "1";
      });
    };

    attachHover();

    if (document.body) {
      new MutationObserver(() => attachHover()).observe(document.body, {
        childList: true,
        subtree: true,
      });
    }
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
