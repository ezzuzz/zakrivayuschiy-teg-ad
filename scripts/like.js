document.querySelectorAll('.card__actions').forEach((actions) => {
  const iconButton = actions.querySelector('.card__icon-button');
  const textButton = actions.querySelector('.card__like-button');
  const heart = iconButton.querySelector('.like-icon');
  const buttonText = textButton.querySelector('.button__text');
  let labelUpdate;

  function toggleLike() {
    const isLiked = heart.classList.toggle('is-liked');
    iconButton.setAttribute('aria-pressed', String(isLiked));
    clearTimeout(labelUpdate);
    labelUpdate = setTimeout(() => {
      buttonText.textContent = isLiked ? 'Unlike' : 'Like';
    }, 500);
  }

  iconButton.addEventListener('click', toggleLike);
  textButton.addEventListener('click', toggleLike);
});
