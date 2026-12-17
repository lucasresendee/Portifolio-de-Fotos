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
    { threshold: 0.08 }
);

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

// 2. Controle das setas ← e → de cada carrossel
// 2. Controle das setas ← e → com loop (volta para a primeira/última foto)
document.querySelectorAll(".evento").forEach((secao) => {
    const track = secao.querySelector(".carousel-track");
    const prevBtn = secao.querySelector(".prev");
    const nextBtn = secao.querySelector(".next");

    const scrollStep = () => Math.min(track.clientWidth * 0.8, 360);

    prevBtn.addEventListener("click", () => {
        if (track.scrollLeft <= 5) {
            track.scrollTo({ left: track.scrollWidth, behavior: "smooth" });
        } else {
            track.scrollBy({ left: -scrollStep(), behavior: "smooth" });
        }
    });

    nextBtn.addEventListener("click", () => {
        const noFinal = track.scrollLeft + track.clientWidth >= track.scrollWidth - 5;
        if (noFinal) {
            track.scrollTo({ left: 0, behavior: "smooth" });
        } else {
            track.scrollBy({ left: scrollStep(), behavior: "smooth" });
        }
    });
});

// 3. Barra de progresso e efeito parallax suave no topo (parallax apenas no desktop)
const progressBar = document.getElementById("progress-bar");
const heroContent = document.querySelector(".hero-content");

window.addEventListener("scroll", () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    progressBar.style.width = `${progress}%`;

    if (heroContent && window.innerWidth > 768 && scrollTop < 500) {
        heroContent.style.transform = `translateY(${scrollTop * 0.18}px)`;
        heroContent.style.opacity = `${Math.max(0, 1 - scrollTop / 420)}`;
    } else if (heroContent && window.innerWidth <= 768) {
        heroContent.style.transform = "";
        heroContent.style.opacity = "";
    }
}, { passive: true });

// 4. Lightbox (abre com 1 clique/toque, zoom e fechamento rápido)
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const zoomLevel = document.getElementById("zoom-level");
const zoomInBtn = document.getElementById("zoom-in");
const zoomOutBtn = document.getElementById("zoom-out");
const closeBtn = document.getElementById("lightbox-close");

let scale = 1;
const MIN_SCALE = 1;
const MAX_SCALE = 3;

function setZoom(novo) {
    scale = Math.min(MAX_SCALE, Math.max(MIN_SCALE, novo));
    lightboxImg.style.transform = `scale(${scale})`;
    lightboxImg.classList.toggle("zoomed", scale > 1);
    zoomLevel.textContent = `${Math.round(scale * 100)}%`;
}

function abrirLightbox(img) {
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    setZoom(1);
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
}

function fecharLightbox() {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    setZoom(1);
}

// 1 clique/toque funciona no celular e no desktop sem conflitar com o arraste
document.querySelectorAll(".carousel-track img").forEach((img) => {
    img.addEventListener("click", () => abrirLightbox(img));
});

zoomInBtn.addEventListener("click", () => setZoom(scale + 0.5));
zoomOutBtn.addEventListener("click", () => setZoom(scale - 0.5));

lightboxImg.addEventListener("click", () => {
    setZoom(scale === 1 ? 2 : 1);
});

lightbox.addEventListener("wheel", (e) => {
    if (!lightbox.classList.contains("open")) return;
    e.preventDefault();
    setZoom(scale + (e.deltaY < 0 ? 0.25 : -0.25));
}, { passive: false });

closeBtn.addEventListener("click", fecharLightbox);
lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) fecharLightbox();
});
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && lightbox.classList.contains("open")) {
        fecharLightbox();
    }
});