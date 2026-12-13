const choice = () => document.querySelector<HTMLInputElement>("#motion-choice");
function syncChoice() {
  const control = choice();
  if (control) control.checked = !!document.documentElement.dataset.calm;
}
document.addEventListener("astro:page-load", syncChoice);
syncChoice();
document.addEventListener("change", (event) => {
  const control = choice();
  if (!control || event.target !== control) return;
  const root = document.documentElement;
  if (control.checked) {
    root.dataset.calm = "true";
    root.classList.remove("wj-cursor-on", "wj-motion");
    document.querySelectorAll("video").forEach(video => video.pause());
  } else delete root.dataset.calm;
  try { localStorage.setItem("wj-calm", control.checked ? "1" : "0"); } catch { /* current view only */ }
  document.dispatchEvent(new Event("wj:motion"));
});
