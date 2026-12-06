const sections = document.querySelectorAll('.section, #profil');
const navLinks = document.querySelectorAll('.nav a');

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => {
        link.classList.toggle(
          'active',
          link.getAttribute('href') === '#' + entry.target.id
        );
      });
    }
  });
}, { threshold: 0.3 });

sections.forEach(section => observer.observe(section));

// Animasi saat bagian muncul
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach(el => {
  revealObserver.observe(el);
});

// Salin email
function copyEmail() {
  navigator.clipboard.writeText('dewiirr455@gmail.com')
    .then(() => alert('Email berhasil disalin!'))
    .catch(() => alert('Silakan salin email secara manual.'));
}

// Ganti tema
function toggleTheme() {
  const root = document.documentElement;
  const light = root.dataset.theme !== 'light';

  root.dataset.theme = light ? 'light' : 'dark';

  if (light) {
    root.style.setProperty('--bg', '#f0f2f9');
    root.style.setProperty('--panel', '#ffffff');
    root.style.setProperty('--panel2', '#edf0f8');
    root.style.setProperty('--text', '#202536');
    root.style.setProperty('--muted', '#647087');
    root.style.setProperty('--border', 'rgba(20,30,60,.12)');
  } else {
    root.style.setProperty('--bg', '#080b17');
    root.style.setProperty('--panel', '#11172a');
    root.style.setProperty('--panel2', '#171f36');
    root.style.setProperty('--text', '#edf1ff');
    root.style.setProperty('--muted', '#9ba8c5');
    root.style.setProperty('--border', 'rgba(255,255,255,.09)');
  }
}