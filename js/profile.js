document.addEventListener('DOMContentLoaded', () => {
  const form = document.querySelector('.edit_form');
  if (!form) return;

  const loginInput = form.querySelector('[name="login"]');
  const emailInput = form.querySelector('[name="email"]');
  const fileInput = document.getElementById('file-upload');
  const avatarImg = document.querySelector('.edit_avatar');

  if (loginInput) loginInput.value = localStorage.getItem('login') || '';
  if (emailInput) emailInput.value = localStorage.getItem('email') || '';

  const savedAvatar = localStorage.getItem('user_avatar');
  if (savedAvatar && avatarImg) avatarImg.src = savedAvatar;

  if (fileInput && avatarImg) {
    fileInput.addEventListener('change', () => {
      const file = fileInput.files[0];
      if (!file) return;

      if (!file.type.startsWith('image/')) {
        alert('Выберите изображение');
        return;
      }
      if (file.size > 2 * 1024 * 1024) {
        alert('Файл больше 2 МБ');
        return;
      }

      const reader = new FileReader();
      reader.onload = (e) => {
        avatarImg.src = e.target.result;
        localStorage.setItem('user_avatar', e.target.result);
      };
      reader.readAsDataURL(file);
    });
  }
});