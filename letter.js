const mini = document.querySelector(".mini");
const overlay = document.querySelector(".overlay");
const envelope = document.querySelector(".envelope");

mini.addEventListener("click", () => {
    overlay.classList.add("show");
});

envelope.addEventListener("click", () => {
    envelope.classList.add("open");
});

overlay.addEventListener("click", (event) => {
    if (event.target === overlay) {
        overlay.classList.remove("show");
        envelope.classList.remove("open");
    }
});