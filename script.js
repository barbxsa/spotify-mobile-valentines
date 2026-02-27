/* ============================
   Configuração - Edite aqui!
   ============================ */
const CONFIG = {
  songTitle: 'Give u the moon',
  songArtist: 'Lil Peep',
  audioSrc: 'assets/audio/give-u-the-moon.mp3',

  // Adicione os nomes dos seus arquivos de imagem aqui
  // Coloque os arquivos em assets/images/
  images: [
    'assets/images/foto1.jpg',
    'assets/images/foto2.jpg',
    'assets/images/foto3.jpg',
    'assets/images/foto4.jpg',
    'assets/images/foto5.jpg',
    'assets/images/foto6.jpg',
    'assets/images/foto7.jpg',
    'assets/images/foto8.jpg',
    'assets/images/foto9.jpg',
    'assets/images/foto10.jpg',
    'assets/images/foto11.jpg',
    'assets/images/foto12.jpg',
    'assets/images/foto13.jpg',
    'assets/images/foto14.jpg',
  ],

  // Data de início do relacionamento
  sinceYear: 2023,
  sinceMonth: 7, // julho = 7
};

/* ============================
   Inicialização
   ============================ */
document.addEventListener('DOMContentLoaded', () => {
  applyConfig();
  initCarousel();
  initPlayer();
  initStats();
});

function applyConfig() {
  const audioEl = document.getElementById('audio-player');
  const sourceEl = audioEl.querySelector('source');
  sourceEl.src = CONFIG.audioSrc;
  audioEl.load();

  document.getElementById('song-title').textContent = CONFIG.songTitle;
  document.getElementById('display-song-title').textContent = CONFIG.songTitle;
  document.getElementById('display-song-artist').textContent = CONFIG.songArtist;
  document.title = `${CONFIG.songTitle} — ${CONFIG.songArtist}`;
}

/* ============================
   Carrossel
   ============================ */
function initCarousel() {
  const track = document.getElementById('carousel-track');
  const dotsContainer = document.getElementById('carousel-dots');

  // Filtra imagens que existem (tenta carregar; se falhar usa placeholder)
  const images = CONFIG.images.filter(src => src && src.trim() !== '');

  if (images.length === 0) {
    // Mantém o placeholder já no HTML e não adiciona dots
    return;
  }

  // Limpa o placeholder
  track.innerHTML = '';

  // Cria slides
  images.forEach((src, index) => {
    const slide = document.createElement('div');
    slide.className = 'carousel-slide';

    const img = document.createElement('img');
    img.src = src;
    img.alt = `Foto ${index + 1}`;
    img.loading = index === 0 ? 'eager' : 'lazy';

    // Fallback se a imagem não carregar
    img.onerror = () => {
      slide.classList.add('placeholder-slide');
      slide.innerHTML = '<div class="placeholder-heart">♥</div>';
    };

    slide.appendChild(img);
    track.appendChild(slide);
  });

  // Cria dots
  images.forEach((_, index) => {
    const dot = document.createElement('div');
    dot.className = 'carousel-dot' + (index === 0 ? ' active' : '');
    dot.addEventListener('click', () => scrollToSlide(index));
    dotsContainer.appendChild(dot);
  });

  // Atualiza dots ao fazer scroll
  let scrollTimeout;
  track.addEventListener('scroll', () => {
    clearTimeout(scrollTimeout);
    scrollTimeout = setTimeout(() => {
      const slideWidth = track.clientWidth;
      const activeIndex = Math.round(track.scrollLeft / slideWidth);
      updateDots(activeIndex);
    }, 50);
  });
}

function scrollToSlide(index) {
  const track = document.getElementById('carousel-track');
  const slideWidth = track.clientWidth;
  track.scrollTo({ left: slideWidth * index, behavior: 'smooth' });
  updateDots(index);
}

function updateDots(activeIndex) {
  const dots = document.querySelectorAll('.carousel-dot');
  dots.forEach((dot, i) => {
    dot.classList.toggle('active', i === activeIndex);
  });
}

/* ============================
   Player de áudio
   ============================ */
function initPlayer() {
  const audio = document.getElementById('audio-player');
  const btnPlay = document.getElementById('btn-play');
  const iconPlay = document.getElementById('icon-play');
  const iconPause = document.getElementById('icon-pause');
  const btnPrev = document.getElementById('btn-prev');
  const btnNext = document.getElementById('btn-next');
  const btnShuffle = document.getElementById('btn-shuffle');
  const btnRepeat = document.getElementById('btn-repeat');
  const progressContainer = document.getElementById('progress-container');
  const progressFill = document.getElementById('progress-fill');
  const progressThumb = document.getElementById('progress-thumb');
  const timeCurrent = document.getElementById('time-current');
  const timeRemaining = document.getElementById('time-remaining');

  let isSeeking = false;
  let shuffleOn = false;
  let repeatOn = false;

  // Play / Pause
  btnPlay.addEventListener('click', () => {
    if (audio.paused) {
      audio.play().catch(() => {
        // Autoplay bloqueado pelo navegador
      });
    } else {
      audio.pause();
    }
  });

  audio.addEventListener('play', () => {
    iconPlay.style.display = 'none';
    iconPause.style.display = 'block';
  });

  audio.addEventListener('pause', () => {
    iconPlay.style.display = 'block';
    iconPause.style.display = 'none';
  });

  // Atualiza barra de progresso
  audio.addEventListener('timeupdate', () => {
    if (isSeeking || !audio.duration) return;
    const pct = (audio.currentTime / audio.duration) * 100;
    updateProgress(pct);
    timeCurrent.textContent = formatTime(audio.currentTime);
    timeRemaining.textContent = '-' + formatTime(audio.duration - audio.currentTime);
  });

  // Duração carregada
  audio.addEventListener('loadedmetadata', () => {
    timeCurrent.textContent = formatTime(0);
    timeRemaining.textContent = '-' + formatTime(audio.duration);
  });

  // Fim da música
  audio.addEventListener('ended', () => {
    if (repeatOn) {
      audio.currentTime = 0;
      audio.play();
    } else {
      iconPlay.style.display = 'block';
      iconPause.style.display = 'none';
    }
  });

  // Seek por clique na barra
  progressContainer.addEventListener('click', (e) => {
    if (!audio.duration) return;
    const rect = progressContainer.querySelector('.progress-bar-bg').getBoundingClientRect();
    const x = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
    const pct = (x / rect.width) * 100;
    audio.currentTime = (pct / 100) * audio.duration;
    updateProgress(pct);
  });

  // Seek por arrastar
  progressContainer.addEventListener('mousedown', (e) => {
    isSeeking = true;

    const onMove = (e) => {
      if (!audio.duration) return;
      const rect = progressContainer.querySelector('.progress-bar-bg').getBoundingClientRect();
      const x = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
      const pct = (x / rect.width) * 100;
      updateProgress(pct);
      audio.currentTime = (pct / 100) * audio.duration;
    };

    const onUp = () => {
      isSeeking = false;
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseup', onUp);
    };

    document.addEventListener('mousemove', onMove);
    document.addEventListener('mouseup', onUp);
  });

  // Touch seek
  progressContainer.addEventListener('touchstart', (e) => {
    isSeeking = true;
    e.preventDefault();
  }, { passive: false });

  progressContainer.addEventListener('touchmove', (e) => {
    if (!isSeeking || !audio.duration) return;
    e.preventDefault();
    const touch = e.touches[0];
    const rect = progressContainer.querySelector('.progress-bar-bg').getBoundingClientRect();
    const x = Math.max(0, Math.min(touch.clientX - rect.left, rect.width));
    const pct = (x / rect.width) * 100;
    updateProgress(pct);
    audio.currentTime = (pct / 100) * audio.duration;
  }, { passive: false });

  progressContainer.addEventListener('touchend', () => {
    isSeeking = false;
  });

  // Botão anterior (volta para o início da música)
  btnPrev.addEventListener('click', () => {
    if (audio.currentTime > 3) {
      audio.currentTime = 0;
    } else {
      audio.currentTime = 0;
    }
  });

  // Botão próxima (vai para o fim — sem playlist real)
  btnNext.addEventListener('click', () => {
    audio.currentTime = audio.duration || 0;
  });

  // Shuffle (visual toggle)
  btnShuffle.addEventListener('click', () => {
    shuffleOn = !shuffleOn;
    btnShuffle.classList.toggle('active', shuffleOn);
  });

  // Repeat
  btnRepeat.addEventListener('click', () => {
    repeatOn = !repeatOn;
    btnRepeat.classList.toggle('active', repeatOn);
  });

  function updateProgress(pct) {
    pct = Math.max(0, Math.min(100, pct));
    progressFill.style.width = pct + '%';
    progressThumb.style.left = pct + '%';
  }
}

/* ============================
   Stats do casal
   ============================ */
function initStats() {
  const since = new Date(CONFIG.sinceYear, CONFIG.sinceMonth - 1, 1);
  const now = new Date();

  const diffMs = now - since;
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  const years = now.getFullYear() - since.getFullYear();
  const months = now.getMonth() - since.getMonth() + years * 12;

  document.getElementById('months-together').textContent = months;
  document.getElementById('days-together').textContent = diffDays.toLocaleString('pt-BR');
}

/* ============================
   Utilitários
   ============================ */
function formatTime(seconds) {
  if (isNaN(seconds)) return '0:00';
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
}
