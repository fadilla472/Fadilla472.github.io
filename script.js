// Menandai menu yang aktif sesuai bagian yang sedang dilihat
const links = document.querySelectorAll("nav a");
const sections = document.querySelectorAll("section[id]");

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            links.forEach((a) => {
                const active = a.getAttribute("href") === "#" + entry.target.id;
                a.style.color = active ? "#ff3d9a" : "";
            });
        }
    });
}, { rootMargin: "-40% 0px -55% 0px" });

sections.forEach((s) => observer.observe(s));