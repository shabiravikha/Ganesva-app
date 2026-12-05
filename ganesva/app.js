/* ===========================================================
   GANESVA – Gamified Fitness (prototipe web)
   Semua data disimpan di localStorage browser pengguna,
   jadi tidak butuh server atau database.
   =========================================================== */

const STORAGE_KEY = 'ganesva-v1';

/* ---------------- Ikon (SVG garis) ---------------- */
const svg = (p, s = 22) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const I = {
  home: s => svg('<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>', s),
  trophy: s => svg('<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3"/>', s),
  chart: s => svg('<path d="M3 21h18M6 17v-5M10 17V8M14 17v-7M18 17V5"/>', s),
  star: s => svg('<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3 6.4 20.2l1.1-6.2L3 9.6l6.2-.9z"/>', s),
  bell: s => svg('<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.9 1.9 0 0 0 3.4 0"/>', s),
  search: s => svg('<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>', s),
  filter: s => svg('<path d="M22 3H2l8 9.5V19l4 2v-8.5z"/>', s),
  arrow: s => svg('<path d="M5 12h14M13 6l6 6-6 6"/>', s),
  back: s => svg('<path d="M19 12H5M11 18l-6-6 6-6"/>', s),
  more: s => svg('<circle cx="12" cy="5" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="12" cy="19" r="1"/>', s),
  play: s => svg('<path d="M7 4v16l13-8z"/>', s),
  clock: s => svg('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', s),
  flame: s => svg('<path d="M12 3c1 4 5 5.5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5.3 2 1.5 3 2.5 3 0-3-1-5.5.5-8.5z"/>', s),
  bolt: s => svg('<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>', s),
  target: s => svg('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>', s),
  dumbbell: s => svg('<path d="M6 7v10M18 7v10M3 9v6M21 9v6M6 12h12"/>', s),
  check: s => svg('<path d="m5 12 5 5 9-10"/>', s),
  lock: s => svg('<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>', s),
  gift: s => svg('<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13M5 12v9h14v-9M7.5 8a2.5 2.5 0 1 1 4.5-1.5V8M16.5 8A2.5 2.5 0 1 0 12 6.5"/>', s),
  user: s => svg('<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>', s),
  shield: s => svg('<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/>', s),
  snow: s => svg('<path d="M12 2v20M4.9 4.9l14.2 14.2M2 12h20M4.9 19.1 19.1 4.9"/>', s),
  chat: s => svg('<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/>', s),
  music: s => svg('<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>', s),
  sun: s => svg('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>', s),
  rocket: s => svg('<path d="M5 15c-1.5 1.5-2 5-2 5s3.5-.5 5-2"/><path d="M9 15 6 12c1-4 5-9 12-9 0 7-5 11-9 12z"/><circle cx="15" cy="9" r="1.5"/>', s),
  reset: s => svg('<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>', s),
};

/* ---------------- Data aplikasi ---------------- */
const LEVELS = [
  { min: 0, name: 'Pemula' }, { min: 200, name: 'Penjelajah' }, { min: 450, name: 'Petarung' },
  { min: 700, name: 'Pejuang' }, { min: 1000, name: 'Pejuang Gym' }, { min: 1800, name: 'Ksatria Besi' },
  { min: 2700, name: 'Juara Arena' }, { min: 3800, name: 'Master Gym' }, { min: 5000, name: 'Titan' },
  { min: 6500, name: 'Legenda Ganesva' },
];

const WORKOUTS = {
  squat: { id: 'squat', name: 'Squat Quest', group: 'Kaki & bokong', tag: 'Kaki & Inti', level: 'Pemula', min: 45, kcal: 320, xp: 150, reps: 15, sets: 3, rest: 45,
    tips: ['Jaga punggung tetap lurus saat turun', 'Dorong lewat tumit saat naik', 'Lutut searah ujung jari kaki', 'Tarik napas saat turun, buang saat naik'] },
  comeback: { id: 'comeback', name: 'Comeback Ringan', group: 'Seluruh tubuh', tag: 'Mulai Lagi', level: 'Ringan', min: 20, kcal: 140, xp: 100, reps: 10, sets: 3, rest: 40,
    tips: ['Tidak perlu langsung berat, yang penting mulai', 'Fokus gerakan yang benar, bukan beban', 'Minum air di sela set', 'Kamu tidak gagal, kamu sedang kembali'] },
  // khusus Premium: program personal dari personal trainer
  program: { id: 'program', name: 'Program Personal', group: 'Full body · Minggu 1, Hari 2', tag: 'Program 4 Minggu', level: 'Personal', min: 35, kcal: 260, xp: 200, reps: 12, sets: 4, rest: 60, pro: true,
    tips: ['Beban disesuaikan dengan levelmu minggu ini', 'Tambah beban 2,5 kg kalau 12 repetisi terasa ringan', 'Istirahat 60 detik supaya otot pulih', 'Catat beban hari ini untuk minggu depan'] },
};

const CHALLENGES = [
  { id: 'warmup', name: 'Pemanasan 5 menit', desc: 'Kardio ringan', xp: 20, icon: 'flame' },
  { id: 'pushup', name: 'Push-up 3 × 12', desc: 'Dada & lengan', xp: 50, icon: 'dumbbell' },
  { id: 'squat', name: 'Squat 3 × 15', desc: 'Kaki & bokong', xp: 50, icon: 'bolt' },
  { id: 'plank', name: 'Plank 60 detik', desc: 'Otot inti', xp: 40, icon: 'target' },
];
const DAILY_BONUS = 100;

// Tantangan tambahan khusus Premium, menyesuaikan tujuan pengguna
const PERSONAL_CH = {
  rutin: { name: 'Datang ke gym 3x minggu ini', desc: 'Tantangan personal' },
  turun: { name: 'Kardio 20 menit', desc: 'Tantangan personal' },
  otot: { name: 'Tambah beban 2,5 kg', desc: 'Tantangan personal' },
  bugar: { name: 'Jalan 6.000 langkah', desc: 'Tantangan personal' },
};
const personalChallenge = () => ({ id: 'personal', xp: 80, icon: 'rocket', pro: true, ...PERSONAL_CH[S.goal || 'rutin'] });

/* ---------------- Ganesva Premium ---------------- */
const PLANS = {
  bulanan: { label: 'Bulanan', price: 30000, per: '/bulan', note: 'Fleksibel, bisa batal kapan saja' },
  tahunan: { label: 'Tahunan', price: 300000, per: '/tahun', note: 'Setara Rp25.000/bulan, hemat 17%' },
};
const COMPARE = [
  ['Tantangan harian, XP, level & lencana', true, true],
  ['Sesi latihan dengan timer & tips', true, true],
  ['Progres mingguan', true, true],
  ['Streak Freeze', '1x/bulan', 'Tanpa batas'],
  ['Program latihan personal 4 minggu', false, true],
  ['Tantangan personal sesuai tujuan', false, true],
  ['Statistik bulanan & tahunan', false, true],
  ['Coach Ganesva personal', false, true],
  ['Avatar & hadiah eksklusif', false, true],
  ['Bebas iklan', false, true],
];

const BADGES = [
  { id: 'first', name: 'Langkah Pertama', icon: 'star', how: 'Selesaikan latihan pertamamu' },
  { id: 'squat', name: 'Raja Squat', icon: 'bolt', how: 'Selesaikan Squat Quest' },
  { id: 'morning', name: 'Pagi Ceria', icon: 'flame', how: 'Latihan sebelum jam 10 pagi' },
  { id: 'push100', name: '100 Push-up', icon: 'dumbbell', how: 'Kumpulkan 100 push-up' },
  { id: 'comeback', name: 'Bangkit Lagi', icon: 'rocket', how: 'Kembali latihan setelah jeda 3+ hari' },
  { id: 'perfect', name: 'Hari Sempurna', icon: 'check', how: 'Selesaikan semua tantangan harian' },
  { id: 'streak7', name: 'Streak 7 Hari', icon: 'flame', how: 'Latihan 7 hari berturut-turut' },
  { id: 'lvl6', name: 'Ksatria Besi', icon: 'shield', how: 'Capai Level 6' },
  { id: 'lvl10', name: 'Level 10', icon: 'trophy', how: 'Capai Level 10' },
];

const REWARDS = [
  { id: 'theme', name: 'Tema Chrome Neon', need: 300, icon: 'gift' },
  { id: 'avatar', name: 'Avatar Ksatria Besi', need: 500, icon: 'user', pro: true },
  { id: 'music', name: 'Playlist Latihan Epik', need: 2000, icon: 'music', pro: true },
];

const GOALS = [
  { id: 'rutin', label: 'Kembali rutin ke gym', desc: 'Mulai pelan, fokus konsistensi' },
  { id: 'turun', label: 'Menurunkan berat badan', desc: 'Kardio + beban ringan' },
  { id: 'otot', label: 'Menambah massa otot', desc: 'Beban progresif' },
  { id: 'bugar', label: 'Tetap bugar & sehat', desc: 'Latihan seimbang' },
];

const COACH_TIPS = [
  'Target kecil yang konsisten lebih kuat daripada target besar yang cuma sekali. Cukup 20 menit hari ini.',
  'Jadwal berubah? Tidak apa-apa. Geser latihanmu ke hari lain, streak-mu tetap aman dengan Streak Freeze.',
  'Tidur cukup 7–8 jam bikin ototmu pulih lebih cepat dan semangat latihan lebih stabil.',
  'Sudah lama tidak latihan? Mulai dari Comeback Ringan. Kembali itu juga sebuah pencapaian.',
  'Ajak teman jadi gym buddy. Orang yang latihan bersama cenderung lebih jarang bolos.',
  'Catat setiap latihan, sekecil apa pun. Progres yang terlihat bikin kamu ingin lanjut.',
];
// Tips personal (Premium) berdasarkan tujuan pengguna
const COACH_PRO = {
  rutin: 'Minggu ini fokusmu konsistensi: 3 sesi pendek lebih baik dari 1 sesi panjang. Jadwal terbaikmu: Senin, Rabu, Sabtu.',
  turun: 'Defisit kalori kecil tapi rutin. Tambahkan 10 menit kardio setelah latihan beban di 3 sesi minggu ini.',
  otot: 'Volume latihanmu naik 12% dari minggu lalu. Pastikan protein cukup dan tidur 8 jam supaya otot tumbuh.',
  bugar: 'Kombinasikan 2 sesi beban dan 1 sesi kardio minggu ini supaya tubuh tetap seimbang dan bugar.',
};

/* ---------------- Utilitas tanggal ---------------- */
const DAY = 86400000;
const today = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
const keyOf = d => { const x = new Date(d); return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}-${String(x.getDate()).padStart(2, '0')}`; };
const parseKey = k => { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d); };
const daysAgo = n => keyOf(new Date(today().getTime() - n * DAY));
const daysBetween = (a, b) => Math.round((parseKey(b) - parseKey(a)) / DAY);
const HARI = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];
const HARI_PANJANG = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
const BULAN = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
const fmt = n => n.toLocaleString('id-ID');
const weekStart = () => { const t = today(); const off = (t.getDay() + 6) % 7; return new Date(t.getTime() - off * DAY); };

/* ---------------- State ---------------- */
function seedHistory(shift = 0) {
  // Riwayat contoh supaya grafik tidak kosong saat dicoba
  const items = [
    [1, 'Squat & Plank', 45, 90], [3, 'Full body', 60, 120], [5, 'Upper body', 50, 100], [6, 'Kardio ringan', 35, 60],
    [8, 'Leg day', 55, 110], [10, 'Full body', 60, 120], [13, 'Upper body', 45, 90], [15, 'Kardio ringan', 30, 50],
    [17, 'Squat Quest', 45, 150], [20, 'Full body', 60, 120], [24, 'Leg day', 50, 100], [27, 'Upper body', 40, 80],
    [31, 'Full body', 55, 110], [34, 'Kardio ringan', 30, 50], [38, 'Squat Quest', 45, 150], [41, 'Upper body', 45, 90],
    [45, 'Full body', 60, 120], [52, 'Leg day', 50, 100],
  ];
  return items.map(([d, name, min, xp]) => ({ date: daysAgo(d + shift), name, min, xp }));
}

function freshState() {
  return {
    onboarded: false, name: '', goal: 'rutin', target: '3x', time: 'pagi', lastGym: 'rutin',
    xp: 1250, streak: 6, freeze: 1, lastWorkout: daysAgo(1),
    premium: false, plan: null,
    history: seedHistory(0),
    challenges: { [keyOf(today())]: ['warmup', 'pushup'] },
    bonusClaimed: {},
    badges: ['first', 'squat', 'morning', 'push100'],
    rewards: [], tipIndex: 0, reminder: true,
  };
}

let S = load();
function load() { try { return { ...freshState(), ...(JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}) }; } catch { return freshState(); } }
const isPro = () => !!S.premium;
const proChip = () => `<span class="pro">PRO</span>`;
function save() { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(S)); } catch { /* mode privat: abaikan */ } }

const levelOf = xp => { let i = 0; LEVELS.forEach((l, idx) => { if (xp >= l.min) i = idx; }); return i + 1; };
const levelInfo = xp => {
  const lv = levelOf(xp), cur = LEVELS[lv - 1], next = LEVELS[lv];
  return { lv, name: cur.name, min: cur.min, next: next ? next.min : cur.min, pct: next ? Math.round((xp - cur.min) / (next.min - cur.min) * 100) : 100 };
};
const sinceLast = () => S.lastWorkout ? daysBetween(S.lastWorkout, keyOf(today())) : 99;
const isComeback = () => sinceLast() >= 3;

/* ---------------- Navigasi ---------------- */
const app = document.getElementById('app');
const tabbar = document.getElementById('tabbar');
const modal = document.getElementById('modal');
let route = S.onboarded ? 'beranda' : 'onboarding';
let ui = { day: keyOf(today()), tab: 'minggu', setup: { step: 1 }, session: null, justFinished: null, newBadges: [], plan: 'bulanan', back: 'beranda' };
function openPremium() { ui.back = route; go('premium'); }

function go(r) {
  if (route === 'lencana' && r !== 'lencana') ui.justFinished = null;
  route = r;
  if (session.timer) { clearInterval(session.timer); session.timer = null; }
  render();
  window.scrollTo(0, 0);
}

function render() {
  const views = { onboarding: vOnboarding, setup: vSetup, beranda: vBeranda, tantangan: vTantangan, sesi: vSesi, lencana: vLencana, progres: vProgres, premium: vPremium };
  app.innerHTML = views[route]();
  const main = ['beranda', 'tantangan', 'progres', 'lencana'];
  tabbar.classList.toggle('hidden', !main.includes(route));
  tabbar.innerHTML = [['beranda', 'Beranda', 'home'], ['tantangan', 'Tantangan', 'trophy'], ['progres', 'Progres', 'chart'], ['lencana', 'Lencana', 'star']]
    .map(([r, l, ic]) => `<button class="${route === r ? 'on' : ''}" onclick="go('${r}')" aria-label="${l}">${I[ic](22)}${l}</button>`).join('');
}

function toast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg; t.classList.add('show');
  clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove('show'), 2400);
}
function openModal(html) { modal.innerHTML = `<div class="sheet">${html}</div>`; modal.classList.remove('hidden'); }
function closeModal() { modal.classList.add('hidden'); modal.innerHTML = ''; }
modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });

/* ---------------- XP, level, lencana ---------------- */
function addXP(n) {
  const before = levelOf(S.xp);
  S.xp += n;
  const after = levelOf(S.xp);
  if (after >= 6) unlock('lvl6');
  if (after >= 10) unlock('lvl10');
  save();
  return after > before ? after : 0;
}
function unlock(id) {
  if (S.badges.includes(id)) return false;
  S.badges.push(id); ui.newBadges.push(id); save();
  return true;
}
function showLevelUp(lv) {
  openModal(`<div class="levelup">
    <p class="eyebrow">Naik level</p>
    <div class="big"><small>LEVEL</small><b>${lv}</b></div>
    <h3>Selamat, kamu jadi ${LEVELS[lv - 1].name}!</h3>
    <p>Konsistensimu terbayar. Pertahankan ritmenya.</p>
    <button class="btn-pill" onclick="closeModal()">Lanjut <span class="arrow">${I.arrow(20)}</span></button></div>`);
}

/* =========================================================
   LAYAR 1 – ONBOARDING
   ========================================================= */
function vOnboarding() {
  return `<section class="onb">
    <div class="brand"><div class="brand-logo">G</div><div><b>GANESVA</b><small>GAMIFIED FITNESS</small></div></div>
    <img class="hero" src="assets/hero.png" alt="Ilustrasi atlet dengan dumbel dan barbel">
    <h1>LEBIH KUAT<br>SETIAP HARI,<br><span class="fade">NAIK LEVEL<br>SETIAP LATIHAN.</span></h1>
    <p>Latihan gym jadi petualangan: kumpulkan XP, selesaikan tantangan harian, dan buka hadiah.</p>
    <button class="btn-pill" onclick="ui.setup={step:1};go('setup')">Mulai Sekarang <span class="arrow">${I.arrow(20)}</span></button>
    <button class="login" onclick="quickLogin()">Sudah punya akun? <u>Masuk</u></button>
  </section>`;
}
function quickLogin() {
  S.onboarded = true; if (!S.name) S.name = 'Umar'; save(); go('beranda');
  toast('Masuk dengan akun demo');
}

/* =========================================================
   LAYAR TAMBAHAN – SETUP (nama, tujuan, jadwal, riwayat gym)
   ========================================================= */
function vSetup() {
  const st = ui.setup.step;
  const steps = `<div class="steps">${[1, 2, 3].map(i => `<span class="${i <= st ? 'on' : ''}"></span>`).join('')}</div>`;
  const back = `<button class="icon-btn" onclick="${st === 1 ? "go('onboarding')" : 'setupStep(-1)'}" aria-label="Kembali">${I.back(20)}</button>`;
  let body = '';
  if (st === 1) {
    body = `<p class="eyebrow">Langkah 1 dari 3</p>
      <h1 class="title chrome" style="margin-top:8px">Kenalan dulu, yuk</h1>
      <p class="subtitle">Ganesva akan menyusun tantangan sesuai dirimu.</p>
      <div class="field"><label for="nm">Nama panggilan</label>
        <input id="nm" class="input" placeholder="Contoh: Umar" value="${S.name}" oninput="S.name=this.value.trim();save()"></div>
      <div class="field"><label>Kapan terakhir kamu rutin ke gym?</label>
        <div class="options">${opt('lastGym', 'rutin', 'Masih rutin sampai sekarang', 'Mau lebih konsisten')}
        ${opt('lastGym', 'bulan', '1–4 minggu lalu', 'Mulai bolong-bolong')}
        ${opt('lastGym', 'lama', 'Lebih dari sebulan lalu', 'Ingin mulai lagi dari awal')}</div></div>`;
  } else if (st === 2) {
    body = `<p class="eyebrow">Langkah 2 dari 3</p>
      <h1 class="title chrome" style="margin-top:8px">Apa misi kebugaranmu?</h1>
      <p class="subtitle">Bisa diubah kapan saja.</p>
      <div class="field"><div class="options">${GOALS.map(g => opt('goal', g.id, g.label, g.desc)).join('')}</div></div>`;
  } else {
    body = `<p class="eyebrow">Langkah 3 dari 3</p>
      <h1 class="title chrome" style="margin-top:8px">Atur jadwal fleksibel</h1>
      <p class="subtitle">Jadwal sering berubah? Pilih "Fleksibel", hari latihan bisa digeser tanpa memutus streak.</p>
      <div class="field"><label>Target latihan per minggu</label>
        <div class="options cols-4">${['2x', '3x', '4x', 'Fleksibel'].map(v => optC('target', v, v)).join('')}</div></div>
      <div class="field"><label>Waktu favorit latihan</label>
        <div class="options cols-3">${[['pagi', 'Pagi'], ['sore', 'Sore'], ['malam', 'Malam']].map(([v, l]) => optC('time', v, l)).join('')}</div></div>
      <div class="card" style="margin-top:22px"><div class="row"><div class="icon-box">${I.bell(20)}</div>
        <div class="grow"><b>Pengingat latihan</b><small>Dikirim di waktu favoritmu</small></div></div></div>`;
  }
  return `<section class="screen no-nav">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:18px">${back}<span class="muted" style="font-size:14px">Setup profil</span><span style="width:44px"></span></div>
    ${steps}${body}
    <div style="margin-top:28px"><button class="btn-pill" onclick="setupStep(1)">${st < 3 ? 'Lanjut' : 'Mulai Petualangan'} <span class="arrow">${I.arrow(20)}</span></button></div>
  </section>`;
}
function opt(field, val, title, desc) {
  return `<button class="opt ${S[field] === val ? 'on' : ''}" onclick="S.${field}='${val}';save();render()"><b>${title}</b><small>${desc}</small></button>`;
}
function optC(field, val, label) {
  return `<button class="opt center ${S[field] === val ? 'on' : ''}" onclick="S.${field}='${val}';save();render()">${label}</button>`;
}
function setupStep(d) {
  if (d > 0 && ui.setup.step === 1 && !S.name) { toast('Isi nama panggilan dulu ya'); return; }
  if (d > 0 && ui.setup.step === 3) return finishSetup();
  ui.setup.step += d; render(); window.scrollTo(0, 0);
}
function finishSetup() {
  // Pengguna yang sudah lama berhenti masuk "Mode Comeback":
  // riwayat lamanya tetap ada, tetapi streak mulai dari 0.
  if (S.lastGym !== 'rutin') {
    const gap = S.lastGym === 'lama' ? 35 : 14;
    S.history = seedHistory(gap);
    S.lastWorkout = daysAgo(gap + 1);
    S.streak = 0;
    S.challenges = {};
  }
  S.onboarded = true; save();
  go('beranda');
  toast(`Selamat datang, ${S.name}!`);
}

/* =========================================================
   LAYAR 2 – BERANDA
   ========================================================= */
function greeting() { const h = new Date().getHours(); return h < 11 ? 'Selamat pagi' : h < 15 ? 'Selamat siang' : h < 18 ? 'Selamat sore' : 'Selamat malam'; }
function spark(points) {
  const max = Math.max(...points), min = Math.min(...points);
  const pts = points.map((v, i) => `${(i / (points.length - 1)) * 100},${22 - ((v - min) / (max - min || 1)) * 18}`).join(' ');
  return `<svg class="spark" viewBox="0 0 100 24" preserveAspectRatio="none"><polyline points="${pts}" fill="none" stroke="#DADADA" stroke-width="2" vector-effect="non-scaling-stroke"/></svg>`;
}
function weekWorkouts() { const ws = keyOf(weekStart()); return S.history.filter(h => h.date >= ws).length; }
function targetPct() {
  const tgt = { '2x': 2, '3x': 3, '4x': 4, 'Fleksibel': 3 }[S.target] || 3;
  return Math.min(100, Math.round(weekWorkouts() / tgt * 100));
}

function vBeranda() {
  const L = levelInfo(S.xp), cb = isComeback();
  const w = WORKOUTS[cb ? 'comeback' : 'squat'];
  const todayCh = S.challenges[keyOf(today())] || [];
  const nextCh = CHALLENGES.find(c => !todayCh.includes(c.id));
  const comebackCard = cb ? `
    <div class="card comeback" style="margin-top:20px">
      <p class="eyebrow">Mode Comeback</p>
      <h3 style="font-size:21px;margin:8px 0 6px">Senang kamu kembali, ${S.name || 'teman'}!</h3>
      <p class="muted" style="font-size:14px;line-height:1.5">Sudah ${sinceLast()} hari sejak latihan terakhir, dan itu bukan kegagalan. Mulai lagi dengan sesi 20 menit dan dapatkan <b style="color:#fff">+50 XP bonus comeback</b>.</p>
    </div>` : '';
  return `<section class="screen">
    <div class="top">
      <div class="avatar">${(S.name || 'U')[0].toUpperCase()}</div>
      <div class="hello"><small>${greeting()}</small><b>${S.name || 'Umar'} ${isPro() ? proChip() : ''}</b></div>
      <button class="icon-btn bell" onclick="showReminders()" aria-label="Pengingat">${I.bell(20)}${S.reminder ? '<span class="dot"></span>' : ''}</button>
    </div>
    <label class="search">${I.search(20)}<input placeholder="Cari latihan, tantangan..." onkeydown="if(event.key==='Enter')toast('Pencarian hadir di versi berikutnya')">${I.filter(20)}</label>
    ${comebackCard}
    <div class="section-head"><h2>Rencana hari ini</h2><button class="link" onclick="go('tantangan')">Lihat semua</button></div>
    <div class="card plan">
      <p class="muted" style="display:flex;gap:8px;align-items:center">${I.dumbbell(18)} ${w.tag}</p>
      <h3 class="chrome">${w.name}</h3>
      <p class="meta">${I.clock(18)} ${w.min} menit • ${w.level} • +${w.xp} XP</p>
      <button class="btn-start" onclick="startSession('${w.id}')">Mulai Latihan <span class="play">${I.play(18)}</span></button>
      <img class="art" src="assets/dumbbell.png" alt="">
    </div>
    <div class="card" style="margin-top:14px">
      <p class="eyebrow">Level ${L.lv}</p>
      <div class="level-row"><b>${L.name}</b><span class="muted" style="font-size:14px">${fmt(S.xp)} / ${fmt(L.next)} XP</span></div>
      <div class="bar"><span style="width:${L.pct}%"></span></div>
    </div>
    ${isPro() ? '' : `<button class="card upsell" onclick="openPremium()">
      <div><p class="eyebrow">Ganesva Premium</p><b>Program personal, bebas iklan, statistik lengkap</b><small>Mulai Rp30.000/bulan · coba gratis 7 hari</small></div>
      <span class="arrow-sm">${I.arrow(18)}</span></button>`}
    <div class="section-head"><h2>Program personal ${proChip()}</h2>${isPro() ? '<span class="link">Minggu 1 dari 4</span>' : ''}</div>
    ${isPro() ? `<div class="card"><div class="row">
        <div class="icon-box">${I.rocket(20)}</div>
        <div class="grow"><b>${WORKOUTS.program.name}</b><small>${WORKOUTS.program.group} · ${WORKOUTS.program.min} menit · +${WORKOUTS.program.xp} XP</small></div>
        <button class="btn-sm" onclick="startSession('program')">Mulai</button></div>
        <div class="bar" style="margin-top:16px"><span style="width:20%"></span></div></div>`
      : `<button class="card locked-card" onclick="openPremium()"><div class="row">
        <div class="icon-box">${I.lock(20)}</div>
        <div class="grow"><b>Program 4 Minggu sesuai tujuanmu</b><small>Disusun personal trainer, beban menyesuaikan progresmu</small></div></div></button>`}
    <div class="section-head"><h2>Ringkasan aktivitas</h2><button class="link" onclick="go('progres')">Lihat semua</button></div>
    <div class="stats4">
      <div class="stat"><small>Latihan</small><b>${weekWorkouts()}</b><small>minggu ini</small>${spark([2, 4, 3, 5, 4, 6, 7])}</div>
      <div class="stat"><small>XP</small><b>${S.xp >= 10000 ? Math.round(S.xp / 1000) + 'K' : fmt(S.xp)}</b><small>total</small>${spark([1, 3, 2, 4, 5, 5, 7])}</div>
      <div class="stat"><small>Streak</small><b>${S.streak}</b><small>hari</small>${spark([1, 2, 3, 4, 5, 6, 7])}</div>
      <div class="stat"><small>Target</small><b>${targetPct()}%</b><small>tercapai</small>
        <svg viewBox="0 0 36 36" style="width:34px;height:34px;margin:6px 0 0 auto;display:block;transform:rotate(-90deg)"><circle cx="18" cy="18" r="14" fill="none" stroke="#2A2A2A" stroke-width="5"/><circle cx="18" cy="18" r="14" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-dasharray="${targetPct() * 0.88} 88"/></svg></div>
    </div>
    <div class="card coach" style="margin-top:14px">
      <div class="icon-box">${I.chat(20)}</div>
      <div style="flex:1"><b style="display:block;margin-bottom:4px">Coach Ganesva ${isPro() ? proChip() : ''}</b><p>${isPro() && S.tipIndex % 2 === 0 ? COACH_PRO[S.goal || 'rutin'] : COACH_TIPS[S.tipIndex % COACH_TIPS.length]}</p>
        <button class="link" style="margin-top:8px" onclick="S.tipIndex++;save();render()">Tips lain →</button></div>
    </div>
    ${nextCh ? `<div class="card" style="margin-top:12px"><div class="row">
      <div style="color:var(--muted)">${I.trophy(22)}</div>
      <div class="grow"><b>${nextCh.name}</b><small>Tantangan harian · +${nextCh.xp} XP</small></div>
      <button class="btn-sm" onclick="askChallenge('${nextCh.id}')">Ikut</button></div></div>` : ''}
    ${isPro() ? '' : `<div class="card ad"><span class="ad-tag">Iklan</span>
      <div class="row"><div class="icon-box">${I.gift(20)}</div>
      <div class="grow"><b>[Contoh iklan] Minuman isotonik</b><small>Segarkan tubuh setelah latihan. Diskon 20% hari ini.</small></div></div>
      <button class="link" style="margin-top:10px" onclick="openPremium()">Hapus iklan dengan Premium →</button></div>`}
  </section>`;
}
function showReminders() {
  const jam = { pagi: '07.00', sore: '16.30', malam: '19.30' }[S.time];
  openModal(`<h3>Pengingat latihan</h3>
    <p>Ganesva mengingatkanmu setiap hari pukul <b style="color:#fff">${jam}</b> sesuai waktu favoritmu, plus pesan semangat saat streak hampir putus.</p>
    <div class="actions">
      <button class="btn-pill" onclick="S.reminder=!S.reminder;save();closeModal();render();toast(S.reminder?'Pengingat dinyalakan':'Pengingat dimatikan')">${S.reminder ? 'Matikan pengingat' : 'Nyalakan pengingat'} <span class="arrow">${I.bell(18)}</span></button>
      <button class="btn-sm ghost" style="height:48px" onclick="closeModal()">Tutup</button>
    </div>`);
}

/* =========================================================
   LAYAR 3 – TANTANGAN HARIAN
   ========================================================= */
function vTantangan() {
  const ws = weekStart();
  const days = [...Array(7)].map((_, i) => new Date(ws.getTime() + i * DAY));
  const sel = ui.day, isToday = sel === keyOf(today());
  const done = S.challenges[sel] || [];
  const list = isPro() ? [...CHALLENGES, personalChallenge()] : CHALLENGES;
  const got = list.filter(c => done.includes(c.id)).reduce((a, c) => a + c.xp, 0);
  const total = list.reduce((a, c) => a + c.xp, 0);
  const nDone = list.filter(c => done.includes(c.id)).length;
  const future = parseKey(sel) > today();
  return `<section class="screen">
    <h1 class="title chrome">Tantangan</h1>
    <p class="subtitle">Selesaikan untuk dapat XP &amp; hadiah</p>
    <div class="week">${days.map(d => {
      const k = keyOf(d), has = (S.challenges[k] || []).length > 0;
      return `<button class="${k === sel ? 'on' : ''} ${has ? 'has' : ''}" onclick="ui.day='${k}';render()"><small>${HARI[d.getDay()]}</small><b>${d.getDate()}</b></button>`;
    }).join('')}</div>
    <div class="card">
      <div style="display:flex;justify-content:space-between;margin-bottom:14px"><b>${nDone} dari ${list.length} selesai</b><span class="muted" style="font-size:14px">+${got} / ${total} XP</span></div>
      <div class="bar"><span style="width:${nDone / list.length * 100}%"></span></div>
    </div>
    <div style="margin-top:12px">${list.map(c => {
      const d = done.includes(c.id);
      const btn = d ? `<span class="btn-sm ghost" style="display:inline-flex;align-items:center;gap:4px">${I.check(16)} Selesai</span>`
        : isToday ? `<button class="btn-sm" onclick="askChallenge('${c.id}')">Mulai</button>`
          : `<span class="btn-sm ghost" style="display:inline-flex;align-items:center">${future ? 'Nanti' : 'Terlewat'}</span>`;
      return `<div class="card ch ${d ? 'done' : ''}"><div class="icon-box">${I[c.icon](20)}</div>
        <div class="grow row" style="gap:0"><div class="grow"><b>${c.name} ${c.pro ? proChip() : ''}</b><small>${c.desc} · +${c.xp} XP</small></div></div>${btn}</div>`;
    }).join('')}
    ${isPro() ? '' : `<button class="card ch locked-card" onclick="openPremium()"><div class="icon-box">${I.lock(20)}</div>
      <div class="grow" style="text-align:left"><b>Tantangan personal ${proChip()}</b><small class="muted" style="display:block">Disesuaikan tujuanmu · +80 XP</small></div></button>`}</div>
    <div class="card bonus" style="margin-top:12px">
      <p class="eyebrow" style="display:flex;gap:8px;align-items:center">${I.gift(18)} Bonus harian</p>
      <p>Selesaikan semua tantangan, dapatkan +${DAILY_BONUS} XP &amp; peti hadiah</p>
      <img class="art" src="assets/barbell.png" alt="">
    </div>
    ${isToday ? `<div class="card" style="margin-top:12px"><div class="row">
      <div class="icon-box">${I.snow(20)}</div>
      <div class="grow"><b>Hari ini sibuk?</b><small>Pakai Streak Freeze, streak-mu tetap aman (${isPro() ? 'tanpa batas · Premium' : `sisa ${S.freeze} bulan ini`})</small></div>
      ${!isPro() && S.freeze < 1 ? `<button class="btn-sm" onclick="openPremium()">${proChip()}</button>`
        : `<button class="btn-sm" ${S.lastWorkout === keyOf(today()) ? 'disabled' : ''} onclick="useFreeze()">Pakai</button>`}</div></div>` : ''}
  </section>`;
}
const findCh = id => id === 'personal' ? personalChallenge() : CHALLENGES.find(x => x.id === id);
function askChallenge(id) {
  const c = findCh(id);
  openModal(`<h3>${c.name}</h3>
    <p>${c.desc}. Kerjakan sekarang, lalu tandai selesai untuk mendapat <b style="color:#fff">+${c.xp} XP</b>.</p>
    <div class="actions">
      <button class="btn-pill" onclick="completeChallenge('${id}')">Tandai Selesai <span class="arrow">${I.check(20)}</span></button>
      <button class="btn-sm ghost" style="height:48px" onclick="closeModal()">Nanti dulu</button>
    </div>`);
}
function completeChallenge(id) {
  const k = keyOf(today());
  S.challenges[k] = S.challenges[k] || [];
  if (S.challenges[k].includes(id)) return closeModal();
  S.challenges[k].push(id);
  const c = findCh(id);
  let lv = addXP(c.xp);
  let msg = `+${c.xp} XP! ${c.name} selesai`;
  if (CHALLENGES.every(x => S.challenges[k].includes(x.id)) && !S.bonusClaimed[k]) {
    S.bonusClaimed[k] = true;
    lv = addXP(DAILY_BONUS) || lv;
    unlock('perfect');
    msg = `Semua tantangan selesai! +${DAILY_BONUS} XP bonus & lencana Hari Sempurna`;
  }
  save(); closeModal(); ui.day = k; render(); toast(msg);
  if (lv) setTimeout(() => showLevelUp(lv), 500);
}
function useFreeze() {
  if (!isPro()) S.freeze--;
  S.lastWorkout = keyOf(today()); save(); render();
  toast('Streak Freeze dipakai, streak-mu aman hari ini');
}

/* =========================================================
   LAYAR 4 – SESI LATIHAN (timer istirahat sungguhan)
   ========================================================= */
const session = { timer: null };
function startSession(id) {
  if (WORKOUTS[id].pro && !isPro()) return openPremium();
  ui.session = { w: id, set: 1, resting: false, left: WORKOUTS[id].rest, tip: 0 };
  go('sesi');
}
function vSesi() {
  const s = ui.session, w = WORKOUTS[s.w];
  const allDone = s.set > w.sets;
  const C = 2 * Math.PI * 100, frac = s.resting ? s.left / w.rest : 1;
  const mm = String(Math.floor(s.left / 60)).padStart(2, '0'), ss = String(s.left % 60).padStart(2, '0');
  const label = allDone ? 'Selesaikan Latihan' : s.resting ? 'Lewati Istirahat' : `Selesai Set ${s.set}`;
  const sets = [...Array(w.sets)].map((_, i) => {
    const n = i + 1, st = n < s.set ? 'done' : n === s.set ? 'now' : '';
    const t = n < s.set ? 'Selesai' : n === s.set ? (s.resting ? 'Istirahat' : 'Sekarang') : 'Berikutnya';
    return `<div class="set ${st}"><b>Set ${n}</b><small>${t}</small></div>`;
  }).join('');
  return `<section class="screen no-nav">
    <div class="sesi-head">
      <button class="icon-btn" onclick="confirmQuit()" aria-label="Kembali">${I.back(20)}</button>
      <b>Detail Latihan</b>
      <button class="icon-btn" onclick="ui.session.tip++;render()" aria-label="Tips lain">${I.more(20)}</button>
    </div>
    <div class="sesi-title">
      <h1 class="title chrome">${w.name}</h1>
      <p class="subtitle">${w.group} · ${allDone ? 'Semua set selesai' : `Set ${s.set} dari ${w.sets}`}</p>
      <span class="chip" style="margin-top:12px">${I.chart(16)} ${w.level}</span>
      <img class="art" src="assets/barbell.png" alt="">
    </div>
    <div class="card sesi-stats">
      <div><span class="muted">${I.clock(22)}</span><b>${w.min}</b><small>Menit</small></div>
      <div><span class="muted">${I.flame(22)}</span><b>${w.kcal}</b><small>Kalori</small></div>
      <div><span class="muted">${I.bolt(22)}</span><b>+${w.xp}</b><small>XP</small></div>
      <div><span class="muted">${I.target(22)}</span><b>${w.reps}</b><small>Repetisi</small></div>
    </div>
    <div class="ring-wrap">
      <svg viewBox="0 0 220 220"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#777"/></linearGradient></defs>
        <circle cx="110" cy="110" r="100" fill="none" stroke="#222" stroke-width="14"/>
        <circle cx="110" cy="110" r="100" fill="none" stroke="url(#g)" stroke-width="14" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${C * (1 - frac)}" style="transition:stroke-dashoffset 1s linear"/></svg>
      <div class="center">${allDone ? `<b>${I.check(56)}</b><small>Latihan tuntas</small>` : `<b>${mm}:${ss}</b><small>${s.resting ? 'Waktu istirahat' : `Lakukan ${w.reps} repetisi`}</small>`}</div>
    </div>
    <div class="sets">${sets}</div>
    <button class="btn-pill" onclick="sessionAction()">${label} <span class="arrow">${I.arrow(20)}</span></button>
    <p class="tip">${I.shield(18)} ${w.tips[s.tip % w.tips.length]}</p>
  </section>`;
}
function sessionAction() {
  const s = ui.session, w = WORKOUTS[s.w];
  if (s.set > w.sets) return finishWorkout();
  if (s.resting) { endRest(); return; }
  // selesai satu set → mulai istirahat (kecuali set terakhir)
  if (s.set === w.sets) { s.set++; render(); return; }
  s.resting = true; s.left = w.rest; render();
  session.timer = setInterval(() => {
    s.left--;
    if (s.left <= 0) { endRest(); if (navigator.vibrate) navigator.vibrate(200); toast('Istirahat selesai, lanjut set berikutnya!'); }
    else render();
  }, 1000);
}
function endRest() {
  const s = ui.session;
  clearInterval(session.timer); session.timer = null;
  s.resting = false; s.left = WORKOUTS[s.w].rest; s.set++; s.tip++; render();
}
function confirmQuit() {
  openModal(`<h3>Keluar dari latihan?</h3><p>Progres set di sesi ini belum tersimpan.</p>
    <div class="actions"><button class="btn-pill" onclick="closeModal()">Lanjut latihan <span class="arrow">${I.play(18)}</span></button>
    <button class="btn-sm ghost" style="height:48px" onclick="closeModal();go('beranda')">Keluar</button></div>`);
}
function finishWorkout() {
  const w = WORKOUTS[ui.session.w], k = keyOf(today());
  const comeback = isComeback();
  // streak
  if (S.lastWorkout !== k) S.streak = sinceLast() === 1 ? S.streak + 1 : 1;
  S.lastWorkout = k;
  S.history.unshift({ date: k, name: w.name, min: w.min, xp: w.xp });
  let gained = w.xp;
  unlock('first');
  if (w.id === 'squat') unlock('squat');
  if (new Date().getHours() < 10) unlock('morning');
  if (comeback) { gained += 50; unlock('comeback'); }
  if (S.streak >= 7) unlock('streak7');
  const lv = addXP(gained);
  ui.justFinished = { xp: gained, comeback, name: w.name };
  save(); go('lencana');
  if (lv) setTimeout(() => showLevelUp(lv), 700);
}

/* =========================================================
   LAYAR 5 – LENCANA & HADIAH
   ========================================================= */
function vLencana() {
  const L = levelInfo(S.xp), jf = ui.justFinished;
  const head = jf ? `
    <div class="card reward">
      <p class="eyebrow">Latihan selesai</p>
      <div class="xp chrome">+${jf.xp} XP</div>
      <p>${jf.comeback ? 'Termasuk +50 XP bonus comeback. Selamat datang kembali!' : L.lv < LEVELS.length ? `Kamu makin dekat ke Level ${L.lv + 1}. Pertahankan streak-mu!` : 'Kamu sudah di level tertinggi!'}</p>
      <img class="art" src="assets/figure.png" alt="">
    </div>` : `
    <h1 class="title chrome">Lencana</h1><p class="subtitle">Koleksi pencapaian &amp; hadiahmu</p>
    <div class="card reward" style="margin-top:20px">
      <p class="eyebrow">Level ${L.lv} · ${L.name}</p>
      <div class="xp chrome">${fmt(S.xp)} XP</div>
      <p>${L.lv < LEVELS.length ? `${fmt(L.next - S.xp)} XP lagi menuju Level ${L.lv + 1}.` : 'Level tertinggi tercapai!'}</p>
      <img class="art" src="assets/figure.png" alt="">
    </div>`;
  const nb = ui.newBadges; ui.newBadges = [];
  const html = `<section class="screen">${head}
    <div class="section-head"><h2>Lencana kamu</h2><span class="muted">${S.badges.length} / ${BADGES.length}</span></div>
    <div class="badges">${BADGES.map(b => {
      const on = S.badges.includes(b.id);
      return `<button class="badge ${on ? '' : 'locked'} ${nb.includes(b.id) ? 'new' : ''}" onclick="badgeInfo('${b.id}')">
        <div class="medal">${on ? I[b.icon](24) : I.lock(22)}</div><span>${b.name}</span></button>`;
    }).join('')}</div>
    <div class="section-head"><h2>Hadiah virtual</h2></div>
    ${REWARDS.map(r => {
      const own = S.rewards.includes(r.id), can = S.xp >= r.need, locked = r.pro && !isPro();
      return `<div class="card"><div class="row"><div class="icon-box">${I[r.icon](20)}</div>
        <div class="grow"><b>${r.name} ${r.pro ? proChip() : ''}</b><small>${own ? 'Sudah dimiliki' : locked ? 'Khusus pengguna Premium' : `Butuh ${fmt(r.need)} XP`}</small></div>
        ${own ? `<span class="btn-sm ghost" style="display:inline-flex;align-items:center">Dipakai</span>`
          : locked ? `<button class="btn-sm" onclick="openPremium()">${I.lock(14)} Buka</button>`
          : `<button class="btn-sm" ${can ? '' : 'disabled'} onclick="claimReward('${r.id}')">${can ? 'Tukar' : 'Terkunci'}</button>`}</div></div>`;
    }).join('')}
    <div style="margin-top:16px"><button class="btn-pill dark" onclick="ui.justFinished=null;go('progres')">Lihat Progres <span class="arrow">${I.arrow(20)}</span></button></div>
  </section>`;
  if (nb.length) setTimeout(() => toast(`Lencana baru: ${nb.map(id => BADGES.find(b => b.id === id).name).join(', ')}`), 400);
  return html;
}
function badgeInfo(id) {
  const b = BADGES.find(x => x.id === id), on = S.badges.includes(id);
  openModal(`<div class="levelup"><div class="badge ${on ? '' : 'locked'}" style="border:none;background:none"><div class="medal" style="width:84px;height:84px">${on ? I[b.icon](36) : I.lock(30)}</div></div>
    <h3>${b.name}</h3><p>${on ? 'Sudah kamu dapatkan!' : 'Cara membuka:'} ${b.how}.</p>
    <button class="btn-pill" onclick="closeModal()">Oke <span class="arrow">${I.check(20)}</span></button></div>`);
}
function claimReward(id) {
  const r = REWARDS.find(x => x.id === id);
  S.rewards.push(id); save(); render();
  toast(`${r.name} berhasil dibuka!`);
}

/* =========================================================
   LAYAR 6 – PROGRES
   ========================================================= */
function chartData() {
  const t = today();
  if (ui.tab === 'minggu') {
    const ws = weekStart();
    return [...Array(7)].map((_, i) => {
      const d = new Date(ws.getTime() + i * DAY), k = keyOf(d);
      return { label: HARI[d.getDay()], v: S.history.filter(h => h.date === k).reduce((a, h) => a + h.min, 0), now: k === keyOf(t) };
    });
  }
  if (ui.tab === 'bulan') {
    const ws = weekStart();
    return [...Array(5)].map((_, i) => {
      const start = new Date(ws.getTime() - (4 - i) * 7 * DAY), end = new Date(start.getTime() + 7 * DAY);
      const v = S.history.filter(h => parseKey(h.date) >= start && parseKey(h.date) < end).reduce((a, h) => a + h.min, 0);
      return { label: i === 4 ? 'Ini' : `M-${4 - i}`, v, now: i === 4 };
    });
  }
  // tahun: 6 bulan terakhir (bulan lama memakai angka contoh)
  const base = [420, 510, 380, 600, 560, 0];
  return [...Array(6)].map((_, i) => {
    const m = new Date(t.getFullYear(), t.getMonth() - (5 - i), 1);
    const real = S.history.filter(h => { const d = parseKey(h.date); return d.getMonth() === m.getMonth() && d.getFullYear() === m.getFullYear(); }).reduce((a, h) => a + h.min, 0);
    return { label: BULAN[m.getMonth()], v: Math.max(real, base[i]), now: i === 5 };
  });
}
function vProgres() {
  const data = chartData(), max = Math.max(60, ...data.map(d => d.v));
  const total = data.reduce((a, d) => a + d.v, 0);
  const label = { minggu: 'minggu ini', bulan: '5 minggu terakhir', tahun: '6 bulan terakhir' }[ui.tab];
  // tren: minggu ini vs minggu lalu, atau minggu terakhir vs sebelumnya
  let nowV = 0, prevV = 0;
  if (ui.tab === 'minggu') {
    const ws = weekStart(), pws = new Date(ws.getTime() - 7 * DAY), now = today();
    const sum = (a, b) => S.history.filter(h => { const d = parseKey(h.date); return d >= a && d <= b; }).reduce((x, h) => x + h.min, 0);
    nowV = sum(ws, now); prevV = sum(pws, new Date(now.getTime() - 7 * DAY));
  } else if (ui.tab === 'bulan') { nowV = data[4].v; prevV = data[3].v; }
  const chip = ui.tab === 'tahun' ? '' : prevV ? `${nowV >= prevV ? '+' : ''}${Math.round((nowV - prevV) / prevV * 100)}%` : nowV ? 'Mulai lagi' : '';
  return `<section class="screen">
    <h1 class="title chrome">Progres</h1>
    <p class="subtitle">Konsistensi latihanmu</p>
    <div class="tabs">${['minggu', 'bulan', 'tahun'].map(t => {
      const lock = t !== 'minggu' && !isPro();
      return `<button class="${ui.tab === t ? 'on' : ''}" onclick="${lock ? 'openPremium()' : `ui.tab='${t}';render()`}">${t[0].toUpperCase() + t.slice(1)}${lock ? ` <span class="lock-mini">${I.lock(13)}</span>` : ''}</button>`;
    }).join('')}</div>
    <div class="card">
      <div class="total"><div><small class="muted">Total ${label}</small><b>${fmt(total)} menit</b></div>${chip ? `<span class="chip">${chip}</span>` : ''}</div>
      <div class="chart" role="img" aria-label="Grafik menit latihan ${label}">${data.map(d => `
        <div class="col ${d.now ? 'today' : ''}"><div class="b ${d.v ? '' : 'zero'}" style="height:${d.v ? Math.max(12, d.v / max * 130) : 8}px"></div><small>${d.label}</small></div>`).join('')}</div>
    </div>
    <div class="stats3" style="margin-top:12px">
      <div class="stat"><small>Latihan</small><b>${S.history.length}</b>${spark([1, 2, 2, 3, 4, 5])}</div>
      <div class="stat"><small>Total XP</small><b>${fmt(S.xp)}</b>${spark([1, 2, 3, 3, 4, 6])}</div>
      <div class="stat"><small>Streak</small><b>${S.streak} hari</b>${spark([1, 2, 3, 4, 5, 6])}</div>
    </div>
    <div class="section-head"><h2>Riwayat latihan</h2></div>
    ${S.history.slice(0, 4).map(h => `<div class="card"><div class="row">
      <div class="icon-box">${I[h.name.includes('Squat') ? 'bolt' : 'dumbbell'](20)}</div>
      <div class="grow"><b>${h.name}</b><small>${relDay(h.date)} · ${h.min} menit</small></div><b>+${h.xp} XP</b></div></div>`).join('')}
    <div class="section-head"><h2>Langganan</h2></div>
    <button class="card row" style="width:100%;text-align:left" onclick="openPremium()">
      <div class="icon-box">${I.star(20)}</div>
      <div class="grow"><b>${isPro() ? `Ganesva Premium ${proChip()}` : 'Ganesva Gratis'}</b><small>${isPro() ? `Paket ${PLANS[S.plan || 'bulanan'].label} · kelola langganan` : 'Upgrade untuk statistik bulanan & tahunan'}</small></div>${I.arrow(20)}</button>
    <button class="link" style="display:flex;gap:6px;align-items:center;margin:22px auto 0" onclick="resetDemo()">${I.reset(16)} Ulangi dari awal</button>
  </section>`;
}
/* =========================================================
   LAYAR TAMBAHAN – GANESVA PREMIUM
   (simulasi: tidak ada pembayaran sungguhan)
   ========================================================= */
function vPremium() {
  const cell = v => v === true ? `<span class="yes">${I.check(18)}</span>` : v === false ? `<span class="no">–</span>` : `<small>${v}</small>`;
  const plans = Object.entries(PLANS).map(([id, p]) => `
    <button class="plan-opt ${ui.plan === id ? 'on' : ''}" onclick="ui.plan='${id}';render()">
      ${id === 'tahunan' ? '<span class="save">Hemat 17%</span>' : ''}
      <b>${p.label}</b><span class="price">Rp${fmt(p.price)}<small>${p.per}</small></span><small>${p.note}</small></button>`).join('');
  return `<section class="screen no-nav">
    <div style="display:flex;justify-content:space-between;align-items:center">
      <button class="icon-btn" onclick="go(ui.back==='premium'?'beranda':ui.back)" aria-label="Kembali">${I.back(20)}</button>
      ${proChip()}<span style="width:44px"></span></div>
    <div class="prem-hero">
      <p class="eyebrow">Ganesva Premium</p>
      <h1 class="title chrome" style="font-size:34px;margin-top:8px">Latihan lebih personal, hasil lebih cepat</h1>
      <img src="assets/figure.png" alt="">
    </div>
    ${isPro() ? `<div class="card" style="margin-top:18px;text-align:center">
        <p class="eyebrow">Status langganan</p>
        <h3 style="font-size:22px;margin:8px 0 4px">Kamu pengguna Premium</h3>
        <p class="muted" style="font-size:14px">Paket ${PLANS[S.plan || 'bulanan'].label} · masa coba gratis 7 hari aktif</p></div>` : ''}
    <div class="card compare" style="margin-top:18px">
      <div class="cmp-row head"><span></span><b>Gratis</b><b>Premium</b></div>
      ${COMPARE.map(([f, a, b]) => `<div class="cmp-row"><span>${f}</span>${cell(a)}${cell(b)}</div>`).join('')}
    </div>
    ${isPro() ? `
      <button class="btn-pill" style="margin-top:20px" onclick="go('beranda')">Kembali latihan <span class="arrow">${I.arrow(20)}</span></button>
      <button class="link" style="display:block;margin:18px auto 0" onclick="cancelPremium()">Kembali ke versi Gratis (demo)</button>`
    : `<div class="plans">${plans}</div>
      <button class="btn-pill" onclick="askSubscribe()">Coba Gratis 7 Hari <span class="arrow">${I.arrow(20)}</span></button>
      <p class="muted" style="font-size:12px;text-align:center;margin-top:12px;line-height:1.5">Setelah 7 hari, Rp${fmt(PLANS[ui.plan].price)}${PLANS[ui.plan].per}. Bisa dibatalkan kapan saja.<br>Member gym mitra Ganesva mendapat Premium gratis.</p>`}
  </section>`;
}
function askSubscribe() {
  const p = PLANS[ui.plan];
  openModal(`<h3>Aktifkan Premium?</h3>
    <p>Paket ${p.label}: gratis 7 hari, lalu Rp${fmt(p.price)}${p.per}.<br><br><b style="color:#fff">Ini prototipe.</b> Tidak ada pembayaran sungguhan, Premium langsung aktif supaya kamu bisa mencoba fiturnya.</p>
    <div class="actions">
      <button class="btn-pill" onclick="subscribe()">Aktifkan sekarang <span class="arrow">${I.check(20)}</span></button>
      <button class="btn-sm ghost" style="height:48px" onclick="closeModal()">Batal</button></div>`);
}
function subscribe() {
  S.premium = true; S.plan = ui.plan; save(); closeModal(); go('beranda');
  toast('Ganesva Premium aktif! Selamat mencoba fitur PRO');
}
function cancelPremium() {
  S.premium = false; S.plan = null; ui.tab = 'minggu'; save(); render();
  toast('Kembali ke versi Gratis');
}

function relDay(k) {
  const n = daysBetween(k, keyOf(today()));
  if (n === 0) return 'Hari ini';
  if (n === 1) return 'Kemarin';
  if (n < 7) return HARI_PANJANG[parseKey(k).getDay()];
  const d = parseKey(k); return `${d.getDate()} ${BULAN[d.getMonth()]}`;
}
function resetDemo() {
  openModal(`<h3>Ulangi dari awal?</h3><p>Semua progres di perangkat ini akan dihapus dan kamu kembali ke layar pembuka.</p>
    <div class="actions"><button class="btn-pill" onclick="localStorage.removeItem(STORAGE_KEY);S=freshState();ui.justFinished=null;closeModal();go('onboarding')">Ya, ulangi <span class="arrow">${I.reset(18)}</span></button>
    <button class="btn-sm ghost" style="height:48px" onclick="closeModal()">Batal</button></div>`);
}

render();
