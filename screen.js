"use strict";
const switcher = document.querySelector(".switch");
const screenLink = document.querySelector(".screen");
const zoom = document.querySelector(".zoom");
const dialog = document.querySelector("dialog");
switcher.hidden = false;
switcher.addEventListener("click", event => {
  const button = event.target.closest("button");
  if (!button) return;
  for (const option of switcher.children) option.setAttribute("aria-pressed", String(option === button));
  for (const image of screenLink.children) image.hidden = image.id !== button.dataset.view;
  screenLink.href = document.getElementById(button.dataset.view).src;
});
if (typeof dialog.showModal === "function") {
  zoom.hidden = false;
  function showCapture(event) {
    event.preventDefault();
    const source = screenLink.querySelector("img:not([hidden])");
    const large = dialog.querySelector("img");
    large.src = source.src;
    large.alt = source.alt;
    dialog.showModal();
    dialog.scrollTop = 0;
  }
  zoom.addEventListener("click", showCapture);
  screenLink.addEventListener("click", showCapture);
  dialog.addEventListener("click", event => {
    if (event.target === dialog) dialog.close();
  });
}
