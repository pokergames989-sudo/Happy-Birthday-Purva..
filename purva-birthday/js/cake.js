(() => {
  let decorateTimer = null;
  let cutSprinkleTimer = null;

  const sprinkleColors = ['#ff9fcf', '#bda4ff', '#9dd8ff', '#ffe39f'];

  const spawnSprinkle = (layer) => {
    if (!layer) return;
    const sprinkle = document.createElement('span');
    sprinkle.className = 'sprinkle-piece';
    sprinkle.style.left = `${20 + Math.random() * 60}%`;
    sprinkle.style.background = sprinkleColors[Math.floor(Math.random() * sprinkleColors.length)];
    sprinkle.style.animationName = 'sprinkleDrop';
    sprinkle.style.animationDuration = `${1 + Math.random() * 0.8}s`;
    layer.appendChild(sprinkle);

    setTimeout(() => {
      sprinkle.style.top = '165px';
      sprinkle.style.animation = 'none';
      sprinkle.style.transform = `rotate(${Math.random() * 360}deg)`;
    }, 1000);
  };

  const startDecorating = (layerId) => {
    const layer = document.getElementById(layerId);
    if (!layer || decorateTimer) return;
    decorateTimer = setInterval(() => spawnSprinkle(layer), 220);
  };

  const stopDecorating = (layerId) => {
    if (decorateTimer) clearInterval(decorateTimer);
    decorateTimer = null;
    const layer = document.getElementById(layerId);
    if (layer) layer.innerHTML = '';
  };

  const stopCutSprinkles = () => {
    if (cutSprinkleTimer) clearInterval(cutSprinkleTimer);
    cutSprinkleTimer = null;
    const layer = document.getElementById('cutSprinkles');
    if (layer) layer.innerHTML = '';
  };

  const runCutAnimation = () => {
    const knife = document.getElementById('knife');
    const wholeCake = document.getElementById('wholeCake');
    const slices = document.getElementById('cakeSlices');
    const reveal = document.getElementById('birthdayReveal');
    const cutBtn = document.getElementById('cutBtn');
    const postBtn = document.getElementById('postCutBtn');
    const sprinkleLayer = document.getElementById('cutSprinkles');

    if (!knife || !wholeCake || !slices || !reveal || !cutBtn || !postBtn || !sprinkleLayer) return;

    cutBtn.disabled = true;

    knife.animate(
      [
        { transform: 'translateX(0)' },
        { transform: 'translateX(240px)' },
        { transform: 'translateX(420px)' }
      ],
      { duration: 4200, easing: 'ease-in-out', fill: 'forwards' }
    );

    setTimeout(() => {
      wholeCake.style.transform = 'scaleX(0.96)';
      wholeCake.style.opacity = '0.7';
    }, 2300);

    setTimeout(() => {
      wholeCake.classList.add('hidden');
      slices.classList.remove('hidden');
    }, 3000);

    setTimeout(() => {
      reveal.classList.remove('hidden');
      postBtn.classList.remove('hidden');
      cutSprinkleTimer = setInterval(() => spawnSprinkle(sprinkleLayer), 180);
    }, 4200);
  };

  const init = () => {
    const cutBtn = document.getElementById('cutBtn');
    if (!cutBtn || cutBtn.dataset.bound) return;
    cutBtn.dataset.bound = '1';
    cutBtn.addEventListener('click', runCutAnimation);
  };

  window.CakeDecor = { startDecorating, stopDecorating };
  window.CakeCut = { init, stopCutSprinkles };
})();
