// R3 · Карточки из данных с поиском и фильтром (страница «Туры»).
// Карточки не написаны в HTML: их создаёт JavaScript из массива tours (data.js).

// 1. Находим элементы на странице
const listElement = document.getElementById("tours-list");
const searchInput = document.getElementById("tours-search");
const filterButtons = document.querySelectorAll(".tours-filter");
const emptyMessage = document.getElementById("tours-empty");
const countElement = document.getElementById("tours-count");
const resetButton = document.getElementById("tours-reset");
const sortSelect = document.getElementById("tours-sort");

// 2. Состояние: выбранная категория и текст поиска
let activeCategory = "all";
let searchText = "";
let sortMode = "default";

// Названия категорий: по ним тоже можно искать (например, «пляж»)
const categoryNames = {
    beach: "Пляжный отдых",
    city: "Города",
    nature: "Природа"
};

// Создаёт элемент с классом и текстом. textContent безопасен (не innerHTML).
function createElementWithText(tag, className, text) {
    const element = document.createElement(tag);
    element.className = className;
    element.textContent = text;
    return element;
}

// Собирает одну карточку тура из объекта
function createCard(tour) {
    const card = document.createElement("article");
    card.className = "tours-card";

    const photo = document.createElement("div");
    photo.className = "tours-photo";
    const image = document.createElement("img");
    image.src = tour.image;
    image.alt = "";
    image.loading = "lazy";
    photo.append(image, createElementWithText("span", "tours-tag", tour.region));

    const body = document.createElement("div");
    body.className = "tours-body";

    const foot = document.createElement("div");
    foot.className = "tours-foot";
    const link = createElementWithText("a", "button tours-button", "Оставить заявку");
    link.href = "contacts.html";
    foot.append(
        createElementWithText("span", "tours-price", "от " + tour.price.toLocaleString("ru-RU") + " ₸"),
        link
    );

    body.append(
        createElementWithText("h3", "tours-name", tour.name),
        createElementWithText("p", "tours-meta", tour.meta),
        createElementWithText("p", "tours-text", tour.description),
        foot
    );

    card.append(photo, body);
    return card;
}

// Приводит текст к единому виду: маленькие буквы, «ё» как «е», без пробелов по краям
function normalizeText(text) {
    return text.toLowerCase().replace(/ё/g, "е").trim();
}

// Один большой текст тура, в котором ищем: название, регион, описание, категория
function getSearchableText(tour) {
    return normalizeText(
        [tour.name, tour.region, tour.description, categoryNames[tour.category]].join(" ")
    );
}

// Тур подходит, если в его тексте есть КАЖДОЕ слово из запроса
function matchesSearch(tour, query) {
    if (query === "") {
        return true;
    }
    const words = query.split(/\s+/);
    const text = getSearchableText(tour);
    return words.every((word) => text.includes(word));
}

// Выбирает туры, подходящие и под категорию, и под поиск
function getVisibleTours() {
    const query = normalizeText(searchText);
    return tours.filter((tour) => {
        const matchesCategory = activeCategory === "all" || tour.category === activeCategory;
        return matchesCategory && matchesSearch(tour, query);
    });
}

// Сортировка карточек (вторая функция): по цене и по названию, в обе стороны.
// Работает с копией массива, поэтому исходные данные не меняются.
function sortTours(list) {
    const sorted = [...list];
    if (sortMode === "price-asc") {
        sorted.sort((a, b) => a.price - b.price);
    } else if (sortMode === "price-desc") {
        sorted.sort((a, b) => b.price - a.price);
    } else if (sortMode === "name-asc") {
        sorted.sort((a, b) => a.name.localeCompare(b.name, "ru"));
    } else if (sortMode === "name-desc") {
        sorted.sort((a, b) => b.name.localeCompare(a.name, "ru"));
    }
    return sorted;
}

// Перерисовывает список, счётчик и сообщение «ничего не найдено»
function renderCards() {
    const visibleTours = sortTours(getVisibleTours());
    listElement.textContent = "";
    visibleTours.forEach((tour) => {
        listElement.append(createCard(tour));
    });
    countElement.textContent = "Найдено туров: " + visibleTours.length + " из " + tours.length;
    emptyMessage.classList.toggle("show", visibleTours.length === 0);
}

// Подсвечивает кнопку выбранной категории
function setActiveButton(category) {
    filterButtons.forEach((button) => {
        button.classList.toggle("active", button.dataset.category === category);
    });
}

// 3. События
searchInput.addEventListener("input", () => {
    searchText = searchInput.value;
    renderCards();
});

filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
        activeCategory = button.dataset.category;
        setActiveButton(activeCategory);
        renderCards();
    });
});

// Выбор сортировки: запоминаем режим и перерисовываем
sortSelect.addEventListener("change", () => {
    sortMode = sortSelect.value;
    renderCards();
});

// Сброс: очищаем поиск, сортировку и возвращаем категорию «Все»
resetButton.addEventListener("click", () => {
    searchInput.value = "";
    searchText = "";
    activeCategory = "all";
    sortMode = "default";
    sortSelect.value = "default";
    setActiveButton("all");
    renderCards();
});

// 4. Первый показ карточек при загрузке страницы
renderCards();