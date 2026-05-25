const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-link");
const glow = document.getElementById('cursor-glow');
const lightCursor = document.getElementById('light-cursor');
let lastMagnified = null;

window.addEventListener("scroll", () => {
    let current = "";
    sections.forEach((section) => {
        if (pageYOffset >= section.offsetTop - 150) current = section.getAttribute("id");
    });
    navLinks.forEach((link) => {
        link.classList.toggle("active-link", link.getAttribute("href").includes(current));
    });
});

window.addEventListener('mousemove', (e) => {
    window.requestAnimationFrame(() => {
        const isDark = document.documentElement.classList.contains('dark');
        
        if (isDark) {
            glow.style.top = `${e.clientY}px`;
            glow.style.left = `${e.clientX}px`;
            if (lastMagnified) lastMagnified.classList.remove('magnified');
        } else {
            lightCursor.style.top = `${e.clientY}px`;
            lightCursor.style.left = `${e.clientX}px`;

            const el = document.elementFromPoint(e.clientX, e.clientY);
            const target = el?.closest('h1, h2, h3, p, img, a, .project-item, .art-card, .btn, span, iframe');

            if (lastMagnified && lastMagnified !== target) lastMagnified.classList.remove('magnified');
            if (target && !target.closest('nav')) {
                target.classList.add('magnified');
                lastMagnified = target;
            }
        }
    });
});

document.getElementById("theme-toggle").addEventListener("click", () => {
    document.documentElement.classList.toggle("dark");
});

document.querySelector(".hamburger").addEventListener("click", () => {
    document.querySelector(".nav-links").classList.toggle("mobile");
});

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('active-reveal');
    });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

window.openModal = (img, title, desc) => {
    const modal = document.getElementById("modal");
    document.getElementById("modal-img").src = img;
    document.getElementById("modal-title").innerText = title;
    document.getElementById("modal-desc").innerText = desc;
    modal.classList.add("active");
};

window.closeModal = () => document.getElementById("modal").classList.remove("active");