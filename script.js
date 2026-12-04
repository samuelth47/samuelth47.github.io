const themeToggle = document.querySelector('.theme-toggle');
const year = document.querySelector('#year');

year.textContent = new Date().getFullYear();

themeToggle.addEventListener('click', () => {
  const light = document.body.dataset.theme !== 'light';
  document.body.dataset.theme = light ? 'light' : 'dark';
  document.documentElement.style.setProperty('--bg', light ? '#14211f' : '#f5f3ee');
  document.documentElement.style.setProperty('--surface', light ? '#1d2e2a' : '#fffdf8');
  document.documentElement.style.setProperty('--ink', light ? '#f5f3ee' : '#14211f');
  document.documentElement.style.setProperty('--muted', light ? '#b3c0b9' : '#66716e');
  document.documentElement.style.setProperty('--line', light ? '#385049' : '#d8d9d1');
  document.documentElement.style.setProperty('--accent-dark', light ? '#d7f36b' : '#556b16');
  themeToggle.textContent = light ? '☾' : '☼';
});
