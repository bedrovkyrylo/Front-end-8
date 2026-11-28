function makeSlider(box) {
    var slides = box.querySelectorAll(".slide");
    var dots = box.querySelectorAll(".dot");
    var current = 0;

    function show(n) {
        current = (n + slides.length) % slides.length;
        slides.forEach(function (slide, i) {
            slide.classList.toggle("active", i === current);
        });
        dots.forEach(function (dot, i) {
            dot.classList.toggle("active", i === current);
        });
    }

    box.querySelector(".arrow_prev").onclick = function () {
        show(current - 1);
    };

    box.querySelector(".arrow_next").onclick = function () {
        show(current + 1);
    };

    dots.forEach(function (dot, i) {
        dot.onclick = function () {
            show(i);
        };
    });
}

document.querySelectorAll(".js_slider").forEach(makeSlider);