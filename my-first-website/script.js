// ELEMENTS
const img = document.querySelector('.profile-img');
const form = document.querySelector('.contact-form');
const toggleBtn = document.getElementById('theme-toggle');
const body = document.body;

// SPIN PHOTO
img.addEventListener('click', () => {
  img.style.transition = 'transform 0.8s ease';
  img.style.transform = 'rotate(360deg)';
  setTimeout(() => {
    img.style.transform = 'rotate(0deg)';
  }, 800);
});

// FORM SUBMIT
form.addEventListener('submit', (e) => {
  e.preventDefault();
  alert('Message sent! (Demo mode)');
  form.reset();
});

// DARK MODE TOGGLE
toggleBtn.addEventListener('click', () => {
  body.classList.toggle('dark-mode');
  const isDark = body.classList.contains('dark-mode');
  toggleBtn.textContent = isDark ? '☀' : '🌙';
  
  // SAVE PREFERENCE
  localStorage.setItem('darkMode', isDark ? 'enabled' : 'disabled');
});

// LOAD SAVED THEME ON START
if (localStorage.getItem('darkMode') === 'enabled') {
  body.classList.add('dark-mode');
  toggleBtn.textContent = '☀';
}