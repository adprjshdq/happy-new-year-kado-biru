const app = document.getElementById('app');
const title = (a, b) => `<h1 class="gold">${a}</h1>${b ? `<h2>${b}</h2>` : ''}`;
const back = `<button class="btn" data-go="menu">Back</button>`;
const card = (key, a, b) => title(a, b) + `<div class="card ${key}" data-type="${key}"></div>` + back;
const icons = [['🎁', 'surprise'], ['✉️', 'letter'], ['📷', 'memories'], ['🕯️', 'wishes'], ['💐', 'bucket'], ['💙', 'reminders']];

const pages = {
  start: () => `<p class="lead">Hey, hey! Something is waiting for you. Wanna see?<br>Buka kado di bawah ini ya!</p>
    <div class="gift" data-go="music"></div><div class="tap gold" data-go="music">Tap to open</div>`,
  music: () => title('A Soundtrack', 'For You in 2027') + `<p>sebelum lanjut, nyalakan musiknya dulu ya!</p><div class="disc"></div>
    ${CONFIG.youtube ? `<iframe src="https://www.youtube.com/embed/${CONFIG.youtube}" allow="autoplay; encrypted-media" allowfullscreen></iframe>` : ''}
    <div class="lamps"><span>🏮</span><span>🏮</span></div><div class="moon">A little moment before a brand new beginning.</div>
    <button class="btn" data-go="menu">Next</button>`,
  menu: () => title("What's Waiting<br>for You?") + `<p>Ada beberapa kejutan kecil yang sudah aku siapkan. Klik ikon-ikon di bawah ini satu per satu!</p>
    <div class="menu">${icons.map(([i, p]) => `<button data-go="${p}" aria-label="${p}">${i}</button>`).join('')}</div>`,
  surprise: () => card('surprise', 'A Little Surprise', 'For you'),
  letter: () => card('letter', 'Letter', 'For you'),
  wishes: () => card('wishes', 'Wishes', 'For you'),
  reminders: () => card('reminders', 'Reminders', 'Words to remember'),
  memories: () => title('Memories') + `<div class="memo">${CONFIG.foto.map((f, i) => `<img src="${f}" alt="Kenangan ${i + 1}" loading="lazy" decoding="async">`).join('')}</div>` + back,
  bucket: () => title('Bucket List', 'For 2027') + `<p>Ini beberapa harapan kecil yang semoga bisa kamu wujudkan!</p>
    ${CONFIG.bucket.map((t, i) => `<div class="item" style="animation-delay:${i * .25}s">${t}</div>`).join('')}` + back
};

let typing;
function show(name) {
  clearInterval(typing);
  app.innerHTML = pages[name]();
  app.style.animation = 'none'; app.offsetWidth; app.style.animation = '';
  scrollTo(0, 0);
  const c = app.querySelector('[data-type]');
  if (c) {
    const text = Array.from(CONFIG[c.dataset.type]); let i = 0;
    typing = setInterval(() => {
      c.textContent = text.slice(0, ++i).join('');
      if (i >= text.length) clearInterval(typing);
    }, 25);
  }
}
app.onclick = e => { const el = e.target.closest('[data-go]'); if (el) show(el.dataset.go); };
show('start');