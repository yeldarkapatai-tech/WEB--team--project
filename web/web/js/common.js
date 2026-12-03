// Бургер-меню: закрывается после клика по ссылке и по клавише Esc
const burger = document.querySelector("#burger");
const navLinks = document.querySelectorAll(".nav-link");

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    burger.checked = false;
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    burger.checked = false;
  }
});
