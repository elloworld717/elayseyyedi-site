const leaves = document.querySelector(".leaves");
const colors = ["red", "gold", "deepskyblue", "hotpink"];

for (let i = 0; i < 50; i++) {
    const light = document.createElement("div");
    light.classList.add("light");
    light.style.left = Math.random() * 100 + "%";
    light.style.top = Math.random() * 100 + "%";
    light.style.animationDuration = 1 + Math.random() * 3 + "s";
    light.style.animationDelay = -Math.random() * 15 + "s";
    light.style.background = colors[i % colors.length];
    leaves.appendChild(light);
}