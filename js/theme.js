document.addEventListener('DOMContentLoaded', () => {
  const themeToggle = document.getElementById('themeToggle');
  const body = document.documentElement; // Usamos documentElement o body
  
  // Revisar si el usuario tiene preferencia previa
  const currentTheme = localStorage.getItem('theme');
  if (currentTheme) {
    body.setAttribute('data-theme', currentTheme);
    updateIcon(currentTheme);
  } else {
    // Si no hay preferencia, verificar preferencia del sistema (opcional)
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (prefersDark) {
      body.setAttribute('data-theme', 'dark');
      updateIcon('dark');
    }
  }

  themeToggle.addEventListener('click', () => {
    const isDark = body.getAttribute('data-theme') === 'dark';
    const newTheme = isDark ? 'light' : 'dark';
    
    body.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateIcon(newTheme);
  });

  function updateIcon(theme) {
    if (theme === 'dark') {
      themeToggle.innerHTML = '☀️'; // Sol para cambiar a claro
      themeToggle.setAttribute('aria-label', 'Cambiar a Modo Claro');
    } else {
      themeToggle.innerHTML = '🌙'; // Luna para cambiar a oscuro
      themeToggle.setAttribute('aria-label', 'Cambiar a Modo Oscuro');
    }
  }
});
