const headerHeight = 90;

window.addEventListener("scroll", () => {
    const btn = document.getElementById("scrollBtn");
    if (window.scrollY > headerHeight) {
        btn.style.display = "block";
    } else {
        btn.style.display = "none";
    }
});

document.getElementById("scrollBtn").addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});

window.addEventListener("load", () => {
    const elements = document.querySelectorAll("div, section, h1, h2, h3, h4, h5, h6, p, button"); // استبعدنا الصور

    elements.forEach((el, index) => {
        el.style.opacity = 0;
        el.style.transform = "translateY(30px)";
        el.style.transition = "opacity 0.8s ease, transform 0.8s ease";

        setTimeout(() => {
            el.style.opacity = 1;
            el.style.transform = "translateY(0)";
        }, 100 * index);
    });
});


