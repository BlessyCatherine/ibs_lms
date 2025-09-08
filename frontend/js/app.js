// Common: login state + UI hooks (home page)
function checkLoginState() {
  const isLoggedIn = localStorage.getItem('ibs_logged_in') === 'true';
  const userInfo = JSON.parse(localStorage.getItem('ibs_user_info') || '{}');

  document.body.classList.toggle('user-logged-in', isLoggedIn);

  const userName = document.getElementById('userName');
  const userAvatar = document.getElementById('userAvatar');
   if (!isLoggedIn && logoutBtn) {
    logoutBtn.remove(); // completely remove the button
  }
  if (isLoggedIn && userInfo.name) {
    if (userName) userName.textContent = `Welcome, ${userInfo.name}`;
    if (userAvatar) userAvatar.textContent = userInfo.name.charAt(0).toUpperCase();
  }
}

function logout() {
  localStorage.removeItem('ibs_logged_in');
  localStorage.removeItem('ibs_user_info');
  localStorage.removeItem('moodle_userkey');
  checkLoginState();
  window.location.href = 'index.html';
}

document.addEventListener('DOMContentLoaded', () => {
  checkLoginState();

  const logoutBtn = document.getElementById('logoutBtn');
  if (logoutBtn) logoutBtn.addEventListener('click', logout);

  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  const searchInput = document.getElementById('searchInput');
  if (searchInput) {
    searchInput.addEventListener('keypress', e => {
      if (e.key === 'Enter') {
        const q = searchInput.value.trim();
        if (q) alert(`Searching for: ${q}`);
      }
    });
  }

  document.querySelectorAll('.course-card').forEach(card => {
    card.addEventListener('click', () => {
      const title = card.querySelector('.course-title')?.textContent || 'Course';
      alert(`Opening course: ${title}`);
    });
  });
});
