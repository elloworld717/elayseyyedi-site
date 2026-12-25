const mini = document.querySelector(".mini");
const overlay = document.querySelector(".overlay");
const envelope = document.querySelector(".envelope");
const paper = document.querySelector(".paper");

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

fetch("letterCon.txt")
    .then((response) => response.text())
    .then((text) => {
        paper.textContent = text;
        const photo = document.createElement("img");
        photo.src = "FAT.jpg";
        photo.alt = "";
        paper.append(photo);
    });