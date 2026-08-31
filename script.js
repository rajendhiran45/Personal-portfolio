const menu = document.querySelector(".menu"),
  nav = document.querySelector(".nav nav");
menu.addEventListener("click", () => {
  const open = menu.getAttribute("aria-expanded") === "true";
  menu.setAttribute("aria-expanded", String(!open));
  nav.classList.toggle("open", !open);
  menu.textContent = open ? "Menu" : "Close";
});
