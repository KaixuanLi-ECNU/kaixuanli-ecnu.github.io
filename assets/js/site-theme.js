(function () {
  var key = 'homepage-color-theme';
  var root = document.documentElement;
  var system = window.matchMedia('(prefers-color-scheme: dark)');
  var selected;
  try { selected = localStorage.getItem(key); } catch (_) {}
  if (selected !== 'light' && selected !== 'dark') selected = null;

  function darkIsActive() {
    return selected ? selected === 'dark' : system.matches;
  }
  function apply() {
    if (selected) root.setAttribute('data-theme', selected);
    else root.removeAttribute('data-theme');
    var control = document.getElementById('theme-toggle');
    if (control) {
      var dark = darkIsActive();
      control.setAttribute('aria-pressed', String(dark));
      control.title = dark ? 'Switch to light mode' : 'Switch to dark mode';
    }
  }

  apply();
  document.addEventListener('DOMContentLoaded', function () {
    var control = document.getElementById('theme-toggle');
    if (!control) return;
    apply();
    control.hidden = false;
    window.dispatchEvent(new Event('resize'));
    control.addEventListener('click', function () {
      selected = darkIsActive() ? 'light' : 'dark';
      try { localStorage.setItem(key, selected); } catch (_) {}
      apply();
    });
    if (system.addEventListener) system.addEventListener('change', apply);
    else if (system.addListener) system.addListener(apply);
  });
})();
