// Theme toggle functionality
export function initTheme() {
  const themeToggle = document.getElementById('theme-toggle');

  // Check if user has a saved theme preference
  const currentTheme = localStorage.getItem('theme');
  if (currentTheme === 'light') {
    document.body.classList.add('light-theme');
    themeToggle.textContent = '☀️ Light Mode';
  }

  // Toggle theme when button is clicked
  themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('light-theme');
    
    // Update button text
    if (document.body.classList.contains('light-theme')) {
      themeToggle.textContent = '☀️ Light Mode';
      localStorage.setItem('theme', 'light');
    } else {
      themeToggle.textContent = '🌙 Dark Mode';
      localStorage.setItem('theme', 'dark');
    }
  });
}