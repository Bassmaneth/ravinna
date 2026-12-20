/**
 * Start-up: global listeners and the first render.
 */

document.addEventListener('keydown', (e) => {
  if (e.key == 'Enter' && e.target.id == 'a4') sub();
});

initTheme();
draw();
