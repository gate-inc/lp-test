const video = document.querySelector('video#scene');
if (video) {
  const control = document.querySelector('.play');
  const status = document.querySelector('.movie-status');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let manuallyPaused = false;
  const copy = ({
    en: ['▷　Play', 'Ⅱ　Pause', 'Play the video', 'Pause the video', 'Showing the photo'],
    'zh-Hans': ['▷　播放', 'Ⅱ　停止', '播放影像', '停止影像', '正在显示照片'],
    ko: ['▷　재생', 'Ⅱ　정지', '영상 재생', '영상 정지', '사진을 표시 중']
  })[document.documentElement.lang] || ['▷　再生', 'Ⅱ　停止', '映像を再生', '映像を停止', '写真を表示中'];
  function paint() {
    control.textContent = video.paused ? copy[0] : copy[1];
    control.setAttribute('aria-label', video.paused ? copy[2] : copy[3]);
  }
  async function start() {
    try {
      await video.play();
      status.textContent = '';
    } catch (error) {
      if (error.name !== 'AbortError' && error.name !== 'NotAllowedError')
        status.textContent = copy[4];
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
    status.textContent = copy[4];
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
