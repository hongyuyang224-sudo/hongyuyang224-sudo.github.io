"use strict";
const deck = document.querySelector(".deck");
const cards = Array.from(deck.querySelectorAll("figure"));
if (cards.length > 1) {
  document.querySelector(".controls").hidden = false;
  deck.tabIndex = 0;
  deck.setAttribute("role", "region");
  deck.setAttribute("aria-label", "Figure gallery. Use left and right arrow keys to browse.");
  let active = 0;

  function showFigure(index) {
    active = (index + cards.length) % cards.length;
    cards.forEach((card, i) => {
      const offset = (i - active + cards.length) % cards.length;
      card.dataset.position = offset === 0 ? "front" : offset === 1 ? "right" : offset === cards.length - 1 ? "left" : "back";
      card.setAttribute("aria-hidden", String(offset !== 0));
    });
    document.querySelector("#counter").textContent = (active + 1) + " / " + cards.length;
    document.querySelector("#slide-status").textContent = (active + 1) + " of " + cards.length + ". " + cards[active].querySelector("strong").textContent;
  }
  document.querySelector("#prev").onclick = () => showFigure(active - 1);
  document.querySelector("#next").onclick = () => showFigure(active + 1);
  deck.onkeydown = event => {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      showFigure(active + (event.key === "ArrowLeft" ? -1 : 1));
    }
  };
  let start;
  deck.onpointerdown = event => { start = {x:event.clientX, y:event.clientY, card:event.target.closest("figure")}; deck.setPointerCapture(event.pointerId); };
  deck.onpointercancel = () => { start = null; };
  deck.onpointerup = event => {
    if (!start) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (Math.abs(dx) > 30 && Math.abs(dx) > Math.abs(dy)) showFigure(active + (dx < 0 ? 1 : -1));
    else if (Math.hypot(dx,dy) < 8 && start.card) showFigure(cards.indexOf(start.card));
    start = null;
  };
  showFigure(0);
}
