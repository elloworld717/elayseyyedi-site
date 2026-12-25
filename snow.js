
for (let i = 0; i < 50; i++) {
    const flake = document.createElement("div");
    flake.classList.add("snowflake");
    flake.textContent = "❄";
    flake.style.left = Math.random() * 100 + "vw";
    flake.style.animationDuration = 5 + Math.random() * 10 + "s";
    flake.style.animationDelay = -Math.random() * 15 + "s";
    flake.style.fontSize = 10 + Math.random() * 40 + "px";
    document.body.appendChild(flake);
}