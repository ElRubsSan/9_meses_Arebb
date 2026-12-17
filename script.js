// Elementos de navegación
const step1 = document.getElementById('step-1');
const step2 = document.getElementById('step-2');
const step3 = document.getElementById('step-3');

const btnYes = document.getElementById('btn-yes');
const btnNo = document.getElementById('btn-no');
const btnRecap = document.getElementById('btn-recap');

// Mensajes juguetones si intenta presionar "No"
const noTexts = [
    "¿Segura?",
    "Piénsalo otra vez...",
    "¡Hay pizza argentina!",
    "Ándale di que sí 🥺",
    "No es opción 😂"
];
let noClickCount = 0;

btnNo.addEventListener('click', () => {
    noClickCount++;
    if (noClickCount < noTexts.length) {
        btnNo.textContent = noTexts[noClickCount];
    } else {
        btnNo.style.display = 'none';
    }
    // Hace el botón de "Sí" ligeramente más grande cada vez
    const currentScale = 1 + noClickCount * 0.08;
    btnYes.style.transform = `scale(${currentScale})`;
});

// Pasar al Ticket
btnYes.addEventListener('click', () => {
    step1.classList.remove('active');
    step1.classList.add('hidden');
    step2.classList.remove('hidden');
    step2.classList.add('active');
});

// Pasar al Recap
btnRecap.addEventListener('click', () => {
    step2.classList.remove('active');
    step2.classList.add('hidden');
    step3.classList.remove('hidden');
    step3.classList.add('active');
});

// Lógica del Carrusel
const slides = document.querySelectorAll('.slide');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const indicatorsContainer = document.getElementById('indicators');
let currentIndex = 0;

// Crear puntos indicadores
slides.forEach((_, idx) => {
    const dot = document.createElement('div');
    dot.classList.add('dot');
    if (idx === 0) dot.classList.add('active');
    dot.addEventListener('click', () => showSlide(idx));
    indicatorsContainer.appendChild(dot);
});

const dots = document.querySelectorAll('.dot');

function showSlide(index) {
    // Pausar cualquier video que se esté reproduciendo al cambiar de slide
    const currentVideo = slides[currentIndex].querySelector('video');
    if (currentVideo) currentVideo.pause();

    slides[currentIndex].classList.remove('active');
    dots[currentIndex].classList.remove('active');

    currentIndex = (index + slides.length) % slides.length;

    slides[currentIndex].classList.add('active');
    dots[currentIndex].classList.add('active');
}

prevBtn.addEventListener('click', () => showSlide(currentIndex - 1));
nextBtn.addEventListener('click', () => showSlide(currentIndex + 1));

// Generar corazones flotantes de fondo
const heartsContainer = document.getElementById('hearts-container');
function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.textContent = '❤️';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDuration = (Math.random() * 5 + 5) + 's';
    heart.style.fontSize = (Math.random() * 12 + 12) + 'px';
    heartsContainer.appendChild(heart);

    setTimeout(() => heart.remove(), 10000);
}
setInterval(createHeart, 600);