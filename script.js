// 1. Animação de entrada suave quando cada evento entra na tela (Intersection Observer)
const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    },
    { threshold: 0.05 }
);

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

// 2. Controle das setas ← e → de cada carrossel
document.querySelectorAll(".evento").forEach((secao) => {
    const track = secao.querySelector(".carousel-track");
    const prevBtn = secao.querySelector(".prev");
    const nextBtn = secao.querySelector(".next");

    const scrollStep = () => Math.min(track.clientWidth * 0.8, 360);

    prevBtn.addEventListener("click", () => {
        track.scrollBy({ left: -scrollStep(), behavior: "smooth" });
    });

    nextBtn.addEventListener("click", () => {
        track.scrollBy({ left: scrollStep(), behavior: "smooth" });
    });
});

// 3. Barra de progresso de rolagem no topo
const progressBar = document.getElementById("progress-bar");

window.addEventListener("scroll", () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    progressBar.style.width = `${progress}%`;
}, { passive: true });