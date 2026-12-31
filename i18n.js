/* Tombol bahasa EN / ID. HTML asli = bahasa Inggris. */
(() => {
  const $$ = (s) => [...document.querySelectorAll(s)];
  let undo = [];

  // Teks biasa: ganti text node pertama (ikon/span tetap aman). Ada tag: ganti innerHTML.
  function set(el, val) {
    if (!el || val == null) return;
    if (val.includes('<')) {
      const old = el.innerHTML;
      el.innerHTML = val;
      undo.push(() => (el.innerHTML = old));
      return;
    }
    const node = [...el.childNodes].find((n) => n.nodeType === 3 && n.textContent.trim());
    if (!node) return;
    const old = node.textContent;
    node.textContent = old.match(/^\s*/)[0] + val + old.match(/\s*$/)[0];
    undo.push(() => (node.textContent = old));
  }
  const all = (sel, vals) => $$(sel).forEach((el, i) => set(el, vals[i]));

  const ID = {
    '.topnav a': ['Ringkasan', 'Pendidikan', 'Keahlian Teknis', 'Kemampuan Personal', 'Pengalaman', 'Proyek', 'Sertifikat'],
    '.status-chip': ['Terbuka untuk posisi junior developer'],
    '.hero-pitch': ['Saya senang memecahkan masalah nyata lewat kode, mulai dari perangkat keras, sistem, hingga basis data.'],
    '.hero-tags li': ['Lulusan Informatika', 'Perakit full-stack', 'Hobi ngoprek IoT', 'Andalan urusan IT'],
    '.hero-actions a': ['Lihat proyek', 'Hubungi saya'],
    '.section-head h2': ['Ringkasan Profesional', 'Pendidikan', 'Keahlian Teknis', 'Kemampuan Personal', 'Pengalaman Kerja', 'Proyek', 'Sertifikat Kompetensi'],
    '.summary-text': ['Lulusan Teknik Informatika (IPK 3,67/4,00) yang berpengalaman langsung dalam pengembangan web full-stack dan IoT. Telah membangun tujuh proyek yang mencakup aplikasi web, serverless, desktop, widget Linux, serta embedded/IoT menggunakan JavaScript, TypeScript, Rust, PHP, dan QML, dengan PostgreSQL, SQLite, dan Cloudflare D1 sebagai lapisan data. Beberapa di antaranya adalah dasbor rapor sekolah berbantuan AI, sistem penimbangan bayi berbasis IoT secara real-time untuk posyandu, serta dua aplikasi serverless di Cloudflare Workers: pemantau uptime dan pelacak status servis. Terbiasa menangani proyek dari awal sampai akhir, mulai dari perangkat keras, backend, hingga UI. Juga menangani masalah teknis di lapangan sebagai IT support lepas.'],
    '#education .record-sub': ['Sarjana Komputer (Teknik Informatika)'],
    '#education .record-desc': ['IPK: 3,67/4,00'],
    '.skill-card span': ['Pengembangan Web Full-Stack', 'REST API', 'Pengembangan Aplikasi Desktop', 'IoT / Embedded', 'Troubleshooting Sistem', 'Backup & Pemulihan Data'],
    '.chip-list li': ['Cepat Belajar', 'Mudah Beradaptasi', 'Pemecahan Masalah', 'Komunikasi Efektif', 'Kerja Sama Tim', 'Manajemen Waktu'],
    '#work .record-title': ['Spesialis IT Support & Troubleshooting (Freelance)'],
    '#work .record-sub': ['Beberapa Perusahaan'],
    '#work .record-list li': [
      'Mengatasi masalah boot loop kritis pada PC kantor di dua perusahaan',
      'Menyelesaikan backup dan pemulihan data tanpa ada data yang hilang',
      'Melakukan instal ulang bersih sistem operasi yang selesai di hari yang sama',
      'Memberikan dukungan pascainstalasi dan pelatihan pengguna'
    ],
    '.section-intro': ['Proyek unggulan: perangkat keras, web, dan AI, dari hulu ke hilir'],
    '.project-title': [
      '📊 Aplikasi Rekap Nilai & Kelulusan Siswa',
      '👶 SAKIA | Sistem KMS Digital (Timbangan Bayi IoT)',
      '🏷️ Aplikasi Absensi Berbasis RFID',
      '🛢️ Sistem Informasi Pangkalan LPG (Kasir & Stok)',
      '📡 Pemantau Uptime & Halaman Status',
      '🧩 Mirai Widgets untuk KDE Plasma 6',
      '🔧 BeresBelom | Pelacak Status Servis'
    ],
    '.ai-chip': ['+ ASISTEN AI'],
    '.project-media-caption': [
      'Dasbor utama – peringkat siswa serta filter kelas/semester',
      'Panel perangkat – data bayi real-time dan kode QR untuk aplikasi KIA Digital',
      'Tabel absensi – cari data berdasarkan NIM',
      'Halaman depan – Pangkalan Suparman, pengelolaan stok dan transaksi LPG',
      'Halaman status – tiap situs ditampilkan sebagai unsur tabel periodik',
      'Menu aplikasi kustom (atas) dan widget panel yang diperbesar (bawah)',
      'Halaman admin – antrean servis dan jumlah per status'
    ],
    '.project-body .record-list li': [
      // 1
      'Dasbor web bagi guru untuk mengelola data siswa, mata pelajaran, nilai akademik dan psikomotorik, penilaian sikap, serta kehadiran harian',
      'Otomatis menghitung peringkat kelas, ketuntasan tiap mata pelajaran, kenaikan kelas, dan kelulusan',
      'Mencetak rekap nilai dan laporan kelulusan',
      'Dilengkapi asisten AI yang menjawab berdasarkan data asli di database. Guru bisa bertanya dengan bahasa sehari-hari soal data siswa, nilai, skor psikomotorik dan sikap, statistik kehadiran, peringkat, serta rekap kelulusan',
      // 2
      'Timbangan pintar untuk posyandu yang mengukur berat dan tinggi badan bayi serta balita, lalu mengirim datanya ke sistem secara real-time',
      'Server langsung menghitung status gizi begitu data pengukuran masuk',
      'Dasbor kader menampilkan data bayi terbaru dan membuat kode QR yang bisa dipindai orang tua lewat aplikasi KIA Digital',
      'Aplikasi mobile khusus dengan login terverifikasi email, tempat orang tua melihat riwayat pertumbuhan dan status gizi terkini anaknya',
      // 3
      'Aplikasi desktop yang mencatat kehadiran mahasiswa secara otomatis dengan kartu RFID',
      'Cukup tempelkan kartu ke reader, jam masuk dan pulang tercatat tanpa input manual',
      'Data absensi tersusun rapi dan bisa dicari berdasarkan NIM',
      'Rekap kehadiran mahasiswa bisa langsung diunduh dari aplikasi',
      // 4
      'Dasbor stok real-time (tabung isi dan kosong) dengan grafik penjualan serta peringatan otomatis saat stok menipis atau habis',
      'Hak akses berbasis peran: admin mengatur harga dan laporan laba, sedangkan kasir hanya menangani transaksi harian',
      'Transaksi penjualan dan restok otomatis memperbarui stok tabung isi dan kosong',
      'Keanggotaan pengecer dengan kartu kode QR, divalidasi lewat pemindaian webcam di halaman kasir',
      'Kontrol fisik tabung dan validasi kuota gas subsidi 3 kg untuk pelanggan rumah tangga',
      'Laporan penjualan, riwayat stok, dan laba rugi bisa diunduh dalam format PDF atau Excel',
      // 5
      'Pemantau serverless yang memeriksa banyak situs setiap lima menit',
      'Mengirim peringatan email setelah tiga kali gagal berturut-turut untuk menekan alarm palsu, plus notifikasi saat situs pulih',
      'Halaman status responsif berisi uptime 24 jam dan 7 hari, waktu respons, serta insiden terakhir',
      'Menerapkan validasi input, prepared statement, HTML escaping, Content Security Policy, dan unit test',
      // 6
      'Tujuh add-on kustom untuk desktop KDE di Linux yang memperluas fungsi taskbar dan menu aplikasinya',
      'Peluncur aplikasi dengan pencarian, kalender, jadwal salat, dan status CPU/RAM',
      'Indikator panel untuk tanggal, jam, baterai, dan jaringan dengan gaya yang bisa diatur',
      // 7
      'Aplikasi serverless bagi bengkel servis untuk mencatat perangkat masuk dan memperbarui status perbaikan',
      'Pelanggan cukup pindai kode QR untuk mengecek progres tanpa perlu login',
      'Pencarian, filter status, dan paginasi untuk antrean servis',
      'Pembatasan percobaan login, pemeriksaan origin anti-CSRF, prepared statement, HTML escaping, Content Security Policy, dan pengujian otomatis'
    ],
    '.eyebrow': ['ARSIP PROYEK / 2026'],
    '.project-empty h3': ['Proyek & Karya'],
    '.archive-status': ['MASIH DIRACIK'],
    '.terminal-muted': ['Belum ada proyek publik... untuk saat ini.'],
    '.terminal-message': ['Yang seru-seru masih digodok... mungkin. Doain aja terus, everynyan! ฅ^•ﻌ•^ฅ'],
    '.empty-footer span': ['IDE: <strong>KEBANYAKAN</strong>', 'RILIS PUBLIK: <strong>SEGERA HADIR™</strong>'],
    '.developer-signature > span:last-child': ['Developer ramah di lingkungan Anda, <strong>Yu4ha</strong>! <em>Tetap keren, gaes!</em>'],
    '.gallery figcaption': ['AI Praktis untuk Produktivitas – Dicoding', 'Belajar Dasar Pemrograman Web – Dicoding', 'Sertifikat Bahasa Inggris EF SET – EF Standard English Test'],
    '.verified-note': ['Sertifikat kompetensi terverifikasi – diperoleh lewat proyek nyata dan pelatihan profesional'],
    '.footer span': ['Bekasi, Indonesia', 'Lulusan Teknik Informatika · Terbuka untuk posisi junior developer']
  };

  const MONTHS = { January: 'Januari', February: 'Februari', March: 'Maret', May: 'Mei', June: 'Juni', July: 'Juli', August: 'Agustus', October: 'Oktober', December: 'Desember' };

  const style = document.createElement('style');
  style.textContent = `
    .lang-switch{display:inline-flex;flex:none;gap:2px;margin-left:12px;padding:3px;border:1px solid #334155;border-radius:999px}
    .lang-switch button{font:700 12px 'JetBrains Mono',monospace;padding:5px 10px;border:0;border-radius:999px;background:none;color:#94a3b8;cursor:pointer}
    .lang-switch button[aria-pressed="true"]{background:#e2e8f0;color:#0b1120}
    .lang-switch button:focus-visible{outline:2px solid #60a5fa;outline-offset:2px}`;
  document.head.appendChild(style);

  const box = document.createElement('div');
  box.className = 'lang-switch';
  box.setAttribute('role', 'group');
  box.setAttribute('aria-label', 'Language / Bahasa');
  box.innerHTML = '<button type="button" data-lang="en">EN</button><button type="button" data-lang="id">ID</button>';
  document.querySelector('.topbar-inner').appendChild(box);

  function apply(lang) {
    undo.reverse().forEach((f) => f());
    undo = [];
    if (lang === 'id') {
      Object.entries(ID).forEach(([sel, vals]) => all(sel, vals));
      $$('.record-date').forEach((el) =>
        set(el, el.textContent.trim().replace('Graduated', 'Lulus').replace(/[A-Z][a-z]+/g, (w) => MONTHS[w] || w))
      );
      $$('.term-body .c-green').forEach((el) => {
        if (el.textContent.includes('Informatics')) set(el, "'Teknik Informatika (Lulus)'");
      });
      const title = document.title;
      document.title = 'YUDHA DARMAWAN · Developer Full-Stack & IoT';
      undo.push(() => (document.title = title));
    }
    document.documentElement.lang = lang;
    box.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.lang === lang));
    try { localStorage.setItem('lang', lang); } catch (e) {}
  }

  box.addEventListener('click', (e) => e.target.dataset.lang && apply(e.target.dataset.lang));

  // Urutan: ?lang=id di URL, pilihan tersimpan, lalu Inggris.
  let saved;
  try { saved = localStorage.getItem('lang'); } catch (e) {}
  apply((new URLSearchParams(location.search).get('lang') || saved) === 'id' ? 'id' : 'en');
})();

// animasi html
(() => {
  const root = document.documentElement;
  const skins = ['tokyo', 'gruvbox', 'rose', 'matte'];
  let n = 0;
  try { n = Math.max(0, skins.indexOf(localStorage.getItem('skin'))); } catch {}

  const btn = document.createElement('button');
  btn.className = 'skin-btn';
  btn.title = 'Ganti tema (T)';
  const apply = () => {
    root.dataset.skin = skins[n];
    btn.textContent = '[T] ' + skins[n];
    try { localStorage.setItem('skin', skins[n]); } catch {}
  };
  const next = () => { n = (n + 1) % skins.length; apply(); };
  btn.onclick = next;
  addEventListener('keydown', e => {
    if (e.key.toLowerCase() === 't' && !e.ctrlKey && !e.metaKey && !e.altKey) next();
  });
  document.querySelector('.topbar-inner').append(btn);
  apply();

  // Nama tersusun dari blok, buyar saat disentuh
  const h1 = document.querySelector('.hero-name');
  if (!h1 || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const cv = document.createElement('canvas');
  cv.className = 'name-canvas';
  cv.setAttribute('aria-hidden', 'true');
  h1.before(cv);
  h1.classList.add('sr');
  const ctx = cv.getContext('2d');
  const words = h1.textContent.trim().toUpperCase().split(' ');
  let dots = [], W = 0, H = 0, mx = -999, my = -999;

  function build() {
    W = cv.clientWidth;
    const size = Math.min(W / 5.4, 110), dpr = devicePixelRatio || 1;
    H = Math.ceil(size * words.length * 1.05);
    cv.width = W * dpr; cv.height = H * dpr; cv.style.height = H + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.font = `800 ${size}px 'JetBrains Mono', monospace`;
    ctx.textBaseline = 'top';
    words.forEach((w, i) => ctx.fillText(w, 0, i * size * 1.05));
    const data = ctx.getImageData(0, 0, cv.width, cv.height).data;
    const step = Math.max(4, Math.round(size / 17));
    dots = [];
    for (let y = 0; y < H; y += step)
      for (let x = 0; x < W; x += step)
        if (data[(Math.floor(y * dpr) * cv.width + Math.floor(x * dpr)) * 4 + 3] > 128)
          dots.push({ tx: x, ty: y, x: Math.random() * W, y: Math.random() * H, s: step - 1 });
  }

  function draw(t) {
    ctx.clearRect(0, 0, W, H);
    const css = getComputedStyle(root);
    const a = css.getPropertyValue('--a'), b = css.getPropertyValue('--b');
    const wave = (t / 6) % (W + 300) - 150;
    for (const d of dots) {
      const dx = d.x - mx, dy = d.y - my, r = Math.hypot(dx, dy);
      if (r < 60 && r > 0) { d.x += dx / r * 9; d.y += dy / r * 9; }
      d.x += (d.tx - d.x) * .08;
      d.y += (d.ty - d.y) * .08;
      ctx.fillStyle = Math.abs(d.tx - wave) < 40 ? b : a;
      ctx.fillRect(d.x, d.y, d.s, d.s);
    }
    requestAnimationFrame(draw);
  }

  cv.addEventListener('pointermove', e => {
    const r = cv.getBoundingClientRect();
    mx = e.clientX - r.left; my = e.clientY - r.top;
  });
  ['pointerleave', 'pointerup', 'pointercancel'].forEach(ev => cv.addEventListener(ev, () => { mx = my = -999; }));

  document.fonts.load("800 80px 'JetBrains Mono'").finally(() => {
    build();
    requestAnimationFrame(draw);
    let last = W;
    addEventListener('resize', () => { if (cv.clientWidth !== last) { build(); last = W; } });
  });
})();

// Ubin tech stack bergeser: tiap langkah, blok 2x2 berputar satu petak
(() => {
  const grid = document.querySelector('.tech-icon-grid');
  if (!grid || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  let paused = false, visible = false;
  grid.addEventListener('pointerenter', () => paused = true);
  grid.addEventListener('pointerleave', () => paused = false);
  new IntersectionObserver(([e]) => visible = e.isIntersecting).observe(grid);

  setInterval(() => {
    if (paused || !visible || document.hidden) return;
    const tiles = [...grid.children];
    const cols = getComputedStyle(grid).gridTemplateColumns.split(' ').length;
    const rows = Math.floor(tiles.length / cols);
    const c = Math.floor(Math.random() * (cols - 1));
    const r = Math.floor(Math.random() * (rows - 1));
    const tl = r * cols + c;
    const slots = [tl, tl + 1, tl + cols + 1, tl + cols]; // searah jarum jam
    const moving = slots.map(i => tiles[i]);
    const from = moving.map(el => [el.offsetLeft, el.offsetTop]);
    slots.forEach((slot, i) => tiles[slot] = moving[(i + 3) % 4]);
    grid.append(...tiles);
    moving.forEach((el, i) => {
      const x = from[i][0] - el.offsetLeft, y = from[i][1] - el.offsetTop;
      el.animate([{ transform: `translate(${x}px, ${y}px)` }, { transform: 'none' }],
        { duration: 450, easing: 'cubic-bezier(.6,0,.3,1)' });
    });
  }, 900);
})();

// Isian: simbol melayang, pita berjalan, ikon di tiap jendela
(() => {
  const add = (parent, tag, cls) => {
    const el = document.createElement(tag);
    el.className = cls || '';
    parent.append(el);
    return el;
  };

  const bg = add(document.body, 'div', 'bg-fx');
  bg.setAttribute('aria-hidden', 'true');
  const doodles = 'code microchip database wifi plug bug terminal robot cloud gear rocket mug-hot keyboard lightbulb server bolt cube ghost cat fish gamepad headphones star heart'.split(' ');
  const moves = ['wiggle', 'hop', 'spin', 'pop'];
  function fill() {
    bg.textContent = '';
    const gap = innerWidth < 600 ? 58 : 76;
    const cols = Math.ceil(innerWidth / gap), rows = Math.ceil(innerHeight / gap) + 1;
    for (let i = 0; i < cols * rows; i++) {
      const d = add(bg, 'i', 'fas fa-' + doodles[(i * 7 + Math.floor(i / cols) * 3) % doodles.length]);
      const x = (i % cols) * gap + (Math.floor(i / cols) % 2) * gap / 2 + Math.random() * 14;
      const y = Math.floor(i / cols) * gap + Math.random() * 14;
      d.style.cssText = `left:${x}px;top:${y}px;font-size:${15 + i % 4 * 4}px;color:var(--${'abc'[i % 3]});animation:${moves[i % 4]} ${2 + i % 5 * .6}s ease-in-out -${i % 9}s infinite alternate`;
    }
  }
  fill();
  let width = innerWidth;
  addEventListener('resize', () => { if (innerWidth !== width) { width = innerWidth; fill(); } });

  // Meteran kedalaman di lajur sendiri: 20 px scroll = 1 meter
  const root = document.documentElement;
  const meter = add(document.body, 'div', 'depth');
  meter.setAttribute('aria-hidden', 'true');
  const scale = add(meter, 'div');
  const mark = add(meter, 'b');
  const ticks = Array.from({ length: 24 }, () => add(scale, 'span'));
  const dive = () => {
    const y = Math.max(0, scrollY), max = root.scrollHeight - innerHeight;
    const first = Math.floor(y / 100);
    ticks.forEach((t, i) => {
      const n = first + i;
      t.style.top = n * 100 - y + 'px';
      t.textContent = n * 5;
    });
    const p = max > 0 ? Math.min(1, y / max) : 0;
    mark.textContent = (y < 20 ? '' : '-') + Math.round(y / 20) + ' mdpl';
    mark.style.top = 8 + p * 84 + '%';
  };
  addEventListener('scroll', dive, { passive: true });
  addEventListener('resize', dive);
  dive();

  const hero = document.querySelector('.hero');
  if (hero) {
    const ticker = document.createElement('div');
    ticker.className = 'ticker';
    ticker.setAttribute('aria-hidden', 'true');
    const text = 'HARDWARE ◆ FIRMWARE ◆ BACKEND ◆ DATABASE ◆ UI ◆ IOT ◆ SERVERLESS ◆ LINUX ◆ '.repeat(3);
    add(ticker, 'div').textContent = text + text;
    hero.after(ticker);
  }

  const icons = { summary: 'fa-user-astronaut', work: 'fa-screwdriver-wrench', education: 'fa-graduation-cap', soft: 'fa-lightbulb', certs: 'fa-award' };
  for (const [id, icon] of Object.entries(icons)) {
    const section = document.getElementById(id);
    if (!section) continue;
    add(section, 'i', 'deco fas ' + icon).setAttribute('aria-hidden', 'true');
  }
})();

// Karakter: kucing ngoding
(() => {
  const section = document.querySelector('.section:not([id])');
  if (!section) return;
  const words = [['</>', 70, 90, 0], ['nya~', 290, 60, -1], ['{ }', 320, 120, -2], ['bug!', 40, 140, -1.5]]
    .map(([t, x, y, d]) => `<text x="${x}" y="${y}" style="animation-delay:${d}s">${t}</text>`).join('');
  const box = document.createElement('div');
  box.className = 'playground';
  box.setAttribute('aria-hidden', 'true');
  box.innerHTML = `<svg viewBox="0 0 400 220">${words}
    <path class="tail" d="M215 175 Q290 185 275 110" fill="none" stroke="var(--b)" stroke-width="16" stroke-linecap="round"/>
    <ellipse cx="200" cy="160" rx="55" ry="52" fill="var(--b)"/>
    <path d="M148 80 L150 22 L188 50 Z M252 80 L250 22 L212 50 Z" fill="var(--b)"/>
    <ellipse cx="200" cy="90" rx="58" ry="48" fill="var(--b)"/>
    <ellipse class="eye" cx="178" cy="86" rx="7" ry="10" fill="var(--win)"/>
    <ellipse class="eye" cx="222" cy="86" rx="7" ry="10" fill="var(--win)"/>
    <path d="M188 106 q6 8 12 0 q6 8 12 0" fill="none" stroke="var(--win)" stroke-width="3"/>
    <path d="M135 138 H265 L255 212 H145 Z" fill="var(--line)" stroke="var(--a)" stroke-width="3"/>
    <circle cx="200" cy="174" r="9" fill="var(--a)"/>
    <ellipse class="paw" cx="136" cy="200" rx="18" ry="13" fill="var(--fg)"/>
    <ellipse class="paw" cx="264" cy="200" rx="18" ry="13" fill="var(--fg)"/>
    <rect x="110" y="212" width="180" height="8" fill="var(--a)"/>
  </svg>`;
  section.append(box);
})();

// Demo widget Mirai di card proyeknya
(() => {
  const card = [...document.querySelectorAll('.project-card')].find(c => c.textContent.includes('Mirai'));
  if (!card) return;
  const box = document.createElement('div');
  box.className = 'mirai';
  card.querySelector('.project-body').append(box);
  const fmt = (d, o) => d.toLocaleDateString('id-ID', o);
  const draw = () => {
    const now = new Date();
    const week = Array.from({ length: 7 }, (_, i) => {
      const d = new Date(now);
      d.setDate(now.getDate() + i - 3);
      return `<span class="${i === 3 ? 'now' : ''}">${fmt(d, { weekday: 'narrow' })}<br>${d.getDate()}</span>`;
    }).join('');
    const load = (n) => Math.round(n + Math.random() * 12);
    box.innerHTML = `
      <div><b class="day">${now.getDate()}</b><span>${fmt(now, { weekday: 'long' })}<br>${fmt(now, { month: 'short', year: 'numeric' })}</span><div class="week">${week}</div></div>
      <div><span class="clock">${now.toLocaleTimeString('en-GB')}</span><span><i class="fas fa-wifi"></i> <i class="fas fa-battery-three-quarters"></i> <i class="fas fa-lock"></i> <i class="fas fa-power-off"></i></span></div>
      <div><span>CPU <meter max="100" value="${load(8)}"></meter></span><span>RAM <meter max="100" value="${load(48)}"></meter></span><small>KDE Plasma 6.8.4</small></div>`;
  };
  draw();
  setInterval(() => { if (!document.hidden) draw(); }, 1000);
})();
