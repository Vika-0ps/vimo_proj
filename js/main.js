const burger = document.querySelector(".header__burger");
const menu = document.querySelector(".sidebar-nav");
const logo = document.querySelector(".catalog__logo");

if (burger && menu) {
  function closeMenu() {
    menu.classList.remove("sidebar-nav__open");
    burger.classList.remove("header__burger__active");
    logo.classList.remove("catalog__logo__active");
    document.body.classList.remove("no-scroll");
    burger.setAttribute("aria-expanded", "false");
  }

  function openMenu() {
    menu.classList.add("sidebar-nav__open");
    burger.classList.add("header__burger__active");
    logo.classList.add("catalog__logo__active");
    document.body.classList.add("no-scroll");
    burger.setAttribute("aria-expanded", "true");
  }

  burger.addEventListener("click", () => {
    if (menu.classList.contains("sidebar-nav__open")) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menu.classList.contains("sidebar-nav__open")) {
      closeMenu();
    }
  });

   window.addEventListener("scroll", () => {
     if (window.scrollY > 50 && menu.classList.contains("sidebar-nav__open")) {
       closeMenu();
     }
   });
}


const AUTH_KEY = 'recipes_auth';

function isAuthorized() {
  return localStorage.getItem(AUTH_KEY) === 'true';
}

function setAuthorized(value) {
  localStorage.setItem(AUTH_KEY, value ? 'true' : 'false');
}

const NOTIFICATIONS_KEY = 'recipes_notifications';

function areNotificationsEnabled() {
  return localStorage.getItem(NOTIFICATIONS_KEY) === 'on';
}

function setNotificationsEnabled(value) {
  localStorage.setItem(NOTIFICATIONS_KEY, value ? 'on' : 'off');
}

const enter = document.querySelector(".header__enter");
const userMenu = document.querySelector(".user-menu");
const cabin = document.querySelector(".user-menu__title");

if (enter && userMenu) {
  function applyAuthState() {
    if (isAuthorized()) {
      userMenu.classList.remove("user-menu__hidden");
      enter.classList.add("header__enter__authorized");
    } else {
      userMenu.classList.add("user-menu__hidden");
      userMenu.classList.remove("user-menu__open");
      enter.classList.remove("header__enter__authorized", "header__enter__active");
      document.body.classList.remove("no-scroll");
    }
  }

  const notifSelect = document.getElementById('notifications-select');
if (notifSelect) {
  notifSelect.value = areNotificationsEnabled() ? 'on' : 'off';
  notifSelect.addEventListener('change', () => {
    setNotificationsEnabled(notifSelect.value === 'on');
  });
}

  function closeUserMenu() {
    userMenu.classList.remove("user-menu__open");
    enter.classList.remove("header__enter__active");
    if (cabin) cabin.classList.remove("user-menu__title__active");
    document.body.classList.remove("no-scroll");
    enter.setAttribute("aria-expanded", "false");
  }

  function openUserMenu() {
    userMenu.classList.add("user-menu__open");
    enter.classList.add("header__enter__active");
    if (cabin) cabin.classList.add("user-menu__title__active");
    document.body.classList.add("no-scroll");
    enter.setAttribute("aria-expanded", "true");
  }

  enter.addEventListener("click", (e) => {
    if (!isAuthorized()) {
      e.preventDefault();
      e.stopPropagation();
      window.location.href = "/login.html";
      return;
    }

    if (userMenu.classList.contains("user-menu__open")) {
      closeUserMenu();
    } else {
      openUserMenu();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && userMenu.classList.contains("user-menu__open")) {
      closeUserMenu();
    }
  });

  window.addEventListener("scroll", () => {
    if (window.scrollY > 50 && userMenu.classList.contains("user-menu__open")) {
      closeUserMenu();
    }
  });

  const logoutLink = document.querySelector(".user-menu__logout-link");
  if (logoutLink) {
    logoutLink.addEventListener("click", () => {
      setAuthorized(false);
      localStorage.removeItem("login");
      closeUserMenu();
      applyAuthState();
      window.location.href = "/index.html";
    });
  }

  applyAuthState();
}


function getOrCreateError(field) {
  const label = field.querySelector(".label_auth");
  let error = field.querySelector(".form__error");
  if (!error) {
    error = document.createElement("span");
    error.className = "form__error";
    if (label && label.nextSibling) {
      label.parentNode.insertBefore(error, label.nextSibling);
    } else if (label) {
      label.parentNode.appendChild(error);
    } else {
      field.insertBefore(error, field.firstChild);
    }
  }
  return error;
}

function validateField(input, rules) {
  const field = input.closest(".form__field") || input.parentElement;
  const error = getOrCreateError(field);
  const value = input.value.trim();
  const message = rules(value);

  if (message) {
    field.classList.add("form__field_error");
    error.textContent = message;
    return false;
  }
  field.classList.remove("form__field_error");
  error.textContent = "";
  return true;
}

const loginRules = (v) =>
  v.length < 2 ? "Введите имя (минимум 2 символа)" : "";

const emailRules = (v) =>
  !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? "Введите корректный email" : "";

const passwordRules = (v) =>
  v.length < 6 ? "Пароль должен быть не менее 6 символов" : "";

function bindFormValidation(form) {
  if (!form) return;
  form.setAttribute("novalidate", "novalidate");

  const loginInput = form.querySelector('[name="login"]');
  const emailInput = form.querySelector('[name="email"]');
  const passwordInput = form.querySelector('[name="password"]');

  if (loginInput) loginInput.addEventListener("blur", () => validateField(loginInput, loginRules));
  if (emailInput) emailInput.addEventListener("blur", () => validateField(emailInput, emailRules));
  if (passwordInput) passwordInput.addEventListener("blur", () => validateField(passwordInput, passwordRules));

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    let isValid = true;
    if (loginInput) isValid = validateField(loginInput, loginRules) && isValid;
    if (emailInput) isValid = validateField(emailInput, emailRules) && isValid;
    if (passwordInput) isValid = validateField(passwordInput, passwordRules) && isValid;

    if (!isValid) return;

    console.log("Отправка:", {
      login: loginInput?.value.trim() || "",
      email: emailInput?.value.trim() || "",
      password: passwordInput?.value || "",
    });

    localStorage.setItem("login", loginInput?.value.trim() || "");
    localStorage.setItem("email", emailInput?.value.trim() || "");
    if (passwordInput && passwordInput.value) {
      localStorage.setItem("password", passwordInput.value);
    }

    if (typeof setAuthorized === "function") setAuthorized(true);

    window.location.href = "/index.html";
  });
}

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".auth_form, .edit_form").forEach(bindFormValidation);
});
const savedLogin = localStorage.getItem('login');
const nameEl = document.querySelector('.user-menu__name');
if (savedLogin && nameEl) {
  nameEl.textContent = savedLogin;
}

const savedAvatar = localStorage.getItem('user_avatar');
const avatarEl = document.querySelector('.user-menu__avatar');
if (savedAvatar && avatarEl) {
  avatarEl.src = savedAvatar;
}

function initSlider(panel) {
  if (!panel) return null;

  const slider = panel.querySelector('.menu-slider');
  if (!slider) return null;

  const grid = slider.querySelector('.menu-grid');
  const arrowLeft = slider.querySelector('.menu-arrow_left');
  const arrowRight = slider.querySelector('.menu-arrow_right');

  if (!grid || !arrowLeft || !arrowRight) return null;

  if (grid.dataset.sliderReady === 'true') {
    return { grid, arrowLeft, arrowRight, updateArrows: grid._updateArrows };
  }

  const getStep = () => {
    const card = grid.querySelector('.card');
    if (!card) return 0;
    const gap = parseFloat(getComputedStyle(grid).columnGap) || 0;
    return card.getBoundingClientRect().width + gap;
  };

  const updateArrows = () => {
    if (grid.clientWidth === 0) return;

    const scrollLeft = Math.round(grid.scrollLeft);
    const maxScroll = Math.round(grid.scrollWidth - grid.clientWidth);

    const atStart = scrollLeft <= 10;
    const atEnd = scrollLeft >= maxScroll - 10;

    arrowLeft.classList.toggle('menu-arrow_hidden', atStart);
    arrowRight.classList.toggle('menu-arrow_hidden', atEnd);
  };

  arrowRight.addEventListener('click', () => {
    grid.scrollBy({ left: getStep(), behavior: 'smooth' });
  });

  arrowLeft.addEventListener('click', () => {
    grid.scrollBy({ left: -getStep(), behavior: 'smooth' });
  });

  grid.addEventListener('scroll', updateArrows);
  window.addEventListener('resize', updateArrows);

  grid.dataset.sliderReady = 'true';
  grid._updateArrows = updateArrows;

  updateArrows();

  return { grid, arrowLeft, arrowRight, updateArrows };
}

document.addEventListener('DOMContentLoaded', () => {
  const tabsNav = document.querySelector('.tabs__nav');
  const tabsPanel = document.querySelectorAll('.tabs__panel');
  const tabsBtn = document.querySelectorAll('.tabs__btn');

  if (!tabsNav) return;

  tabsPanel.forEach(panel => initSlider(panel));

  function activateTab(name) {
    tabsBtn.forEach(btn => {
      const isActive = btn.dataset.tab === name;
      btn.classList.toggle('tabs__btn_active', isActive);
      btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
    });

    tabsPanel.forEach(panel => {
      const isActive = panel.dataset.panel === name;
      panel.classList.toggle('tabs__panel_active', isActive);
    });
    requestAnimationFrame(() => {
      const panel = document.querySelector(`.tabs__panel[data-panel="${name}"]`);
      const grid = panel?.querySelector('.menu-grid');
      if (grid && grid._updateArrows) grid._updateArrows();
    });
  }

  tabsBtn.forEach(btn => {
    btn.addEventListener('click', () => {
      const name = btn.dataset.tab;
      activateTab(name);
      history.replaceState(null, '', '#' + name);
      // tabsNav.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  function handleHash() {
    const hash = window.location.hash.replace('#', '');
    const validTabs = ['popular', 'breakfast', 'lunch', 'dinner', 'dessert', 'bakery', 'favorites'];
    if (validTabs.includes(hash)) {
      activateTab(hash);
      // tabsNav.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
  handleHash();

  window.addEventListener('hashchange', handleHash);
});


document.addEventListener('DOMContentLoaded', () => {
const recipesData = {
    popular: [
      {
        key: 'tomyam',
        title: 'Суп том ям',
        img: 'img/tomyam.jpg',
        alt: 'Суп том ям',
        likes: 9,
        desc: 'Ингредиенты: Креветки, кокосовое молоко, грибы, лемонграсс, галангал, листья лайма, чили, рыбный соус, сок лайма'
      }
    ],
    breakfast: [
      {
        key: 'syrniki',
        title: 'Сырники',
        img: 'img/syrniki.jpg',
        alt: 'Сырники',
        likes: 12,
        desc: 'Ингредиенты: Творог, яйцо, мука, сахар, соль, ванилин, растительное масло'
      },
      {
        key: 'ovsyanaya',
        title: 'Овсяная каша с ягодами',
        img: 'img/oatmeal.jpg',
        alt: 'Овсяная каша с ягодами',
        likes: 8,
        desc: 'Ингредиенты: Овсяные хлопья, молоко, сахар, соль, ягоды, мёд'
      }
    ],
    lunch: [
      {
        key: 'tomyam',
        title: 'Суп том ям',
        img: 'img/tomyam.jpg',
        alt: 'Суп том ям',
        likes: 9,
        desc: 'Ингредиенты: Креветки, кокосовое молоко, грибы, лемонграсс, галангал, листья лайма, чили, рыбный соус, сок лайма'
      },
      {
        key: 'chicken-soup',
        title: 'Куриный суп с лапшой',
        img: 'img/chicken-soup.jpg',
        alt: 'Куриный суп с лапшой',
        likes: 12,
        desc: 'Ингредиенты: Курица, лапша, морковь, лук, сельдерей, чеснок, лавровый лист, соль, перец, зелень'
      },
      {
        key: 'bolonyeze',
        title: 'Паста болоньезе',
        img: 'img/bolonyeze.jpg',
        alt: 'Паста болоньезе',
        likes: 11,
        desc: 'Ингредиенты: Мясной фарш, лук, морковь, сельдерей, чеснок, томаты, оливковое масло, соль, перец, базилик, орегано, лавровый лист, паста, пармезан'
      },
      {
        key: 'pesto',
        title: 'Паста с соусом песто',
        img: 'img/pasta_s_pesto.png',
        alt: 'Паста с соусом песто',
        likes: 11,
        desc: 'Ингредиенты: Паста, базилик, кедровые орехи, чеснок, пармезан, оливковое масло, соль, перец'
      },
      {
        key: 'greek-salad',
        title: 'Греческий салат',
        img: 'img/greek-salad.jpg',
        alt: 'Греческий салат',
        likes: 10,
        desc: 'Ингредиенты: Огурцы, помидоры, болгарский перец, красный лук, фета, оливки, оливковое масло, орегано'
      }
    ],
    dinner: [
      {
        key: 'bolonyeze',
        title: 'Паста болоньезе',
        img: 'img/bolonyeze.jpg',
        alt: 'Паста болоньезе',
        likes: 11,
        desc: 'Ингредиенты: Мясной фарш, лук, морковь, сельдерей, чеснок, томаты, оливковое масло, соль, перец, базилик, орегано, лавровый лист, паста, пармезан'
      },
       {
        key: 'chicken-soup',
        title: 'Куриный суп с лапшой',
        img: 'img/chicken-soup.jpg',
        alt: 'Куриный суп с лапшой',
        likes: 12,
        desc: 'Ингредиенты: Курица, лапша, морковь, лук, сельдерей, чеснок, лавровый лист, соль, перец, зелень'
      },
      {
        key: 'greek-salad',
        title: 'Греческий салат',
        img: 'img/greek-salad.jpg',
        alt: 'Греческий салат',
        likes: 10,
        desc: 'Ингредиенты: Огурцы, помидоры, болгарский перец, красный лук, фета, оливки, оливковое масло, орегано'
      },
     {
        key: 'pesto',
        title: 'Паста с соусом песто',
        img: 'img/pasta_s_pesto.png',
        alt: 'Паста с соусом песто',
        likes: 11,
        desc: 'Ингредиенты: Паста, базилик, кедровые орехи, чеснок, пармезан, оливковое масло, соль, перец'
      }
    ],
    dessert: [
      {
        key: 'tiramisu',
        title: 'Тирамису',
        img: 'img/tiramisu.jpg',
        alt: 'Тирамису',
        likes: 18,
        desc: 'Ингредиенты: Савоярди, маскарпоне, яйца, сахар, кофе, какао, коньяк'
      },
      {
        key: 'cheesecake',
        title: 'Чизкейк',
        img: 'img/cheesecake.jpg',
        alt: 'Чизкейк',
        likes: 20,
        desc: 'Ингредиенты: Печенье, сливочное масло, сливочный сыр, сахар, яйца, сливки, ванилин'
      }
    ],
    bakery: [
      {
        key: 'croissant',
        title: 'Круассаны',
        img: 'img/croissant.jpg',
        alt: 'Круассаны',
        likes: 20,
        desc: 'Ингредиенты: Мука, дрожжи, молоко, сахар, соль, сливочное масло'
      },
      {
        key: 'sinnabon',
        title: 'Синнабон',
        img: 'img/sinnabon.jpg',
        alt: 'Синнабон',
        likes: 13,
        desc: 'Ингредиенты: Мука, дрожжи, сахар, сливочное масло, яйцо, соль, ванилин, корица, сахар, сливочное масло, сливочный сыр, сахарная пудра, сливочное масло, ванилин, молоко'
      }
    ]
  };
window.RECIPES_DESC = {};
Object.entries(window.RECIPES || {}).forEach(([id, r]) => {
  window.RECIPES_DESC[id] = r.desc || '';
});
  
  function createCard(recipe) {
    const article = document.createElement('article');
    article.className = 'card';

    const link = document.createElement('a');
    link.href = `receipe.html?id=${recipe.key}`;
    link.className = 'card-link';

    const imageWrap = document.createElement('div');
    imageWrap.className = 'card-image';
    const img = document.createElement('img');
    img.src = recipe.img;
    img.alt = recipe.alt || recipe.title;
    imageWrap.appendChild(img);
    link.appendChild(imageWrap);

    const titleWrap = document.createElement('div');
    titleWrap.className = 'card-title';

    const titleLink = document.createElement('a');
    titleLink.href = `receipe.html?id=${recipe.key}`;
    titleLink.className = 'card-link';
    const h3 = document.createElement('h3');
    h3.textContent = recipe.title;
    titleLink.appendChild(h3);

    const likes = document.createElement('span');
    likes.className = 'likes';
    const heart = document.createElement('img');
    heart.src = 'img/heart.png';
    heart.alt = 'лайк';
    likes.appendChild(heart);
    likes.appendChild(document.createTextNode(' ' + (recipe.likes ?? 0)));

    titleWrap.appendChild(titleLink);
    titleWrap.appendChild(likes);

    const desc = document.createElement('p');
    desc.className = 'card-desc';
    desc.textContent = recipe.desc || (window.RECIPES_DESC && window.RECIPES_DESC[recipe.key]) || '';

    article.appendChild(link);
    article.appendChild(titleWrap);
    article.appendChild(desc);

    return article;
  }

  // Добавляем карточки в панель (в конец .menu-grid)
  function renderCards(panelName, recipes) {
    const panel = document.querySelector(`.tabs__panel[data-panel="${panelName}"]`);
    if (!panel) return;

    const grid = panel.querySelector('.menu-grid');
    if (!grid) return;

    recipes.forEach(recipe => {
      grid.appendChild(createCard(recipe));
    });

    // Обновляем стрелки слайдера, если он уже инициализирован
    if (typeof grid._updateArrows === 'function') {
      grid._updateArrows();
    } else if (typeof initSlider === 'function') {
      initSlider(panel);
    }
  }

  // Проходим по всем панелям из данных
  Object.entries(recipesData).forEach(([panelName, recipes]) => {
    renderCards(panelName, recipes);
  });
});

function initTimer(container) {
  const playBtn = container.querySelector('.play-btn');
  const playIcon = container.querySelector('.play-icon');
  const pauseIcon = container.querySelector('.pause-icon');
  const timeInput = container.querySelector('.time-input');
  const currentTimeDisplay = container.querySelector('.current-time');
  const progressBar = container.querySelector('.progress-bar');

  if (!playBtn || !playIcon || !pauseIcon || !timeInput || !currentTimeDisplay || !progressBar) return;

  if (container.dataset.timerReady === 'true') return;
  container.dataset.timerReady = 'true';

  let totalTime = parseTimeString(timeInput.value) || 10 * 60;
  let timeLeft = totalTime;
  let timerInterval = null;
  let isRunning = false;

  function formatTime(seconds) {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function parseTimeString(str) {
    if (!str) return 0;
    const parts = str.split(':').map(Number);
    if (parts.some(isNaN)) return 0;
    if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];
    if (parts.length === 2) return parts[0] * 60 + parts[1];
    if (parts.length === 1) return parts[0];
    return 0;
  }

  function updateDisplay() {
    currentTimeDisplay.textContent = formatTime(timeLeft);
  }

  function updateProgressBar() {
    const percent = totalTime > 0
      ? ((totalTime - timeLeft) / totalTime) * 100
      : 0;
    progressBar.style.width = `${percent}%`;
  }

  function toggleIcons(playing) {
    if (playing) {
      playIcon.classList.add('hidden');
      pauseIcon.classList.remove('hidden');
    } else {
      playIcon.classList.remove('hidden');
      pauseIcon.classList.add('hidden');
    }
  }

  function startTimer() {
    if (isRunning) return;

    if (timeLeft <= 0) {
      totalTime = parseTimeString(timeInput.value);
      if (totalTime <= 0) {
        alert("Введите корректное время (например, 00:10:00)");
        return;
      }
      timeLeft = totalTime;
      updateDisplay();
      updateProgressBar();
    }

    isRunning = true;
    toggleIcons(true);
    timeInput.disabled = true;

    timerInterval = setInterval(() => {
      timeLeft--;
      updateDisplay();
      updateProgressBar();
      if (timeLeft <= 0) {
        stopTimer();
        timerFinished();
      }
    }, 1000);
  }

  function pauseTimer() {
    isRunning = false;
    clearInterval(timerInterval);
    toggleIcons(false);
    timeInput.disabled = false;
  }

  function stopTimer() {
    isRunning = false;
    clearInterval(timerInterval);
    timeInput.disabled = false;
  }

  function timerFinished() {
    toggleIcons(false);
    showNotification("Время вышло!");
  }

  function showNotification(message) {
  if (!areNotificationsEnabled()) return;

  const notif = document.createElement('div');
  notif.className = 'notification';
  notif.textContent = message;
  document.body.appendChild(notif);
  setTimeout(() => {
    notif.style.opacity = '0';
    notif.style.transition = 'opacity 0.5s';
    setTimeout(() => notif.remove(), 500);
  }, 3000);
}

  playBtn.addEventListener('click', () => {
    isRunning ? pauseTimer() : startTimer();
  });

  timeInput.addEventListener('change', (e) => {
    if (isRunning) return;
    let val = e.target.value.trim();
    if (!val.includes(':')) {
      const mins = parseInt(val, 10);
      if (!isNaN(mins) && mins > 0) {
        val = `00:${String(mins).padStart(2, '0')}:00`;
        e.target.value = val;
      } else {
        alert("Введите корректное время");
        e.target.value = formatTime(totalTime);
        return;
      }
    }
    const seconds = parseTimeString(val);
    if (seconds > 0) {
      totalTime = seconds;
      timeLeft = seconds;
      updateDisplay();
      updateProgressBar();
    } else {
      alert("Введите корректное время");
      e.target.value = formatTime(totalTime);
    }
  });

  timeInput.addEventListener('focus', (e) => e.target.select());
  updateDisplay();
  updateProgressBar();
}

function initAllTimers() {
  document.querySelectorAll('.timer-container').forEach(initTimer);
}

window.initTimers = initAllTimers;
document.addEventListener('DOMContentLoaded', initAllTimers);



document.addEventListener('DOMContentLoaded', () => {
  if (!window.LikesStore) return;

  // --- Лайки на карточках ---
  function bindCardLike(likeEl, recipeId, baseCount) {
    if (!likeEl || !recipeId) return;

    const render = () => {
      const count = LikesStore.getDisplayCount(recipeId, baseCount);
      const liked = LikesStore.isLiked(recipeId);
      likeEl.innerHTML = '';

      const heart = document.createElement('img');
      heart.src = liked ? 'img/like.png' : 'img/heart.png';
      heart.alt = 'лайк';
      likeEl.appendChild(heart);
      likeEl.appendChild(document.createTextNode(' ' + count));

      likeEl.classList.toggle('likes--active', liked);
    };

    likeEl.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();

      if (!LikesStore.isAuthorized()) {
        window.location.href = '/login.html';
        return;
      }

      const result = LikesStore.toggleLike(recipeId, baseCount);
      if (result) render();
    });

    render();
  }
  document.querySelectorAll('.card').forEach(card => {
    const link = card.querySelector('.card-link[href*="receipe.html?id="]');
    if (!link) return;

    const match = link.getAttribute('href').match(/id=([^&]+)/);
    if (!match) return;
    const recipeId = decodeURIComponent(match[1]);

    const likeEl = card.querySelector('.likes');
    if (!likeEl) return;

    const baseCount = parseInt(likeEl.textContent.replace(/\D/g, ''), 10) || 0;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'likes';
    btn.setAttribute('aria-label', 'Поставить лайк');
    likeEl.replaceWith(btn);

    bindCardLike(btn, recipeId, baseCount);
  });

  // --- Страница "Избранные рецепты" ---
  const favoritesPanel = document.querySelector('[data-panel="favorites"]');
  if (favoritesPanel) renderFavorites(favoritesPanel);
});

function renderFavorites(panel) {
  const grid = panel.querySelector('.menu-grid');
  if (!grid) return;

  const ids = window.LikesStore.getFavoriteIds();
  const all = window.LikesStore.getAll();
  

  grid.innerHTML = '';

  if (ids.length === 0) {
    grid.innerHTML = '<p class="favorites-empty">Вы ещё не добавили ни одного рецепта в избранное.</p>';
    return;
  }

 const data = window.RECIPES || {};
  const descMap = window.RECIPES_DESC || {};

  ids.forEach(id => {
    const recipe = data[id];
    if (!recipe) return;

    const article = document.createElement('article');
    article.className = 'card';

    const link = document.createElement('a');
    link.href = `receipe.html?id=${id}`;
    link.className = 'card-link';
    const imageWrap = document.createElement('div');
    imageWrap.className = 'card-image';
    const img = document.createElement('img');
    img.src = recipe.img;
    img.alt = recipe.alt || recipe.title;
    imageWrap.appendChild(img);
    link.appendChild(imageWrap);

    const titleWrap = document.createElement('div');
    titleWrap.className = 'card-title';
    const titleLink = document.createElement('a');
    titleLink.href = `receipe.html?id=${id}`;
    titleLink.className = 'card-link';
    const h3 = document.createElement('h3');
    h3.textContent = recipe.title;
    titleLink.appendChild(h3);

    const likeBtn = document.createElement('button');
    likeBtn.type = 'button';
    likeBtn.className = 'likes likes--active';
    likeBtn.setAttribute('aria-label', 'Убрать из избранного');

    titleWrap.appendChild(titleLink);
    titleWrap.appendChild(likeBtn);

    const desc = document.createElement('p');
    desc.className = 'card-desc';
    desc.textContent = recipe.desc || descMap[id] || '';

    article.appendChild(link);
    article.appendChild(titleWrap);
    article.appendChild(desc);
    grid.appendChild(article);

    
    likeBtn.addEventListener('click', (e) => {
  e.preventDefault();
  e.stopPropagation();
  if (!window.LikesStore.isAuthorized()) {
    window.location.href = '/login.html';
    return;
  }
  window.LikesStore.toggleLike(id, recipe.likes || 0);
  renderFavorites(panel);
});
    
    const count = window.LikesStore.getDisplayCount(id, recipe.likes || 0);
    likeBtn.innerHTML = '';
    const heart = document.createElement('img');
    heart.src = 'img/like.png';
    heart.alt = 'лайк';
    likeBtn.appendChild(heart);
    likeBtn.appendChild(document.createTextNode(' ' + count));
  });

  if (typeof grid._updateArrows === 'function') {
  grid._updateArrows();
}
}

document.addEventListener('DOMContentLoaded', () => {
  const searchInput = document.getElementById('search-input');
  const dropdown = document.getElementById('search-dropdown');
  const resultsList = document.getElementById('search-results');

  if (!searchInput || !dropdown || !resultsList) return;

function escapeHTML(str) {
  return str.replace(/[&<>"']/g, (m) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  })[m]);
}

function highlightMatch(text, query) {
  if (!query) return escapeHTML(text);
 
  const escapedQuery = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const regex = new RegExp(`(${escapedQuery})`, 'gi');
  
  return escapeHTML(text).replace(regex, '<mark>$1</mark>');
}

function renderSearchResults(query) {
  resultsList.innerHTML = '';

  if (!window.RECIPES) return;

  const searchTerm = query.toLowerCase().trim();
  
  if (searchTerm.length === 0) {
    dropdown.classList.remove('active');
    return;
  }

  const matches = Object.entries(window.RECIPES).filter(([id, recipe]) => {
    const title = (recipe.title || '').toLowerCase();
    const desc = (recipe.desc || '').toLowerCase();
    return title.includes(searchTerm) || desc.includes(searchTerm);
  });

  if (matches.length === 0) {
    dropdown.classList.add('active');
    resultsList.innerHTML = '<li class="search-empty">Ничего не найдено</li>';
    return;
  }

  dropdown.classList.add('active');

  matches.slice(0, 5).forEach(([id, recipe]) => {
    const li = document.createElement('li');
    

    const highlightedTitle = highlightMatch(recipe.title, searchTerm);
    const highlightedDesc = highlightMatch(recipe.desc || '', searchTerm);

    li.innerHTML = `
      <a href="receipe.html?id=${id}" class="mini-card">
        <img class="mini-card__img" src="${recipe.img}" alt="${recipe.alt || recipe.title}">
        <div class="mini-card__content">
          <h3 class="mini-card__title">${highlightedTitle}</h3>
          <p class="mini-card__desc">${highlightedDesc}</p>
        </div>
      </a>
    `;
    
    li.querySelector('a').addEventListener('click', () => {
      dropdown.classList.remove('active');
      searchInput.value = '';
    });

    resultsList.appendChild(li);
  });
}

  searchInput.addEventListener('input', (e) => {
    renderSearchResults(e.target.value);
  });

  
  searchInput.addEventListener('focus', (e) => {
    if (e.target.value.trim().length > 0) {
      renderSearchResults(e.target.value);
    }
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.search')) {
      dropdown.classList.remove('active');
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      dropdown.classList.remove('active');
    }
  });
});