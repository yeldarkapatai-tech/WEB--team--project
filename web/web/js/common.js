// R2: Dark / Light theme with localStorage
const themeButton = document.querySelector("#theme-button");

if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
    themeButton.textContent = "Light";
}

themeButton.addEventListener("click", function () {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        localStorage.setItem("theme", "dark");
        themeButton.textContent = "Light";
    } else {
        localStorage.setItem("theme", "light");
        themeButton.textContent = "Dark";
    }
});
