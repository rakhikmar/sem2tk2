const themeBtn = document.getElementById("theme-btn");
const body = document.body;
const cartCount = document.getElementById("cart-count");
const addBtns = document.querySelectorAll(".add");
const removeBtns = document.querySelectorAll(".remove");
const scrollBtn = document.getElementById("scroll-btn");
const suggestBtn = document.getElementById("suggest-btn");
const suggestOutput = document.getElementById("suggest-output");

let count = 0;

themeBtn.addEventListener("click", () => {
    body.classList.toggle("dark");
    themeBtn.textContent = body.classList.contains("dark")
        ? "Светлая тема"
        : "Тёмная тема";
});

addBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        count++;
        cartCount.textContent = count;
    });
});

removeBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        if (count > 0) {
            count--;
            cartCount.textContent = count;
        }
    });
});

scrollBtn.addEventListener("click", () => {
    document.getElementById("catalog").scrollIntoView({ behavior: "smooth" });
});

const suggestions = [
    "Рекомендуем SkinLift - лучший массажер для лица.",
    "GlowMask - идеальный выбор для ухода за кожей.",
    "HairCare Pro - для гладких и здоровых волос.",
    "Попробуйте LED‑маску для сияния кожи."
];

suggestBtn.addEventListener("click", () => {
    const index = Math.floor(Math.random() * suggestions.length);
    suggestOutput.textContent = suggestions[index];
});
