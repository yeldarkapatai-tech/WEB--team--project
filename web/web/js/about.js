// Модальное окно с подробностями шага
const moreButtons = document.querySelectorAll(".about-step-more");
const modal = document.querySelector("#about-modal");
const modalTitle = document.querySelector("#about-modal-title");
const modalText = document.querySelector("#about-modal-text");
const modalClose = document.querySelector("#about-modal-close");

function openModal(title, text) {
  modalTitle.textContent = title;
  modalText.textContent = text;
  modal.classList.add("open");
}

function closeModal() {
  modal.classList.remove("open");
}

moreButtons.forEach((button) => {
  button.addEventListener("click", () => {
    openModal(button.dataset.title, button.dataset.text);
  });
});

modalClose.addEventListener("click", closeModal);

modal.addEventListener("click", (event) => {
  if (event.target === modal) {
    closeModal();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeModal();
  }
});
