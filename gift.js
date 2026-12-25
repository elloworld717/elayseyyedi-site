const gift = document.querySelector(".gift");
const party = document.querySelector(".party");
const video = document.querySelector(".video");

gift.addEventListener("click", () => {

    party.classList.add("show");
    video.load();

});

video.addEventListener("animationend", () => {

    setTimeout(() => {

        if (party.classList.contains("show")) {
            video.play();
        }

    }, 400);

});

party.addEventListener("click", (event) => {

    if (event.target === party) {

        party.classList.remove("show");
        video.pause();
        video.currentTime = 0;

    }

})