const validUsername = 'admin';
const validPassword = '1234';
const loaderSteps = [
  'Preparing your workspace...',
  'Authenticating...',
  'Loading dashboard...',
  'Almost Ready...'
];

let errorTimer = null;
let loaderInterval = null;

const loginForm = document.getElementById('loginForm');
const loginCard = document.getElementById('loginCard');
const loginError = document.getElementById('loginError');
const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');
const togglePassword = document.getElementById('togglePassword');
const loaderOverlay = document.getElementById('loaderOverlay');
const loaderText = document.getElementById('loaderText');
const progressFill = document.getElementById('progressFill');

function showError(message) {
  loginError.textContent = message;
  loginError.classList.add('visible');
  passwordInput.classList.add('input-error');

  if (errorTimer) {
    clearTimeout(errorTimer);
  }

  errorTimer = window.setTimeout(() => {
    hideError();
  }, 3000);
}

function hideError() {
  loginError.classList.remove('visible');
  loginError.textContent = '';
  passwordInput.classList.remove('input-error');
}

function startLoader() {
  let currentStep = 0;
  loaderText.textContent = loaderSteps[currentStep];
  progressFill.style.width = '0%';

  const stepDuration = 750;
  const totalDuration = 3000;
  const startTime = performance.now();

  loaderInterval = window.setInterval(() => {
    currentStep += 1;
    if (currentStep < loaderSteps.length) {
      loaderText.textContent = loaderSteps[currentStep];
    }
  }, stepDuration);

  function updateProgress(now) {
    const elapsed = now - startTime;
    const progress = Math.min(100, (elapsed / totalDuration) * 100);
    progressFill.style.width = `${progress}%`;

    if (elapsed < totalDuration) {
      requestAnimationFrame(updateProgress);
    }
  }

  requestAnimationFrame(updateProgress);

  window.setTimeout(() => {
    clearInterval(loaderInterval);
    window.location.href = 'dashboard.html';
  }, totalDuration);
}

function resetInputStates() {
  loginCard.classList.remove('shake');
  passwordInput.classList.remove('input-error');
}

function login(event) {
  event.preventDefault();
  resetInputStates();
  hideError();

  const username = usernameInput.value.trim();
  const password = passwordInput.value;

  if (!username || !password) {
    showError('Please enter username and password.');
    return;
  }

  if (username !== validUsername || password !== validPassword) {
    showError('Invalid username or password.');
    loginCard.classList.add('shake');
    passwordInput.value = '';
    passwordInput.focus();
    return;
  }

  loginCard.classList.add('fade-out');
  window.setTimeout(() => {
    loginCard.classList.add('hidden');
    loaderOverlay.classList.remove('hidden');
    loaderOverlay.classList.add('active');
    startLoader();
  }, 350);
}

function togglePasswordVisibility() {
  const isPassword = passwordInput.type === 'password';
  passwordInput.type = isPassword ? 'text' : 'password';
  togglePassword.textContent = isPassword ? 'Hide' : 'Show';
  togglePassword.setAttribute('aria-label', isPassword ? 'Hide password' : 'Show password');
}

loginForm.addEventListener('submit', login);
togglePassword.addEventListener('click', togglePasswordVisibility);
usernameInput.addEventListener('input', hideError);
passwordInput.addEventListener('input', hideError);
