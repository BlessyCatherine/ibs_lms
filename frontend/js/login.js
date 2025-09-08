// Mock login for local demo. Replace with Moodle Web Service later.
const DEMO = { username: 'demo@ibs.com', password: 'demo123' };

function show(el, text=''){ el.textContent = text; el.style.display = 'block'; }
function hide(el){ el.style.display = 'none'; }

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('loginForm');
  const err = document.getElementById('loginError');
  const ok = document.getElementById('loginSuccess');
  const btn = document.getElementById('signInBtn');
  const spinner = document.getElementById('loadingSpinner');
  const btnText = document.getElementById('buttonText');
  const u = document.getElementById('username');
  const p = document.getElementById('password');
  const demoBtn = document.getElementById('useDemoBtn');
  const forgot = document.getElementById('forgotPassword');

  const setLoading = v => {
    btn.disabled = v;
    spinner.style.display = v ? 'inline-block' : 'none';
    btnText.textContent = v ? 'Signing In...' : 'Sign In';
  };

  form.addEventListener('submit', async e => {
    e.preventDefault();
    hide(err); hide(ok);
    const username = u.value.trim();
    const password = p.value;

    if (!username || !password) return show(err, 'Please enter both username and password.');
    setLoading(true);
    await new Promise(r => setTimeout(r, 800)); // fake latency

    if ((username===DEMO.username && password===DEMO.password) || password.length>3) {
      localStorage.setItem('ibs_logged_in','true');
      localStorage.setItem('ibs_user_info', JSON.stringify({ name: username.split('@')[0]||username, email: username }));
      localStorage.setItem('moodle_userkey', 'mock_'+Date.now());
      show(ok, 'Login successful! Redirecting...');
      setTimeout(()=> location.href='index.html', 900);
    } else {
      show(err, 'Invalid credentials. Please try again.');
    }
    setLoading(false);
  });

  demoBtn?.addEventListener('click', () => {
    u.value = DEMO.username; p.value = DEMO.password; u.focus();
  });

  forgot?.addEventListener('click', e => {
    e.preventDefault(); alert('Password reset will be implemented via Moodle.');
  });
});
