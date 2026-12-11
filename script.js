// ===== 1. Mode gelap / cerah =====
const root = document.documentElement;
const themeBtn = document.getElementById('themeBtn');

function setTheme(t) {
  root.setAttribute('data-theme', t);
  themeBtn.textContent = t === 'dark' ? '☀️' : '🌙';
  try { localStorage.setItem('tema', t); } catch (e) {}
}
let saved = null;
try { saved = localStorage.getItem('tema'); } catch (e) {}
setTheme(saved || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));
themeBtn.onclick = () => setTheme(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');

// ===== 2. Efek mengetik =====
const roles = ['Mahasiswa Teknik Informatika', 'Web Developer Pemula', 'Pembelajar Seumur Hidup'];
const typing = document.getElementById('typing');
let r = 0, c = 0, del = false;
function type() {
  const word = roles[r];
  typing.textContent = word.slice(0, c);
  if (!del && c === word.length) { del = true; return setTimeout(type, 1500); }
  if (del && c === 0) { del = false; r = (r + 1) % roles.length; }
  c += del ? -1 : 1;
  setTimeout(type, del ? 40 : 90);
}
type();

// ===== 3. Muncul saat di-scroll =====
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}), { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// ===== 4. Progress bar, tombol ke atas, menu mobile =====
const progress = document.getElementById('progress');
const topBtn = document.getElementById('top');
addEventListener('scroll', () => {
  const h = document.documentElement;
  progress.style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100 + '%';
  topBtn.classList.toggle('show', h.scrollTop > 400);
});
topBtn.onclick = () => scrollTo({ top: 0 });
const menu = document.getElementById('menu');
document.getElementById('burger').onclick = () => menu.classList.toggle('open');
menu.onclick = () => menu.classList.remove('open');

// avatar berputar saat diklik
const avatar = document.getElementById('avatar');
avatar.onclick = () => {
  avatar.classList.remove('spin'); void avatar.offsetWidth; avatar.classList.add('spin');
};

// ===== 5. Slider presentasi =====
const TOTAL = 9;
let idx = 0;
const img = document.getElementById('slideImg');
const counter = document.getElementById('counter');
const dots = document.getElementById('dots');
for (let i = 0; i < TOTAL; i++) {
  const d = document.createElement('i');
  d.onclick = () => show(i);
  dots.appendChild(d);
}
function show(i) {
  idx = (i + TOTAL) % TOTAL;
  img.classList.add('fade');
  setTimeout(() => {
    img.src = `slides/slide-${idx + 1}.jpg`;
    img.classList.remove('fade');
  }, 180);
  counter.textContent = `${idx + 1} / ${TOTAL}`;
  [...dots.children].forEach((d, n) => d.classList.toggle('on', n === idx));
}
show(0);
document.getElementById('next').onclick = () => show(idx + 1);
document.getElementById('prev').onclick = () => show(idx - 1);
addEventListener('keydown', e => {
  if (e.key === 'ArrowRight') show(idx + 1);
  if (e.key === 'ArrowLeft') show(idx - 1);
});
const slider = document.getElementById('slider');
let x0 = 0;
slider.addEventListener('touchstart', e => x0 = e.touches[0].clientX);
slider.addEventListener('touchend', e => {
  const dx = e.changedTouches[0].clientX - x0;
  if (Math.abs(dx) > 40) show(idx + (dx < 0 ? 1 : -1));
});
document.getElementById('full').onclick = () => slider.requestFullscreen && slider.requestFullscreen();

document.getElementById('year').textContent = new Date().getFullYear();
