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
  const style = document.createElement("style");
  style.textContent = `
    .fm-pop {
      transition:
        transform 0.22s cubic-bezier(0.22, 1, 0.36, 1),
        box-shadow 0.22s cubic-bezier(0.22, 1, 0.36, 1),
        color 0.2s ease !important;
      will-change: transform;
    }
    .fm-pop:hover {
      transform: translateY(-3px) scale(1.03) !important;
      box-shadow: 0 10px 24px rgba(10, 46, 40, 0.24) !important;
    }
    .fm-pop-text {
      transition:
        transform 0.2s ease,
        color 0.2s ease !important;
    }
    .fm-pop-text:hover {
      transform: translateY(-2px) translateX(3px) !important;
      color: #22c58b !important;
    }
    .fm-pop:active,
    .fm-pop-text:active {
      transform: translateY(0) scale(0.98) !important;
    }
    @media (prefers-reduced-motion: reduce) {
      .fm-pop,
      .fm-pop-text {
        transition: none !important;
      }
    }
  `;
  document.head.appendChild(style);

  const attachHover = (root = document) => {
    const items = root.querySelectorAll(
      'a[href], button, [role="button"], [onclick]'
    );

    items.forEach((el) => {
      if (el.dataset.fmHoverDone) return;
      const text = (el.textContent || "").trim();
      const cs = window.getComputedStyle(el);

      if (cs.display === "inline") {
        el.style.display = "inline-block";
      }

      const inFooter = Boolean(el.closest("footer"));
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

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => attachHover());
  } else {
    attachHover();
  }

  new MutationObserver(() => attachHover()).observe(document.body, {
    childList: true,
    subtree: true,
  });
})();
