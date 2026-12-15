const LikesStore = (() => {
  const STORAGE_KEY = 'recipes_likes';
  const AUTH_KEY = 'recipes_auth';

  function isAuthorized() {
    return localStorage.getItem(AUTH_KEY) === 'true';
  }

  
  function getAll() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
    } catch {
      return {};
    }
  }

  function saveAll(data) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }

  function getRecipeLike(recipeId) {
    const all = getAll();
    return all[recipeId] || { liked: false, count: 0 };
  }

  function toggleLike(recipeId, baseCount = 0) {
    if (!isAuthorized()) return null;

    const all = getAll();
    const entry = all[recipeId] || { liked: false, count: baseCount };

    if (entry.baseCount === undefined) {
      entry.baseCount = baseCount;
    }

    if (entry.liked) {
      entry.liked = false;
      entry.count = Math.max(0, entry.count - 1);
    } else {
      entry.liked = true;
      entry.count = (entry.count || entry.baseCount) + 1;
    }

    all[recipeId] = entry;
    saveAll(all);
    return { liked: entry.liked, count: entry.count };
  }

  function getDisplayCount(recipeId, baseCount) {
    const entry = getRecipeLike(recipeId);
    if (!entry.liked) return baseCount;
    return baseCount + 1;
  }

  function isLiked(recipeId) {
    return getRecipeLike(recipeId).liked === true;
  }

  function getFavoriteIds() {
    const all = getAll();
    return Object.keys(all).filter(id => all[id].liked);
  }

  return {
    isAuthorized,
    getRecipeLike,
    toggleLike,
    getDisplayCount,
    isLiked,
    getFavoriteIds,
    getAll,
  };
})();

window.LikesStore = LikesStore;