var lamp = document.getElementById('lamp');
var pullCord = document.getElementById('pullCord');
var formSide = document.getElementById('formSide');
var hint = document.getElementById('hint');
var isOn = false;

function toggleLuz() {
  isOn = !isOn;

  if (isOn) {
    // ENCENDER
    lamp.classList.add('on');
    if (hint) hint.classList.add('hide');
    formSide.classList.add('visible');
  } else {
    // APAGAR
    lamp.classList.remove('on');
    formSide.classList.remove('visible');
    if (hint) hint.classList.remove('hide');
  }
}

// Clic en el cordón
pullCord.addEventListener('click', function (e) {
  e.stopPropagation();
  toggleLuz();
});

// Clic en cualquier parte de la lámpara
lamp.addEventListener('click', function () {
  toggleLuz();
});

// Toggle password
var togglePassword = document.getElementById('togglePassword');
var passwordInput = document.getElementById('password');

togglePassword.addEventListener('click', function () {
  var isPassword = passwordInput.type === 'password';
  passwordInput.type = isPassword ? 'text' : 'password';
  var icon = togglePassword.querySelector('i');
  icon.classList.toggle('fa-eye', !isPassword);
  icon.classList.toggle('fa-eye-slash', isPassword);
});

// Formulario
document.getElementById('loginForm').addEventListener('submit', function (e) {
  e.preventDefault();
  var user = document.getElementById('username').value.trim();
  if (!user) {
    alert('Completa el usuario');
    return;
  }
  alert('¡Bienvenido, ' + user + '!');
});

document.getElementById('googleBtn').addEventListener('click', function () {
  alert('Google (demo)');
});

document.getElementById('githubBtn').addEventListener('click', function () {
  alert('GitHub (demo)');
});