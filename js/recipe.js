document.addEventListener('DOMContentLoaded', () => {
  const params = new URLSearchParams(location.search);
  const id = params.get('id');
  const recipe = id && window.RECIPES ? window.RECIPES[id] : null;

  const main = document.querySelector('.recipe-page');
  if (!main) return;

  if (!recipe) {
    main.innerHTML = '<p class="recipe-error">Рецепт не найден</p>';
    return;
  }

  document.title = recipe.title + ' — Recipes.com';

  // ---- Ингредиенты ----
  const ingredientsHtml = (recipe.ingredients || [])
    .map(group => `
      <p class="ingredients__title">${group.title}</p>
      <ul class="ingredients__list">
        ${group.items.map(item => `<li class="ingredients__item">${item}</li>`).join('')}
      </ul>
    `)
    .join('');

  // ---- Шаги ----
  const stepsHtml = (recipe.steps || [])
    .map((step, i) => {
      const timerHtml = step.timer ? `
        <div class="timer-container">
          <div class="timer-icon">
            <img src="img/timer.png" alt="Часы">
          </div>
          <div class="right-column">
            <div class="progress-bar-container">
              <div class="progress-bar"></div>
            </div>
            <div class="controls-row">
              <span class="current-time">00:00:00</span>
              <div class="time-selector-wrapper">
                <input type="text" class="time-input" placeholder="${step.timer}" value="${step.timer}">
                <img src="img/angle-bottom.png" alt="" class="arrow-down-img">
              </div>
            </div>
          </div>
          <button class="play-btn">
            <img src="img/play.png" alt="Play" class="play-icon btn-icon">
            <img src="img/pause.png" alt="Pause" class="pause-icon btn-icon hidden">
          </button>
        </div>
      ` : '';

      const optionalSpan = step.optional
        ? ' <span class="steps__optional">(по желанию)</span>'
        : '';

      return `
        <li class="steps__item">
          <figure class="steps__figure">
            <img class="steps__img" src="${step.img}" alt="${step.alt || ''}">
          </figure>
          <div class="step">
            <h3 class="steps__step-title">${step.title}${optionalSpan}</h3>
            <p class="steps__text">${step.text}</p>
            ${timerHtml}
          </div>
        </li>
      `;
    })
    .join('');

  // ---- Полная замена содержимого .recipe-page ----
  // ВАЖНО: вместо <span class="likes"> теперь <button class="likes" id="recipe-like-btn">
  main.innerHTML = `
    <section class="details">
      <figure class="recipe-detail__main-figure">
        <img class="recipe-detail__main-img" src="${recipe.img}" alt="${recipe.alt || recipe.title}">
      </figure>
      <div class="div_details">
        <div class="receipe_title">
          <h3>${recipe.title}</h3>
          <button type="button" class="likes" id="recipe-like-btn" aria-label="Поставить лайк">
            <img src="img/heart.png" alt="лайк"> <span class="likes__count">${recipe.likes || 0}</span>
          </button>
        </div>
        <section class="ingredients">
          ${ingredientsHtml}
        </section>
      </div>
    </section>
    <div class="steps">
      <h2 class="steps__title">Этапы рецепта</h2>
      <ol class="steps__list">
        ${stepsHtml}
      </ol>
    </div>
  `;

  // ---- Инициализация лайка ----
  if (window.LikesStore) {
    const likeBtn = main.querySelector('#recipe-like-btn');
    const countEl = likeBtn.querySelector('.likes__count');
    const imgEl = likeBtn.querySelector('img');

    const renderLike = () => {
      const count = window.LikesStore.getDisplayCount(id, recipe.likes || 0);
      const liked = window.LikesStore.isLiked(id);

      countEl.textContent = count;
      imgEl.src = liked ? 'img/like.png' : 'img/heart.png';
      likeBtn.classList.toggle('likes--active', liked);
    };

    likeBtn.addEventListener('click', () => {
      if (!window.LikesStore.isAuthorized()) {
        window.location.href = '/login.html';
        return;
      }
      window.LikesStore.toggleLike(id, recipe.likes || 0);
      renderLike();
    });

    renderLike();
  }

  // ---- Переинициализация таймеров ----
  if (typeof window.initTimers === 'function') {
    window.initTimers();
  }
});