import "./style.css";

const navBtn = document.querySelector("#menu");
const menuBar = document.querySelector('[role="menubar"]');
const siteNav = document.querySelector("#site-nav");

let lastScroll = window.scrollY;

window.addEventListener("scroll", () => {
  const currentScrollY = window.scrollY;

  if (currentScrollY > lastScroll) {
    siteNav.classList.add("-translate-y-full");
  } else {
    siteNav.classList.remove("-translate-y-full");
  }

  lastScroll = currentScrollY;
});

navBtn.addEventListener("click", () => {
  const expanded = navBtn.getAttribute("aria-expanded") === "true" || false;
  navBtn.setAttribute("aria-expanded", !expanded);
  menuBar.classList.toggle("hidden");
  menuBar.classList.toggle("flex");
});
