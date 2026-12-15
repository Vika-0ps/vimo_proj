document.addEventListener('DOMContentLoaded', () => {
   
    const login = localStorage.getItem('login') || 'Не указан';
    const email = localStorage.getItem('email') || 'Не указана';
    const password = localStorage.getItem('password') || '';
    const avatar = localStorage.getItem('user_avatar');

   
    document.getElementById('info-login').textContent = login;
    document.getElementById('info-email').textContent = email;

   
    if (password) {
        document.getElementById('info-password').textContent = '*'.repeat(password.length);
    } else {
        document.getElementById('info-password').textContent = '********';
    }

    if (avatar) {
        document.getElementById('info-avatar').src = avatar;
    }
});