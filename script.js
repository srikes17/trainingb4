const form = document.getElementById('loginForm');
const email = document.getElementById('email');
const pw = document.getElementById('password');
const toggle = document.getElementById('togglePw');
const error = document.getElementById('error');

if (toggle) {
  toggle.addEventListener('click', () => {
    const isHidden = pw.type === 'password';
    pw.type = isHidden ? 'text' : 'password';
    toggle.textContent = isHidden ? 'Hide' : 'Show';
    toggle.setAttribute('aria-pressed', String(isHidden));
  });
}

if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    error.textContent = '';

    if (!email.checkValidity()) {
      error.style.color = '#b91c1c';
      error.textContent = 'Please enter a valid email address.';
      email.focus();
      return;
    }
    if (!pw.checkValidity()) {
      error.style.color = '#b91c1c';
      error.textContent = 'Password must be at least 6 characters.';
      pw.focus();
      return;
    }

    // Simulate a successful submit for demo purposes
    error.style.color = 'green';
    error.textContent = 'Signing in...';
    // In a real app, submit via fetch() or normal form POST here.
    setTimeout(() => {
      error.textContent = '';
      alert('Signed in (demo) — replace with real submit logic.');
      form.reset();
    }, 800);
  });
}
