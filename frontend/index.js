
const slider = document.getElementById("reviewSlider");

document.getElementById("nextBtn").addEventListener("click", () => {
    slider.scrollBy({
        left: slider.clientWidth * 0.8,
        behavior: "smooth"
    });
});

document.getElementById("prevBtn").addEventListener("click", () => {
    slider.scrollBy({
        left: -slider.clientWidth * 0.8,
        behavior: "smooth"
    });
});

// Automatic scrolling
let autoScroll = setInterval(() => {
    const maxScroll = slider.scrollWidth - slider.clientWidth;

    if (slider.scrollLeft >= maxScroll - 5) {
        slider.scrollTo({
            left: 0,
            behavior: "smooth"
        });
    } else {
        slider.scrollBy({
            left: slider.clientWidth * 0.8,
            behavior: "smooth"
        });
    }
}, 3500);

// Pause when user interacts
slider.addEventListener("mouseenter", () => {
    clearInterval(autoScroll);
});
