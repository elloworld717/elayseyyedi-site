const tree = document.querySelector(".tree");
const leaves = document.querySelector(".leaves");
const brush = leaves.getContext("2d");
const colors = ["#ff4d4d", "#ffd166", "#6ecbff", "#ff8ad1"];
const tiers = 7;
leaves.width = 480;
leaves.height = 760;

function reach(t) {
    const tier = (t * tiers) % 1;
    return (0.05 + 0.95 * t) * (0.7 + 0.3 * tier);
}

for (let i = 0; i < 9000; i++) {
    const t = 1 - i / 9000;
    const tier = (t * tiers) % 1;
    const side = Math.random() * 2 - 1;
    const x = 240 + side * reach(t) * 210;
    const y = 25 + t * 690;

    brush.strokeStyle = `hsl(${140 + Math.random() * 20}, 45%, ${8 + tier * 18 + Math.random() * 8}%)`;
    if (tier > 0.8 && Math.random() < 0.2) {
        brush.strokeStyle = "aliceblue";
    }

    brush.lineWidth = 2;
    brush.beginPath();
    brush.moveTo(x, y);
    brush.lineTo(x + side * 22, y + 12 + Math.random() * 16);
    brush.stroke();
}


for (let i = 0; i < 45; i++) {
    const t = 0.08 + Math.sqrt(Math.random()) * 0.88;
    const side = Math.random() * 2 - 1;
    const light = document.createElement("div");
    light.classList.add("light");
    light.style.color = colors[i % colors.length];
    light.style.left = 50 + side * reach(t) * 42 + "%";
    light.style.top = 3 + t * 82 + "%";
    light.style.animationDelay = -Math.random() * 3 + "s";
    tree.appendChild(light);
}