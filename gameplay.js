const launch = document.querySelector('.gameplay-launch');
const player = document.querySelector('.gameplay-media video');
const playbackError = document.querySelector('.gameplay-error');

player.addEventListener('error', () => {
  player.hidden = true;
  launch.hidden = false;
  launch.removeEventListener('click', playGameplay);
  playbackError.textContent = 'Playback could not start. Tap Watch gameplay to open the video directly.';
  playbackError.hidden = false;
  launch.focus();
}, { once: true });

launch.addEventListener('click', playGameplay);

function playGameplay(event) {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

  event.preventDefault();
  player.src = launch.href;
  player.hidden = false;
  launch.hidden = true;
  player.focus();
  player.play().catch(() => {
    // Native controls remain available if the browser blocks playback.
  });
}
