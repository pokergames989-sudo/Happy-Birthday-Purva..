(() => {
  const timers = new Map();

  const spawnHeart = (layer) => {
    const heart = document.createElement('span');
    heart.className = 'floating-heart';
    heart.textContent = '💖';
    heart.style.left = `${Math.random() * 100}%`;
    heart.style.animationName = 'driftFall';
    heart.style.animationDuration = `${3.5 + Math.random() * 2.5}s`;
    layer.appendChild(heart);
    setTimeout(() => heart.remove(), 6500);
  };

  const start = (id) => {
    const layer = document.getElementById(id);
    if (!layer || timers.has(id)) return;
    timers.set(id, setInterval(() => spawnHeart(layer), 240));
  };

  const stop = (id) => {
    if (timers.has(id)) {
      clearInterval(timers.get(id));
      timers.delete(id);
    }
    const layer = document.getElementById(id);
    if (layer) layer.innerHTML = '';
  };

  window.BirthdayHearts = { start, stop };
})();
