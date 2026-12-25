const message = document.querySelector("p");
const aurora = document.querySelector(".aurora");

const observer = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
        message.classList.add("show");
        aurora.classList.add("show");
    }else {
        message.classList.remove("show");
        aurora.classList.remove("show");
    }
});

observer.observe(message);