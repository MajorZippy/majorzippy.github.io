// ADD YOUR VIDEOS HERE. The order in each list is the order on the website.
// Short example:  file: 'videos/short/edit1.mp4'
// Long example:   file: 'https://youtu.be/YOUR_VIDEO_ID'
// Names are case-sensitive; avoid spaces.

// SHORT FORM carousel, left to right
const SHORTS = [
  { title: 'Video edit 1', views: '[views]', file: 'videos/short/Short1.mp4', poster: '' },  // short card 1
  { title: 'Video edit 2', views: '[views]', file: 'videos/short/Short2.mp4', poster: '' },  // short card 2
  { title: 'Video edit 3', views: '[views]', file: 'videos/short/Short3.mp4', poster: '' },  // short card 3
  { title: 'Video edit 4', views: '[views]', file: 'videos/short/Short4.mp4', poster: '' },  // short card 4
  { title: 'Video edit 5', views: '[views]', file: 'videos/short/Short5.mp4', poster: '' },  // short card 5
];

// LONG FORM section
const FILMS = [
  // LONG 1: the big video on top
  { title: 'Brand film title',            // video title
    info: '[Client], [length]',   // description under the title
    file: '',                     // YouTube link, or videos/long/name.mp4
    poster: '' },
  // LONG 2: bottom left
  { title: 'Event film title',            // video title
    info: '[Client], [length]',   // description under the title
    file: '',                     // YouTube link, or videos/long/name.mp4
    poster: '' },
  // LONG 3: bottom right
  { title: 'Documentary title',            // video title
    info: '[Client], [length]',   // description under the title
    file: '',                     // YouTube link, or videos/long/name.mp4
    poster: '' },
];
const SPEED = 0.6; // carousel speed

const bgs = [
'radial-gradient(circle at 50% 68%,#E9B66B 0 22%,transparent 23%),linear-gradient(160deg,#5A3A28,#1F1713)',
'radial-gradient(ellipse at 30% 100%,#8E4A2C 0 45%,transparent 46%),linear-gradient(#9FB8C4,#E8C39A)',
'linear-gradient(#A9C3CC 0 48%,#3D5A66 49%,#1C2C33)',
'linear-gradient(135deg,#2D4C63,#A7BAC4 55%,#35424B)',
'radial-gradient(circle at 70% 25%,#F4F1E8 0 9%,transparent 10%),linear-gradient(#2E7F92,#63C0B8 60%,#D9B98C)'];
const PLAY = '<span class="play"><svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4l14 8-14 8z"/></svg></span>';
const art = (v, i) => thumb(v) ? `url('${thumb(v)}') center/cover` : bgs[i];
const youtubeId = url => (url.match(/(?:youtu\.be\/|[?&]v=|\/shorts\/|\/embed\/)([\w-]{11})/) || [])[1];
const media = v => {
  const id = youtubeId(v.file);
  if (id) return `<iframe class="full" style="border:0" src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1" title="${v.title}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
  if (v.file) return `<video class="full" src="${v.file}" controls autoplay playsinline></video>`;
  return `<div style="position:absolute;inset:0;background:#000;color:#fff;display:flex;align-items:center;justify-content:center;text-align:center;padding:16px">Video coming soon</div>`;
};
// a YouTube video without a poster uses its YouTube thumbnail
const thumb = v => v.poster || (youtubeId(v.file) ? `https://i.ytimg.com/vi/${youtubeId(v.file)}/hqdefault.jpg` : '');
let close = null; // closes the video that is open
function open(box, v, isShort) {
  if (close) close();
  const before = box.innerHTML;
  box.innerHTML = media(v) + '<button class="pill close">Close</button>';
  const done = () => { box.innerHTML = before; close = null; playingShort = false; };
  close = done;
  playingShort = isShort;
  box.querySelector('.close').onclick = e => { e.stopPropagation(); done(); };
}

const track = document.getElementById('track');
let playingShort = false, pos = 0, until = 0;
// three copies so the loop also works on very wide screens
[0,1,2].forEach(() => SHORTS.forEach((v, i) => {
  const card = document.createElement('div');
  card.className = 'card';
  card.style.background = art(v, i % 5);
  card.innerHTML = `<button class="shot" aria-label="Play ${v.title}" style="position:absolute;inset:0;width:100%;color:#fff"><span class="poster" style="background:${art(v, i % 5)}"></span><span style="position:absolute;inset:55% 0 0;background:linear-gradient(transparent,rgba(0,0,0,.75))"></span>${PLAY}<span style="position:absolute;left:20px;bottom:18px;text-align:left;font-weight:600">&#128065;&#65038;<br>${v.views}</span></button>`;
  card.onclick = e => { if (e.target.closest('.shot')) open(card, v, true); };
  track.appendChild(card);
}));

const hold = () => { until = Date.now() + 1500; };
track.addEventListener('pointerdown', hold);
track.addEventListener('wheel', hold, { passive: true });
const third = () => track.scrollWidth / 3;
function move(d) {
  hold();
  if (d < 0 && track.scrollLeft < 370) track.scrollLeft += third();
  else if (d > 0 && track.scrollLeft >= third()) track.scrollLeft -= third();
  track.scrollBy({ left: d * 370, behavior: 'smooth' });
}
document.getElementById('prev').onclick = () => move(-1);
document.getElementById('next').onclick = () => move(1);

const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
setInterval(() => {
  if (calm.matches || playingShort || Date.now() < until) return;
  if (Math.abs(track.scrollLeft - pos) > 2) pos = track.scrollLeft;
  pos += SPEED;
  if (pos >= third()) pos -= third();
  track.scrollLeft = pos;
}, 16);

FILMS.forEach((v, i) => {
  const el = document.createElement('article');
  if (!i) el.style.gridColumn = '1 / -1';
  const bg = art(v, [3, 0, 4][i % 3]);
  el.innerHTML = `<div class="film reveal"><button class="shot" aria-label="Play ${v.title}" style="position:absolute;inset:0;width:100%"><span class="poster" style="background:${bg}"></span>${PLAY}</button></div><h3 style="font-size:28px;margin-top:16px">${v.title}</h3><p style="margin:4px 0 0;color:#B9B9B4">${v.info}</p>`;
  const box = el.querySelector('.film');
  box.onclick = e => { if (e.target.closest('.shot')) open(box, v, false); };
  document.getElementById('films').appendChild(el);
});
