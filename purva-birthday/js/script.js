(() => {
  const slides = [...document.querySelectorAll('.slide')];
  let current = 1;

  const showSlide = (number) => {
    slides.forEach((slide) => {
      slide.classList.toggle('active', Number(slide.dataset.slide) === number);
    });
    current = number;

    if (window.BirthdayConfetti) {
      if (number === 8) {
        window.BirthdayConfetti.start(document.getElementById('confettiLayer'));
      } else {
        window.BirthdayConfetti.stop();
      }
    }

    if (window.BirthdayHearts) {
      number === 1 ? window.BirthdayHearts.start('loadingHearts') : window.BirthdayHearts.stop('loadingHearts');
      number === 6 ? window.BirthdayHearts.start('flowerHearts') : window.BirthdayHearts.stop('flowerHearts');
    }

    if (window.CakeDecor && number === 4) {
      window.CakeDecor.startDecorating('decorateSprinkles');
    }
    if (window.CakeDecor && number !== 4) {
      window.CakeDecor.stopDecorating('decorateSprinkles');
    }
    if (window.CakeCut && number === 5) {
      window.CakeCut.init();
    }
    if (window.CakeCut && number !== 5) {
      window.CakeCut.stopCutSprinkles();
    }
  };

  setTimeout(() => showSlide(2), 2000);

  document.body.addEventListener('click', (event) => {
    const btn = event.target.closest('[data-next]');
    if (btn) showSlide(Number(btn.dataset.next));
  });

  document.getElementById('giftButton')?.addEventListener('click', () => showSlide(4));

  document.getElementById('secretBtn')?.addEventListener('click', () => {
    document.getElementById('secretPopup')?.classList.remove('hidden');
  });

  document.getElementById('closePopup')?.addEventListener('click', () => {
    document.getElementById('secretPopup')?.classList.add('hidden');
  });

  showSlide(current);
})();
