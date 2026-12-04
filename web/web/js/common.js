// R1: бургер-меню. Кнопка открывает и закрывает меню, клик по ссылке закрывает его
const burger = document.querySelector("#burger");
const menu = document.querySelector("#menu");
const navLinks = document.querySelectorAll(".nav-link");

burger.addEventListener("click", () => {
  menu.classList.toggle("open");
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    menu.classList.remove("open");
  });
});
