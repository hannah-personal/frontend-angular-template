(function () {
  try {
    var root = document.documentElement;
    var theme = localStorage.getItem('app.theme');
    var mode = localStorage.getItem('app.mode');
    if (theme) root.setAttribute('data-theme', theme);
    if (mode === 'light' || mode === 'dark') root.setAttribute('data-mode', mode);
  } catch (e) {}
})();
