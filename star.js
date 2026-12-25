
for (let i = 0; i < 200; i++) {
    const star = document.createElement("div");
    star.classList.add("star");
    star.style.left = Math.random() * 100 + "vw";
    star.style.top = Math.random() * 100 + "vh";
    star.style.animationDuration = 1 + Math.random() * 3 + "s";
    const size = 1 + Math.random() * 2 + "px";
    star.style.width = size;
    star.style.height = size;
    star.style.animationDelay = -Math.random() * 15 + "s";
    document.body.appendChild(star);
}