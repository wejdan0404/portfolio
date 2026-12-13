// This checkout contains the exported Flutter demo only. Limit the adapter to
// the icon directly beside Library search. Never depend on Flutter node IDs.
(() => {
  let scheduled = false;
  function sync() {
    scheduled = false;
    const search = document.querySelector('flt-semantics input[aria-label^="Search games"], flt-semantics input[placeholder^="Search games"]');
    const filter = search?.closest("flt-semantics")?.nextElementSibling;
    for (const old of document.querySelectorAll("[data-tag-filter]")) {
      if (old !== filter || old.getAttribute("role") !== "button") {
        if (old.getAttribute("aria-label") === "Filter by tags") old.removeAttribute("aria-label");
        if (old.dataset.tagFilter === "focus") old.removeAttribute("tabindex");
        delete old.dataset.tagFilter;
      }
    }
    if (!filter?.matches('flt-semantics[role="button"][flt-tappable]') || filter.textContent.trim() || filter.hasAttribute("aria-label")) return;
    filter.dataset.tagFilter = filter.hasAttribute("tabindex") ? "existing" : "focus";
    filter.setAttribute("aria-label", "Filter by tags");
    if (filter.dataset.tagFilter === "focus") filter.tabIndex = 0;
  }
  document.addEventListener("keydown", event => {
    if (!event.target.matches?.('[data-tag-filter="focus"]') || !["Enter"," "].includes(event.key)) return;
    event.preventDefault();
    event.stopPropagation();
    if (!event.repeat) event.target.click();
  }, true);
  new MutationObserver(() => {
    if (!scheduled) { scheduled = true; requestAnimationFrame(sync); }
  }).observe(document.body, {subtree:true,childList:true,attributes:true,attributeFilter:["aria-label","placeholder","role"]});
  sync();
})();
