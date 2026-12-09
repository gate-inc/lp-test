const video = document.querySelector('video#scene');
if (video) {
  const control = document.querySelector('.play');
  const status = document.querySelector('.movie-status');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let manuallyPaused = false;
  function paint() {
    control.textContent = video.paused ? '▷　再生' : 'Ⅱ　停止';
    control.setAttribute('aria-label', video.paused ? '映像を再生' : '映像を停止');
  }
  async function start() {
    try {
      await video.play();
      status.textContent = '';
    } catch (error) {
      if (error.name !== 'AbortError' && error.name !== 'NotAllowedError')
        status.textContent = '写真を表示中';
    }
    paint();
  }
  function preferences() {
    if (reduced.matches) video.pause();
    else if (!manuallyPaused) start();
  }
  control.hidden = false;
  control.onclick = () => {
    manuallyPaused = !video.paused;
    if (manuallyPaused) video.pause(); else start();
  };
  video.addEventListener('play', paint);
  video.addEventListener('pause', paint);
  function showPoster() {
    video.hidden = true;
    control.hidden = true;
    status.textContent = '写真を表示中';
  }
  video.addEventListener('error', showPoster);
  reduced.addEventListener('change', preferences);
  paint();
  if (video.error) showPoster(); else preferences();
}

for (const menu of document.querySelectorAll('details')) {
 document.addEventListener('keydown', event => { if(event.key === 'Escape' && menu.open) { menu.open = false; menu.querySelector('summary').focus(); } });
 document.addEventListener('click', event => { if(!menu.contains(event.target)) menu.open = false; });
}
