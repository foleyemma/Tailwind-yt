import "./style.css";

const navBtn = document.querySelector("#menu");
const menuBar = document.querySelector('[role="menubar"]');

navBtn.addEventListener("click", () => {
  const expanded = navBtn.getAttribute("aria-expanded") === "true" || false;
  navBtn.setAttribute("aria-expanded", !expanded);
  menuBar.classList.toggle("hidden");
  menuBar.classList.toggle("flex");
});
