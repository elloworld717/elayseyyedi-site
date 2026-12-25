const canvas = document.querySelector(".aurora");
const pen = canvas.getContext("2d");
canvas.width = window.innerWidth / 4;
canvas.height = 200;

function wave(x, time) {
    return Math.sin(x * 0.011 + time)
        + Math.sin(x * 0.027 - time * 0.7)
        + Math.sin(x * 0.053 + time * 1.3) * 0.5;
}

function curtain(bottom, color, tip, time) {

    for (let x = 0; x < canvas.width; x++) {

        const y = bottom + wave(x, time) * 14;
        const height = 75 + wave(x * 3, time * 2) * 18;
        const light = 0.3 + wave(x * 1.7, -time * 1.5) * 0.14;

        const ray = pen.createLinearGradient(0, y, 0, y - height);
        ray.addColorStop(0, "transparent");
        ray.addColorStop(0.15, color);
        ray.addColorStop(0.55, tip);
        ray.addColorStop(1, "transparent");

        pen.globalAlpha = Math.max(0, light);
        pen.fillStyle = ray;
        pen.fillRect(x, y - height, 1, height);

    }

}

function draw(ms) {

    const time = ms / 4000;
    pen.clearRect(0, 0, canvas.width, canvas.height);
    curtain(95, "mediumspringgreen", "teal", time);
    curtain(125, "springgreen", "crimson", time + 20);
    curtain(70, "turquoise", "mediumorchid", time + 50);
    requestAnimationFrame(draw);

}

requestAnimationFrame(draw);