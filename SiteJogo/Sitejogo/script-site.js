// Sistema de Toast Moderno
const toast = document.getElementById("toast");
function showToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => toast.classList.remove("show"), 2500);
}

// Lógica do Carrossel Hero
const track = document.getElementById('carouselTrack');
const nextBtn = document.getElementById('nextBtn');
const prevBtn = document.getElementById('prevBtn');

if (track) {
  const slides = Array.from(track.children);
  const totalSlides = slides.length;
  let currentIndex = 0;
  let autoSlideInterval;

  function moveToSlide(index) {
    if (index < 0) {
      currentIndex = totalSlides - 1;
    } else if (index >= totalSlides) {
      currentIndex = 0;
    } else {
      currentIndex = index;
    }
    track.style.transform = `translateX(-${currentIndex * 100}%)`;
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      moveToSlide(currentIndex + 1);
      resetAutoPlay();
    });
  }

   if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      moveToSlide(currentIndex - 1);
      resetAutoPlay();
    });
  }
  
  function startAutoPlay() {
    autoSlideInterval = setInterval(() => {
      moveToSlide(currentIndex + 1);
    }, 5000);
  }

  function resetAutoPlay() {
    clearInterval(autoSlideInterval);
    startAutoPlay();
  }

  startAutoPlay();
}

// Interações e Feedbacks por Toast
const playNowBtn = document.getElementById("playNow");
if (playNowBtn) {
  playNowBtn.addEventListener("click", () => {
    showToast("Iniciando a simulação do EletroSim...");
  });
}

document.querySelectorAll(".team-card").forEach(card => {
  card.addEventListener("click", () => {
    const name = card.querySelector("span").innerText;
    showToast(`Abrindo perfil do GitHub de ${name}`);
  });
});