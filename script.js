// Função para rolar o carrossel
function scrollCarousel(carouselId, direction) {
  const carousel = document.getElementById(carouselId);
  if (!carousel) return;
  
  // Calcula a largura de um item + gap
  const item = carousel.querySelector('.carousel-item');
  if (!item) return;
  
  const itemWidth = item.offsetWidth + 20; // 20px = gap (definido no CSS)
  carousel.scrollBy({
    left: itemWidth * direction,
    behavior: 'smooth'
  });
}

// Inicialização após carregar o DOM
document.addEventListener('DOMContentLoaded', () => {
  const playButton = document.getElementById('playButton');
  const audio = document.getElementById('loveSong');

  // Se não encontrar os elementos, sai
  if (!playButton || !audio) {
    console.error('Botão "Assistir" ou áudio não encontrados.');
    return;
  }

  // Evento de clique no botão "Assistir"
  playButton.addEventListener('click', () => {
    if (audio.paused) {
      // Tenta tocar
      audio.play()
        .then(() => {
          playButton.innerHTML = '<span>⏸</span> Pausar';
          playButton.style.background = '#007bff';
        })
        .catch(err => {
          console.warn('Erro ao tocar áudio:', err);
          alert('⚠️ Não foi possível tocar a música.\n\nVerifique:\n• O arquivo "musica.mp3" está na pasta?\n• O navegador permite áudio?\n• Você clicou para liberar o áudio (em celulares)?');
        });
    } else {
      // Pausa
      audio.pause();
      playButton.innerHTML = '<span>▶</span> Tocar a Musica';
      playButton.style.background = '#fff';
    }
  });

  // Quando a música terminar, volta ao estado inicial
  audio.addEventListener('ended', () => {
    playButton.innerHTML = '<span>▶</span> Assistir';
    playButton.style.background = '#fff';
  });

  // Opcional: permite pausar com tecla Espaço (acessibilidade)
  document.addEventListener('keydown', (e) => {
    if (e.code === 'Space' && e.target === document.body) {
      e.preventDefault();
      playButton.click();
    }
  });
});