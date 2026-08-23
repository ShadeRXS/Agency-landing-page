"use strict";

const btn = document.getElementById("menu-btn");
const menu = document.querySelector(".nav__mobile-menu");

btn.classList.remove("is-open");
menu.classList.add("is-hidden");
btn.setAttribute("aria-expanded", "false");

btn.addEventListener("click", navToggle);

function navToggle() {
  btn.classList.toggle("is-open");
  menu.classList.toggle("is-hidden");

  const isMenuHidden = menu.classList.contains("is-hidden");
  btn.setAttribute("aria-expanded", isMenuHidden ? "false" : "true");
}
