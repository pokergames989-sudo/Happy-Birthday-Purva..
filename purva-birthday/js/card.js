(() => {
  const card = document.getElementById('flipCard');
  if (!card) return;

  card.addEventListener('click', () => {
    card.classList.toggle('flipped');
  });
})();
