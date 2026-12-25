const message = document.querySelector("p");
const aurora = document.querySelector(".aurora");
const hint = document.querySelector(".hint");

const observer = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
        message.classList.add("show");
        aurora.classList.add("show");
        hint.classList.add("show");
    }else {
        message.classList.remove("show");
        aurora.classList.remove("show");
        hint.classList.remove("show");
    }
});

observer.observe(message);