/* js/translate.js — простой перевод RU <-> EN по тексту */

const LANG_KEY = 'recipes_lang';

const DICT = {
  
  'Recipes.com': 'Recipes.com',
  'Меню': 'Menu',
  'Вход': 'Sign in',
  'Поиск рецептов...': 'Search recipes...',

  
  'Популярные рецепты': 'Popular recipes',
  'Завтрак': 'Breakfast',
  'Обед': 'Lunch',
  'Ужин': 'Dinner',
  'Десерт': 'Dessert',
  'Выпечка': 'Bakery',
  'Каталог рецептов': 'Recipe catalog',

  
  'Личный кабинет': 'My account',
  'Данные об аккаунте': 'Account details',
  'Избранные рецепты': 'Favorite recipes',
  'Уведомления': 'Notifications',
  'Язык': 'Language',
  'Выйти': 'Log out',
  'Вкл.': 'On',
  'Выкл.': 'Off',
  'Русский': 'Russian',
  'English': 'English',
  'Аватарка пользователя': 'User avatar',
  'Редактирование профиля': 'Edit profile',

  'Избранное': 'Favorites',

  'Перейти к рецептам': 'Browse recipes',

  'О проекте': 'About the project',
  'Наши контакты': 'Contact us',
  'Конфиденциальность': 'Privacy',
  'Реклама': 'Advertising',
  'Рецепты': 'Recipes',
  'Подписывайтесь:': 'Follow us:',
  '© Все права защищены': '© All rights reserved',

  'лайк': 'likes',
  'Ничего не найдено': 'Nothing found',
  'Вы ещё не добавили ни одного рецепта в избранное.':
    "You haven't added any recipes to favorites yet.",

  'Время вышло!': "Time's up!",
  'Введите корректное время (например, 00:10:00)': 'Enter a valid time (e.g., 00:10:00)',
  'Введите корректное время': 'Enter a valid time',

  'Синнабон': 'Cinnamon roll',
  'Японский омлет': 'Japanese omelette',
  'Паста болоньезе': 'Pasta bolognese',
  'Паста с соусом песто': 'Pasta with pesto',
  'Банановые панкейки': 'Banana pancakes',
  'Суп том ям': 'Tom yum soup',
  'Сырники': 'Syrniki (cottage cheese pancakes)',
  'Овсяная каша с ягодами': 'Oatmeal with berries',
  'Куриный суп с лапшой': 'Chicken noodle soup',
  'Греческий салат': 'Greek salad',
  'Тирамису': 'Tiramisu',
  'Чизкейк': 'Cheesecake',
  'Круассаны': 'Croissants',

  'Ингредиенты: Мука, дрожжи, сахар, сливочное масло, яйцо, соль, ванилин, корица, сахар, сливочное масло, сливочный сыр, сахарная пудра, сливочное масло, ванилин, молоко':
    'Ingredients: Flour, yeast, sugar, butter, egg, salt, vanilla, cinnamon, sugar, butter, cream cheese, powdered sugar, butter, vanilla, milk',
  'Ингредиенты: Яйца, даси, соевый соус, мирин, сахар, соль, растительное масло':
    'Ingredients: Eggs, dashi, soy sauce, mirin, sugar, salt, vegetable oil',
  'Ингредиенты: Мясной фарш, лук, морковь, сельдерей, чеснок, томаты, оливковое масло, соль, перец, базилик, орегано, лавровый лист, паста, пармезан':
    'Ingredients: Ground meat, onion, carrot, celery, garlic, tomatoes, olive oil, salt, pepper, basil, oregano, bay leaf, pasta, parmesan',
  'Ингредиенты: Паста, базилик, кедровые орехи, чеснок, пармезан, оливковое масло, соль, перец':
    'Ingredients: Pasta, basil, pine nuts, garlic, parmesan, olive oil, salt, pepper',
  'Ингредиенты: Банан, яйцо, мука, молоко, сахар, разрыхлитель, соль, сливочное масло, ванилин':
    'Ingredients: Banana, egg, flour, milk, sugar, baking powder, salt, butter, vanilla',
  'Ингредиенты: Креветки, кокосовое молоко, грибы, лемонграсс, галангал, листья лайма, чили, рыбный соус, сок лайма':
    'Ingredients: Shrimp, coconut milk, mushrooms, lemongrass, galangal, lime leaves, chili, fish sauce, lime juice',
  'Ингредиенты: Творог, яйцо, мука, сахар, соль, ванилин, растительное масло':
    'Ingredients: Cottage cheese, egg, flour, sugar, salt, vanilla, vegetable oil',
  'Ингредиенты: Овсяные хлопья, молоко, сахар, соль, ягоды, мёд':
    'Ingredients: Oats, milk, sugar, salt, berries, honey',
  'Ингредиенты: Курица, лапша, морковь, лук, сельдерей, чеснок, лавровый лист, соль, перец, зелень':
    'Ingredients: Chicken, noodles, carrot, onion, celery, garlic, bay leaf, salt, pepper, herbs',
  'Ингредиенты: Огурцы, помидоры, болгарский перец, красный лук, фета, оливки, оливковое масло, орегано':
    'Ingredients: Cucumbers, tomatoes, bell pepper, red onion, feta, olives, olive oil, oregano',
  'Ингредиенты: Савоярди, маскарпоне, яйца, сахар, кофе, какао, коньяк':
    'Ingredients: Ladyfingers, mascarpone, eggs, sugar, coffee, cocoa, cognac',
  'Ингредиенты: Печенье, сливочное масло, сливочный сыр, сахар, яйца, сливки, ванилин':
    'Ingredients: Cookies, butter, cream cheese, sugar, eggs, cream, vanilla',
  'Ингредиенты: Мука, дрожжи, молоко, сахар, соль, сливочное масло':
    'Ingredients: Flour, yeast, milk, sugar, salt, butter'
};

const REVERSE = {};
Object.entries(DICT).forEach(([ru, en]) => { REVERSE[en] = ru; });

function getLang() {
  return localStorage.getItem(LANG_KEY) === 'en' ? 'en' : 'ru';
}

function setLang(lang) {
  localStorage.setItem(LANG_KEY, lang === 'en' ? 'en' : 'ru');
  translatePage();
  document.querySelectorAll('select[data-role="lang"]').forEach(s => {
    s.value = getLang() === 'en' ? 'eng' : 'russ';
  });
}

function translatePage() {
  const lang = getLang();
  const map = lang === 'en' ? DICT : REVERSE;

  const walker = document.createTreeWalker(
    document.body,
    NodeFilter.SHOW_TEXT,
    {
      acceptNode(node) {
        if (!node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        if (node.parentElement.closest('script, style')) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    }
  );

  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);

  nodes.forEach(node => {
    const text = node.nodeValue.trim();
    if (map[text]) {
      // сохраняем пробелы по краям
      const leading = node.nodeValue.match(/^\s*/)[0];
      const trailing = node.nodeValue.match(/\s*$/)[0];
      node.nodeValue = leading + map[text] + trailing;
    }
  });

  document.querySelectorAll('[placeholder]').forEach(el => {
    const v = el.getAttribute('placeholder');
    if (map[v]) el.setAttribute('placeholder', map[v]);
  });
  document.querySelectorAll('img[alt]').forEach(el => {
    const v = el.getAttribute('alt');
    if (map[v]) el.setAttribute('alt', map[v]);
  });

  document.documentElement.lang = lang;
}

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.user-menu select').forEach(sel => {
    if (sel.querySelector('option[value="russ"]')) {
      sel.setAttribute('data-role', 'lang');
      sel.value = getLang() === 'en' ? 'eng' : 'russ';
      sel.addEventListener('change', () => {
        setLang(sel.value === 'eng' ? 'en' : 'ru');
      });
    }
  });

  translatePage();
  setTimeout(translatePage, 300);
  document.addEventListener('langchange', translatePage);
});

window.translatePage = translatePage;
window.getLang = getLang;