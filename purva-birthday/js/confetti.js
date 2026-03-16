(() => {
  let timer = null;
  let currentLayer = null;
  const colors = ['#ffd4e8', '#d4c1ff', '#cde7ff', '#ffe7c7', '#e0ffd9'];

  const spawnConfetti = () => {
    if (!currentLayer) return;
    const piece = document.createElement('span');
    piece.className = 'confetti-piece';
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    piece.style.animationName = 'driftFall';
    piece.style.animationDuration = `${3 + Math.random() * 3}s`;
    currentLayer.appendChild(piece);
    setTimeout(() => piece.remove(), 7000);
  };

  const start = (layer) => {
    if (!layer || timer) return;
    currentLayer = layer;
    timer = setInterval(spawnConfetti, 120);
  };

  const stop = () => {
    if (timer) clearInterval(timer);
    timer = null;
    if (currentLayer) currentLayer.innerHTML = '';
    currentLayer = null;
  };

  window.BirthdayConfetti = { start, stop };
})();
