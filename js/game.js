const $ = s => document.querySelector(s);
const rnd = (a, b) => a + Math.random() * (b - a);
const pick = a => a[Math.floor(Math.random() * a.length)];
const clamp = v => Math.max(0, Math.min(100, v));
const rp = v => (Math.round(v * 10) / 10).toLocaleString('id-ID') + ' M';
const SAVE = 'presiden2030';
const store = {
  get() { try { return JSON.parse(localStorage.getItem(SAVE)); } catch (e) { return null; } },
  set(v) { try { v ? localStorage.setItem(SAVE, JSON.stringify(v)) : localStorage.removeItem(SAVE); } catch (e) {} },
};
let S = null, tab = 'kantor', kota = null, sel = 'p_ramah';

function baru(charId, nama) {
  const c = CHARS.find(x => x.id === charId);
  return { ...negaraBaru(), c: charId, nama: nama || c.def, turn: 1, ap: 4, jab: 0, bersih: 6, gelap: 0, emas: 0, heat: 0, sorot: 5,
    citra: 45 + (c.citra || 0), kel: 65, eko: 70, foya: 0, legit: 6, aset: [], biz: {}, off: {}, brankas: 0,
    rel: {}, flags: {}, queue: [], pending: [], jurnal: [], posts: [], edu: 0, minta: null, log: [], atasNama: false, visited: {}, ended: false };
}
const ch = () => CHARS.find(x => x.id === S.c);
const jab = () => JABATAN[S.jab];
const limitGelap = () => 60 + S.brankas * 80;
const pamer = () => S.aset.filter(a => !a.hid).reduce((t, a) => t + ASET.find(x => x.id === a.id).cost, 0);
const wajar = () => 5 + S.legit * .9;
const cuciCap = () => BISNIS.filter(b => b.k === 'cuci' && S.biz[b.id]).reduce((t, b) => t + b.cap, 0);
const who = w => w.id === 'pasangan' && ch().woman ? { ...w, n: 'Suami', img: 'f_suami' } : w;

function log(t, k = '') { S.log.unshift({ t, k, q: S.turn }); S.log.length = Math.min(S.log.length, 40); }
function toast(t) {
  const d = document.createElement('div'); d.textContent = t; $('#toast').appendChild(d);
  while ($('#toast').children.length > 3) $('#toast').firstChild.remove();
  setTimeout(() => d.remove(), 2600);
}
function rain(img, n = 10) {
  for (let i = 0; i < n; i++) {
    const e = document.createElement('img'); e.src = A(img);
    e.style.cssText = `left:${rnd(35, 60)}%;top:${rnd(45, 60)}%;--x:${rnd(-200, 200)}px;--y:${rnd(-380, -80)}px`;
    $('#fx').appendChild(e); setTimeout(() => e.remove(), 950);
  }
}
/* efek ke statistik; sifat karakter diterapkan pada kenaikan */
function apply(fx) {
  const c = ch();
  for (let [k, v] of Object.entries(fx)) {
    if (k === 'heat' && v > 0) v *= (c.heat || 1) * (S.uu.revkpk ? .65 : 1) * [1, .6, .25][S.uud.kpk] * (S.uu.rampas && S.gelap > 50 ? 1.3 : 1);
    if (k === 'sorot' && v > 0) v *= c.sorot || 1;
    if (['heat', 'sorot', 'citra', 'kel', 'eko'].includes(k)) S[k] = clamp(S[k] + v);
    if (k === 'bersih' || k === 'gelap') {
      S[k] += v;
      if (S[k] < 0) { const other = k === 'bersih' ? 'gelap' : 'bersih'; S[other] = Math.max(0, S[other] + S[k]); S[k] = 0; }
    }
  }
}
/* bayar: uang bersih dulu, sisanya uang gelap (meninggalkan jejak) */
function bayar(c) {
  if (S.bersih + S.gelap < c - 1e-9) { toast('Uang tidak cukup!'); Snd.sfx.bad(); return false; }
  const b = Math.min(S.bersih, c), g = c - b;
  S.bersih -= b; S.gelap -= g;
  if (g > 0) { apply({ heat: Math.min(8, g / 5) }); toast('Bayar pakai uang gelap: tercium sedikit...'); }
  return true;
}
function ap() { if (S.ap < 1) { toast('Agenda penuh. Akhiri triwulan dulu.'); Snd.sfx.bad(); return false; } S.ap--; return true; }

const act = {
  kantor(id) {
    const k = KANTOR.find(x => x.id === id), c = ch();
    const cost = (k.cost || 0) * (1 + S.jab);
    if (S.ap < 1) return ap();
    if (cost && !bayar(cost)) return;
    ap();
    const fx = { ...k.fx };
    if (id === 'konpers' && c.konpers) fx.sorot *= c.konpers;
    apply(fx);
    let msg = k.t;
    if (k.money) {
      const v = rnd(...k.money) * jab().mult * (c.hasil || 1);
      S.gelap += v; msg += ` +${rp(v)} gelap`; Snd.sfx.uang(); rain('gepokan');
    } else Snd.sfx.good();
    if (k.leak && Math.random() < k.leak) { apply({ sorot: 16, heat: 8 }); msg = 'Staf memotret sisa berkas. BOCOR!'; Snd.sfx.bad(); }
    log(msg, k.g === 'kotor' ? 'bad' : 'good'); toast(msg);
  },
  biz(id) {
    const b = BISNIS.find(x => x.id === id);
    if (S.biz[id]) {
      if (b.k !== 'ilegal') return;
      S.off[id] = !S.off[id]; Snd.sfx.klik(); return toast(S.off[id] ? 'Tiarap dulu.' : 'Operasi jalan lagi.');
    }
    if (!bayar(b.cost)) return;
    S.biz[id] = true; Snd.sfx.stempel(); log(`Membuka ${b.n}.`, b.k === 'legal' ? 'good' : 'bad'); toast(`${b.n} berdiri!`);
  },
  aset(id) {
    const a = ASET.find(x => x.id === id);
    const hid = S.atasNama && S.biz.nominee;
    const c = a.cost * (hid ? 1.15 : 1);
    if (!bayar(c)) return;
    S.aset.push({ id, hid }); S.foya += c * (hid ? 1 / 1.15 : 1);
    apply({ kel: a.joy, sorot: hid ? 1 : Math.min(9, a.cost / 4) });
    Snd.sfx.uang(); rain(id, 6); toast(`${a.n} dibeli${hid ? ' atas nama orang lain' : ''}!`); log(`Beli ${a.n}.`);
  },
  simpan(id) {
    if (id === 'brankas') { if (!bayar(3)) return; S.brankas++; Snd.sfx.stempel(); return toast('Brankas terpasang.'); }
    if (id === 'jual') { if (S.emas < 9.5) return toast('Emasmu belum cukup.'); const v = Math.min(10, S.emas); S.emas -= v; S.gelap += v * .95; Snd.sfx.uang(); return toast('Emas dicairkan.'); }
    if (S.gelap < 10) return toast('Perlu 10 M uang gelap.');
    S.gelap -= 10; S.emas += 9.5; Snd.sfx.uang(); rain('emas', 6); toast('Jadi emas batangan (potong 5%).');
  },
  atas() { S.atasNama = !S.atasNama; Snd.sfx.klik(); },
  kota(i) { kota = +i; Snd.sfx.klik(); },
  kunker() {
    const k = KOTA[kota];
    if (S.visited[k.n] === S.turn) return toast('Sudah ke sana triwulan ini.');
    if (S.ap < 1) return ap();
    if (k.cost && !bayar(k.cost * (1 + S.jab))) return;
    ap(); S.visited[k.n] = S.turn; apply(k.fx);
    if (k.gelap) { S.gelap += k.gelap * jab().mult; rain('amplop_suap', 6); Snd.sfx.uang(); } else Snd.sfx.good();
    log(`Kunjungan kerja ke ${k.n}.`); toast(k.d);
  },
  luar(i, mode) {
    const [img, n, c] = LUAR[i];
    if (S.ap < 1) return ap();
    if (mode === 'libur') {
      if (!bayar(c)) return;
      ap(); S.foya += c; apply({ kel: 8 + c * 1.6, sorot: 3 }); toast(`Keluarga foya-foya di ${n}!`); rain('belanja', 8); Snd.sfx.uang();
      post(pick(WHO), ['pesawat', `OTW ${n}! Liburan sultan`], img);
    } else {
      ap(); const invest = c * 12; S.kas += invest; S.foya += c * .3;
      apply({ eko: 3 + c * .4, citra: S.eko < 45 ? -3 : 2, kel: 3 }); viral('diplomasi', 3);
      if (mode === 'komisi') { const fee = c * rnd(2, 3.5); S.gelap += fee; apply({ heat: 3 + c * .6, sorot: 4 }); toast(`Investasi ${T(invest)}, komisi pribadi +${rp(fee)}`); rain('dollar', 8); Snd.sfx.uang(); }
      else { toast(`Kunjungan sukses: investasi ${T(invest)} masuk.`); Snd.sfx.good(); }
    }
    log(`Terbang ke ${n}.`);
  },
  jajan() {
    const c = 1 + S.jab * 2;
    if (S.jajan === S.turn) return toast('Jajan triwulan ini sudah dibagi.');
    if (!bayar(c)) return;
    S.jajan = S.turn; S.foya += c; apply({ kel: 14 }); Snd.sfx.uang(); rain('belanja', 6); toast('Keluarga foya-foya. Bahagia!');
  },
  rapat() {
    if (S.edu >= 3) return toast('Keluarga masih ingat pesanmu.');
    if (!ap()) return;
    S.edu = 3; apply({ kel: -3 }); Snd.sfx.good(); toast('"Jangan pamer di medsos!" Paham... untuk sementara.'); log('Rapat keluarga soal medsos.', 'good');
  },
  tegur(i) {
    const p = S.posts[i]; if (!p) return;
    S.posts.splice(i, 1); apply({ kel: -3 }); Snd.sfx.foto(); toast(`Postingan ${p.n} dihapus. Ngambek sedikit.`);
  },
  minta(yes) {
    const m = S.minta; if (!m) return;
    if (yes === '1') {
      if (!bayar(m.c)) return;
      S.foya += m.c; const a = ASET.find(x => x.id === m.a); if (a) S.aset.push({ id: a.id, hid: false });
      apply({ kel: 18, sorot: Math.min(8, 2 + m.c / 5) }); Snd.sfx.uang(); rain(m.a, 6);
    } else { apply({ kel: -12 }); Snd.sfx.bad(); }
    S.minta = null;
  },
};

function post(w, p, img) {
  w = who(w);
  if (S.posts.length >= 4) return;
  S.posts.push({ n: w.n, w: w.img, img: img || p[0], cap: p[1] });
}

/* ---------- akhir triwulan ---------- */
function endTurn() {
  if (S.ended || Story.active()) return;
  const rep = [];
  // postingan yang dibiarkan jadi viral
  if (S.posts.length) {
    apply({ sorot: 11 * S.posts.length, heat: 4 * S.posts.length, citra: -4 * S.posts.length });
    rep.push(['f_istri', `${S.posts.length} postingan pamer VIRAL! Netizen menghitung hartamu.`]);
    S.posts = []; Snd.sfx.bad();
  }
  const gugur = negaraTurn(rep);
  const gaji = jab().gaji; S.bersih += gaji; S.legit += gaji;
  let legal = 0, gelap = 0;
  for (const b of BISNIS) {
    if (!S.biz[b.id]) continue;
    if (b.k === 'legal') legal += b.inc * (S.eko < 35 ? .5 : 1);
    if (b.k === 'ilegal' && !S.off[b.id]) { gelap += b.inc; apply({ heat: b.heat, eko: -b.eko, sorot: 1 }); }
    if (b.k === 'cuci') apply({ heat: 1 });
  }
  S.bersih += legal; S.legit += legal; S.gelap += gelap;
  const cuci = Math.min(S.gelap, cuciCap());
  if (cuci > 0) { S.gelap -= cuci; S.bersih += cuci * .85; S.legit += cuci * .6; }
  rep.push(['gepokan', `Gaji & usaha: +${rp(gaji + legal)} bersih, +${rp(gelap)} gelap` + (cuci > 0 ? `, ${rp(cuci)} dicuci` : '')]);
  const over = S.gelap - limitGelap();
  if (over > 0) { apply({ heat: Math.min(12, 2 + over / 8), sorot: Math.min(5, over / 20) }); rep.push(['tas_uang', 'Uang tunai menumpuk! Beli brankas atau cuci uangnya.']); }
  const lebih = pamer() - wajar();
  if (lebih > 0) { apply({ sorot: Math.min(12, 2 + lebih / 6), heat: Math.min(7, lebih / 12) }); rep.push(['sertifikat', 'LHKPN janggal: hartamu jauh di atas penghasilan resmi.']); }
  // peluruhan alami
  apply({ heat: -5, sorot: -6, kel: -6, eko: 1, citra: S.citra > 45 ? -2 : 1 });
  if (S.eko < 40) { apply({ sorot: 4, citra: -3 }); rep.push(['globe', 'Rupiah melemah. Rakyat mulai cari kambing hitam.']); }
  if (S.kel < 25) { apply({ sorot: 8, heat: 5 }); rep.push(['f_putri', 'Keluarga kesal dan curhat ke mana-mana!']); }
  if (S.edu > 0) S.edu--;
  if (S.minta) { apply({ kel: -6 }); S.minta = null; }

  if (S.heat >= 100) return ending('ott');
  if (S.sorot >= 100) return ending('viral');
  if (S.eko <= 0) return ending('krisis');
  if (gugur) return ending(gugur);
  if (S.turn >= batas()) return pemilu();

  S.turn++; S.ap = 4;
  // unggahan medsos baru
  const base = (.1 + Math.min(.25, pamer() / 150)) * (S.edu > 0 ? .3 : 1);
  WHO.forEach(w => { if (Math.random() < base) { post(w, pick(POSTS[w.id])); if (Math.random() < .3) viral('mewah', 2); } });
  if (S.turn % 3 === 0) { const m = MINTA.filter(x => x.c <= 12 + S.turn * 3); S.minta = m.length ? { ...pick(m) } : null; }
  if (S.posts.length) rep.push(['idcard', `${S.posts.length} unggahan baru keluarga. Cek tab KELUARGA!`]);
  Story.siapkan(); trenBaru(); save(); render();

  const evt = S.citra < 30 && Math.random() < .6 ? DEMO : (S.heat > 65 && Math.random() < .35 ? PERIKSA : (Math.random() < .25 ? pick(EVENTS) : null));
  if (S.heat > 60) Snd.sfx.sirene();
  modal(`<h2>TRIWULAN ${(S.turn - 2) % 4 + 1} SELESAI</h2>` +
    rep.map(([i, t]) => `<div class="card"><img src="${A(i)}"><div class="c d">${t}</div></div>`).join('') +
    `<button class="btn gold" data-a="close">LANJUT</button>`, () => Story.run(evt ? () => event(evt) : null));
}
const PERIKSA = { n: 'SURAT PANGGILAN KPK', img: 'garis_polisi', t: 'Penyelidik mulai mengusut asal-usul kekayaanmu.', o: [
  ['Sewa tim pengacara terbaik', '-8 M, KPK -18', { bersih: -8, heat: -18 }], ['Tidak hadir dengan alasan sedang sakit', 'KPK +10, sorotan +8', { heat: 10, sorot: 8 }], ['Datang dan menghindari pertanyaan', '50% aman, 50% gawat', { judi: 1 }]] };

function event(e) {
  Snd.sfx.klik();
  window.curEvent = e;
  modal(`<h2>${e.n}</h2><img src="${e.scene ? SC(e.scene) : A(e.img)}"><p>${e.t}</p>` +
    e.o.map((o, i) => {
      const poor = (o[2].bersih < 0 && S.bersih + S.gelap < -o[2].bersih) || (o[2].perluGelap && S.gelap < o[2].perluGelap);
      return `<button class="btn" data-a="pilih" data-v="${i}" ${poor ? 'disabled' : ''}>${o[0]}<small>${o[1]}</small></button>`;
    }).join(''));
}
act.pilih = i => {
  const o = window.curEvent.o[i], fx = { ...o[2] };
  let msg = o[0];
  if (fx.judi) {
    if (Math.random() < .5) { apply({ heat: -6 }); msg = 'Berhasil! Aman terkendali.'; Snd.sfx.good(); }
    else { apply({ heat: 14, sorot: 12 }); msg = 'GAGAL! Ceritanya bocor ke media.'; Snd.sfx.bad(); }
  }
  if (fx.warisan) apply({ sorot: pamer() > wajar() ? 16 : -4 });
  if (fx.audit) apply({ heat: S.gelap > 10 ? 10 : -10 });
  if (fx.tiarap) BISNIS.forEach(b => { if (b.k === 'ilegal' && S.biz[b.id]) S.off[b.id] = true; });
  apply(fx); log(`${window.curEvent.n}: ${msg}`); toast(msg);
  closeModal();
  if (S.heat >= 100) return ending('ott');
  if (S.sorot >= 100) return ending('viral');
  if (S.eko <= 0) return ending('krisis');
  save(); render();
};

/* ---------- tampilan ---------- */
let afterModal = null;
function modal(html, then) { $('#mBox').innerHTML = html; $('#modal').classList.add('on'); afterModal = then || null; $('#mBox').scrollTop = 0; }
function closeModal() { $('#modal').classList.remove('on'); const f = afterModal; afterModal = null; if (f) f(); }
act.close = () => { Snd.sfx.klik(); closeModal(); };

function show(id) { document.querySelectorAll('.screen').forEach(s => s.classList.toggle('on', s.id === id)); $('#app').classList.toggle('ingame', id === 'game'); }
const bar = (l, v, col) => `<div class="bar"><span>${l}</span><i><b style="width:${v}%;background:${col}"></b></i><em>${Math.round(v)}</em></div>`;
const btn = (a, v, label, cls = '', dis = false, v2 = '') => `<button class="btn ${cls}" data-a="${a}" data-v="${v}" data-w="${v2}" ${dis ? 'disabled' : ''}>${label}</button>`;
const card = (img, title, desc, right, cls = '') => `<div class="card ${cls}"><img src="${A(img)}"><div class="c">${title}<div class="d">${desc}</div></div>${right}</div>`;

const TABS = [['kantor', 'ISTANA', 'kursi'], ['negara', 'NEGARA', 'g_istana'], ['senayan', 'DPR/MPR', 'g_dpr'], ['medsos', 'MEDSOS', 'mik'], ['bisnis', 'BISNIS', 'tas_kerja'], ['keluarga', 'KELUARGA', 'belanja'], ['aset', 'HARTA', 'kunci'], ['peta', 'DUNIA', 'globe'], ['cerita', 'CERITA', 'berkas']];
const VIEW = {
  cerita() {
    const org = ['sp', 'putri', 'putra', 'ibu', 'mentor', 'bendahara', 'rival', 'dewan', 'warti', 'darto', 'raka', 'nadia'];
    return `<p class="hint">Orang-orang di sekitarmu mengingat perlakuanmu. Hubungan buruk bisa berbalik menyerang.</p>` +
      org.map(k => { const t = tokoh(k), v = rel(k); return `<div class="card"><img src="${A(t.img)}"><div class="c">${t.n}<div class="d">${JUDUL[k]} • ${v >= 65 ? 'Setia' : v >= 45 ? 'Netral' : v >= 30 ? 'Curiga' : 'Memusuhi'}</div>${bar('', v, v >= 45 ? '#3fae62' : '#e0392f')}</div></div>`; }).join('') +
      `<h3>Catatan Keputusan</h3>` + (S.jurnal.map(j => `<div class="log">T${j.q}: ${esc(j.t)}</div>`).join('') || '<p class="hint">Ceritamu baru dimulai.</p>');
  },
  kantor() {
    let h = `<img class="scene" src="${SC('bg_kantor')}" style="height:130px">
      <p class="hint">Agenda tersisa: ${'★'.repeat(S.ap) || '0'} (1 tindakan = 1 agenda) • Periode ${S.periode}, pemilu setelah triwulan ${batas()}</p>`;
    if (S.makzul) h += `<p class="hint" style="color:#ff6b5e">DPR sedang memproses pemakzulanmu!</p>`;
    if (S.trends.some(t => t.neg)) h += card('mik', `${S.trends.filter(t => t.neg).length} trending negatif`, 'Urus di tab MEDSOS sebelum membesar', '', 'dirty');
    for (const [g, t] of [['kotor', 'Jalur "Kreatif"'], ['bersih', 'Jalur Pencitraan'], ['aman', 'Amankan Jejak']]) {
      h += `<h3>${t}</h3>` + KANTOR.filter(k => k.g === g).map(k =>
        card(k.img, k.n, k.d + (k.cost ? ` (${rp(k.cost * (1 + S.jab))})` : ''), btn('kantor', k.id, 'GAS', g === 'kotor' ? 'red' : 'green', !S.ap), g === 'kotor' ? 'dirty' : '')).join('');
    }
    h += `<h3>Berita Terkini</h3>` + (S.log.slice(0, 6).map(l => `<div class="log ${l.k}">T${l.q}: ${l.t}</div>`).join('') || '<p class="hint">Belum ada berita.</p>');
    return h;
  },
  bisnis() {
    return `<p class="hint">Kapasitas cuci uang: ${rp(cuciCap())} per triwulan (dipotong 15%). Beli usaha tidak pakai agenda.</p>` +
      [['legal', 'Usaha Legal'], ['cuci', 'Perusahaan Cangkang'], ['ilegal', 'Usaha Ilegal']].map(([k, t]) => `<h3>${t}</h3>` +
        BISNIS.filter(b => b.k === k).map(b => {
          const own = S.biz[b.id];
          const r = !own ? btn('biz', b.id, rp(b.cost), 'gold') : k === 'ilegal' ? btn('biz', b.id, S.off[b.id] ? 'TIARAP' : 'JALAN', S.off[b.id] ? '' : 'red') : btn('biz', b.id, '✓ PUNYA', 'green', true);
          return card(b.img, b.n, b.d, r, k === 'ilegal' ? 'dirty' : '');
        }).join('')).join('');
  },
  keluarga() {
    let h = `<div class="fam">${WHO.map(who).map(w => `<figure><img src="${A(w.img)}"><figcaption>${w.n}</figcaption></figure>`).join('')}</div>`;
    if (S.minta) { const w = who(WHO.find(x => x.id === S.minta.w)); h += card(S.minta.a, `${w.n} minta (${rp(S.minta.c)})`, `"${S.minta.t}"`, `<div>${btn('minta', 1, 'BELI', 'gold')}<br>${btn('minta', 0, 'TOLAK')}</div>`); }
    h += `<h3>Medsos Keluarga (${S.posts.length})</h3><p class="hint">Yang belum ditegur akan VIRAL saat triwulan berakhir!</p>`;
    h += S.posts.map((p, i) => `<div class="post"><div class="who"><img src="${A(p.w)}">@${p.n.toLowerCase()}_official</div><img class="pic" src="${A(p.img)}">${p.cap}${btn('tegur', i, 'TEGUR & HAPUS', 'red')}</div>`).join('') || '<p class="hint">Aman, belum ada yang pamer.</p>';
    h += card('ruang_rapat', 'Rapat Keluarga', S.edu ? `Masih patuh ${S.edu} triwulan` : 'Peringatkan soal medsos (1 agenda)', btn('rapat', '', 'INGATKAN', 'green', !!S.edu || !S.ap));
    h += card('belanja', 'Uang Foya-Foya', `Keluarga +14 bahagia (${rp(1 + S.jab * 2)})`, btn('jajan', '', 'BAGI', 'gold', S.jajan === S.turn));
    return h;
  },
  aset() {
    const over = pamer() > wajar();
    let h = `<div class="card"><img src="${A('sertifikat')}"><div class="c">LHKPN<div class="d">Harta terlihat: ${rp(pamer())}<br>Batas wajar: ${rp(wajar())}<br><span style="color:${over ? '#ff6b5e' : '#6fdc8c'}">${over ? 'JANGGAL! Sorotan naik terus' : 'Masih masuk akal'}</span></div></div></div>`;
    if (S.biz.nominee) h += btn('atas', '', `ATAS NAMA ORANG LAIN: ${S.atasNama ? 'YA (+15%)' : 'TIDAK'}`, S.atasNama ? 'green' : '');
    h += `<h3>Simpan Uang Gelap</h3><p class="hint">Aman disimpan: ${rp(limitGelap())}. Emas: ${rp(S.emas)}</p>` +
      SIMPAN.map(x => card(x.img || x.id, x.n, x.d, btn('simpan', x.id, x.id === 'emas' ? 'TUKAR' : x.id === 'jual' ? 'JUAL' : rp(x.cost), 'gold'))).join('');
    h += `<h3>Rumah &amp; Kendaraan</h3><div class="grid">` + ASET.map(a => {
      const n = S.aset.filter(x => x.id === a.id).length;
      return `<div class="tile"><img src="${A(a.id)}"><span>${a.n}${n ? ` ×${n}` : ''}</span>${btn('aset', a.id, rp(a.cost * (S.atasNama && S.biz.nominee ? 1.15 : 1)), 'gold')}</div>`;
    }).join('') + '</div>';
    return h;
  },
  peta() {
    let h = `<div class="map"><img src="${A('peta')}">${KOTA.map((k, i) => `<button class="pin ${kota === i ? 'sel' : ''}" style="left:${k.x}%;top:${k.y}%" data-a="kota" data-v="${i}" aria-label="${k.n}">${i + 1}</button>`).join('')}</div>`;
    if (kota != null) { const k = KOTA[kota]; h += card(k.img, k.n, k.d + (k.cost ? ` (${rp(k.cost * (1 + S.jab))})` : ''), btn('kunker', '', 'PERGI', 'green', !S.ap || S.visited[k.n] === S.turn)); }
    else h += `<p class="hint">Ketuk angka di peta untuk kunjungan kerja.</p>`;
    h += `<h3>Luar Negeri</h3><p class="hint">DINAS: bawa pulang investasi (boleh sambil minta komisi). LIBUR: foya-foya keluarga.</p><div class="grid">` +
      LUAR.map(([img, n, c], i) => `<div class="tile"><img src="${A(img)}"><span>${n}</span>${btn('luar', i, `LIBUR ${rp(c)}`, 'gold', !S.ap, 'libur')}${btn('luar', i, 'DINAS NEGARA', 'green', !S.ap, 'dinas')}${btn('luar', i, 'DINAS + KOMISI', 'red', !S.ap, 'komisi')}</div>`).join('') + '</div>';
    return h;
  },
};

const badge = id => id === 'keluarga' ? S.posts.length + (S.minta ? 1 : 0) : id === 'medsos' ? S.trends.filter(t => t.neg).length : 0;
function render() {
  if (!S || S.ended) return;
  const y = 2030 + Math.floor((S.turn - 1) / 4);
  $('#hud').innerHTML = `<div class="h-top"><img src="${A(S.c)}"><div>${esc(S.nama)}<small>PRESIDEN • ${y} TW${(S.turn - 1) % 4 + 1} • ${S.turn}/${batas()}</small></div></div>
    <div class="money"><div><small>REKENING</small>${rp(S.bersih)}</div><div style="color:${S.gelap > limitGelap() ? '#ff6b5e' : ''}"><small>UANG GELAP</small>${rp(S.gelap)}</div><div style="color:#ffc93c"><small>FOYA-FOYA</small>${rp(S.foya)}</div><div style="color:#7fd0ff"><small>KAS NEGARA</small>${T(S.kas)}</div></div>
    <div class="bars">${bar('KPK', S.heat, '#e0392f')}${bar('SOROTAN', S.sorot, '#ef8b23')}${bar('CITRA', S.citra, '#3fae62')}${bar('KELUARGA', S.kel, '#d45fa8')}${bar('EKONOMI', S.eko, '#3a8fd8')}<div class="bar">AGENDA: ${'★'.repeat(S.ap) || 'HABIS'}</div></div>`;
  $('#tabs').innerHTML = TABS.map(([id, n, img]) => `<button class="${tab === id ? 'on' : ''}" data-tab="${id}"><img src="${A(img)}">${n}${badge(id) ? `<i class="badge">${badge(id)}</i>` : ''}</button>`).join('');
  const v = $('#view'), top = v.scrollTop;
  v.innerHTML = (VIEW[tab] || VIEW_NEGARA[tab])(); v.scrollTop = top;
  $('#game').classList.toggle('danger', S.heat >= 70 || S.sorot >= 70);
}
const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
function save() { if (S && !S.ended) store.set(S); }

function ending(kind) {
  S.ended = true; store.set(null); Story.reset(); window.lastEnd = kind; $('#modal').classList.remove('on'); afterModal = null;
  const harta = S.bersih + S.gelap + S.emas + S.aset.reduce((t, a) => t + ASET.find(x => x.id === a.id).cost, 0);
  const lost = kind === 'ott' || kind === 'viral';
  const tumbang = kind === 'makzul' || kind === 'kalah';
  const score = Math.round(kind === 'jujur' ? 1000 + S.citra * 10 : lost ? S.foya * 3 : tumbang ? harta + S.foya * 3 : (harta + S.foya * 2) * (kind === 'krisis' ? 2 : 10));
  let h = '';
  if (lost) {
    Snd.stop(); Snd.sfx.sirene(); setTimeout(Snd.sfx.stempel, 1800);
    h = `<div class="police"></div><h2 style="color:#ff4b3e">${kind === 'ott' ? 'KENA OTT KPK!' : 'SKANDAL TERBONGKAR!'}</h2>
    <p>${kind === 'ott' ? 'Petugas datang jam 2 pagi. Kardus-kardusmu ikut dibawa.' : 'Publik tahu semuanya. Netizen menang, KPK menyusul.'}</p>
    <div class="stage jail"><img class="who" src="${A(S.c)}"><img class="vest" src="${A('rompi')}"><img class="bars2" src="${A('sel')}"></div>
    <div class="stamp">ASET DISITA</div>
    <div class="seized">${[...S.aset.map(a => a.id), 'kardus', 'emas', 'borgol'].slice(0, 12).map(i => `<img src="${A(i)}">`).join('')}</div>`;
  } else if (kind === 'jujur') {
    Snd.sfx.good(); h = `<img src="${A(S.c)}" style="height:200px"><h2 style="color:#6fdc8c">PULANG TANPA MENUNDUK</h2><p>Kamu menyerahkan diri dan membuka semuanya. Hukumanmu diringankan, hartamu dikembalikan ke negara. Keluargamu kini hidup sederhana.</p>`;
  } else if (tumbang) {
    Snd.sfx.bad(); h = `<img src="${A(S.c)}" style="height:200px"><h2 style="color:#ff8b3e">${kind === 'makzul' ? 'DIMAKZULKAN' : 'KALAH PEMILU'}</h2><p>${kind === 'makzul' ? 'DPR mengusulkan, MPR mengetuk palu. Kamu keluar Istana lewat pintu samping.' : `Rakyat memilih yang lain (${S.teksKalah}). Penggantimu mulai membuka-buka arsip.`}</p>`;
  } else if (kind === 'krisis') {
    Snd.news(); h = `<img class="scene" src="${SC('k_pasar')}"><h2 style="color:#ff4b3e">KRISIS TERULANG</h2><p>Ekonomi ambruk. Antrean sembako kembali. Keluargamu kabur dengan jet, tapi rakyat tidak bisa ke mana-mana.</p>`;
  } else {
    Snd.sfx.good(); rain('gepokan', 30);
    const bersih = S.gelap === 0 && !Object.keys(S.biz).some(k => ['gudang', 'logging', 'tambang', 'server'].includes(k)) && harta < 40;
    const title = bersih ? 'PEJABAT SEDERHANA' : S.foya > 800 ? 'SULTAN TAK TERSENTUH' : S.foya > 200 ? 'LICIN SEPERTI BELUT' : S.citra > 70 ? 'PRESIDEN DICINTAI' : 'AMAN TAPI PAS-PASAN';
    h = `<img src="${A(S.c)}" style="height:200px"><h2 style="color:#ffc93c">${title}</h2><p>${S.periode * 5} tahun memimpin tanpa rompi oranye. ${S.eko < 40 ? 'Sayang, negeri ini babak belur.' : 'Negeri masih berdiri.'}</p>`;
  }
  h += `<div class="score"><div><span>Periode</span><span>${S.periode}</span></div><div><span>Bertahan</span><span>${S.turn} TW</span></div>
    <div><span>Proyek selesai</span><span>${S.selesai}</span></div>
    <div><span>Harta ${lost || kind === 'jujur' ? '(disita)' : ''}</span><span>${rp(harta)}</span></div><div><span>Foya-foya</span><span>${rp(S.foya)}</span></div>
    <div style="color:#ffc93c"><span>SKOR</span><span>${score.toLocaleString('id-ID')}</span></div></div>
    <div class="endbtn"><button class="btn big" data-a="epilog">EPILOG</button><button class="btn big gold" data-a="ulang">MAIN LAGI</button></div>`;
  $('#end').innerHTML = h; show('end'); $('#end').scrollTop = 0;
}

/* ---------- mulai ---------- */
function setup() {
  show('setup'); Snd.play();
  $('#chars').innerHTML = CHARS.map(c => `<button class="btn ${c.id === sel ? 'sel' : ''}" data-char="${c.id}"><img src="${A(c.id)}">${c.n}</button>`).join('') +
    `<p class="hint" style="align-self:center">${CHARS.find(c => c.id === sel).d}</p>`;
  $('#nama').placeholder = CHARS.find(c => c.id === sel).def;
}
function startGame() {
  Object.assign(S, { ...negaraBaru(), ...S }); S.rel ||= {}; S.flags ||= {}; S.queue ||= []; S.pending ||= []; S.jurnal ||= [];
  Story.reset(); show('game'); Snd.play(); tab = 'kantor'; kota = null; render(); $('#view').scrollTop = 0;
}
function help() {
  modal(`<h2>SELAMAT, BAPAK/IBU PRESIDEN</h2><img src="${A('g_istana')}"><p>Pimpin negara, urus APBN, dan diam-diam perkaya keluarga.</p>
    <p class="hint" style="text-align:left;margin-top:8px">• NEGARA: pajak, APBN, proyek rakyat (jujur atau mark-up).<br>• DPR/MPR: rangkul partai, sahkan UU, rancang ulang UUD.<br>• MEDSOS: blokir, buzzer, klarifikasi, atau alihkan isu.<br>• KPK/SOROTAN 100 = penjara. Citra hancur + partai memusuhi = dimakzulkan.<br>• Jangan biarkan EKONOMI habis: ingat 1998.</p>
    <button class="btn gold" data-a="close">SIAP MEMIMPIN</button>`);
}
act.epilog = () => { Snd.sfx.klik(); epilog(window.lastEnd); };
act.ulang = () => { Snd.sfx.klik(); setup(); };

document.addEventListener('click', e => {
  const t = e.target.closest('button'); if (!t || t.disabled) return;
  if (t.dataset.a) {
    act[t.dataset.a](t.dataset.v, t.dataset.w);
    if ($('#game').classList.contains('on') && S && !S.ended) { save(); render(); }
  } else if (t.dataset.tab) { tab = t.dataset.tab; Snd.sfx.klik(); render(); $('#view').scrollTop = 0; }
  else if (t.dataset.char) { sel = t.dataset.char; Snd.sfx.klik(); setup(); }
});
$('#btnStart').onclick = () => { Snd.init(); show('intro'); Intro.run(setup); };
$('#btnCont').onclick = () => { Snd.init(); S = store.get(); startGame(); Story.run(); };
$('#iSkip').onclick = () => Intro.finish();
$('#btnLantik').onclick = () => { S = baru(sel, $('#nama').value.trim()); Snd.sfx.stempel(); startGame(); Story.siapkan(); save(); help(); afterModal = () => Story.run(); };
$('#btnNext').onclick = () => { endTurn(); };
$('#mute').onclick = () => { $('#mute').textContent = Snd.toggle() ? 'SUARA: OFF' : 'SUARA: ON'; };
document.querySelectorAll('img[data-a]').forEach(i => i.src = A(i.dataset.a));
$('.t-bg').style.backgroundImage = `url("${SC('k_reformasi')}")`;
if (store.get()) $('#btnCont').hidden = false;

function fit() { document.documentElement.style.setProperty('--s', Math.min(innerWidth / 960, innerHeight / 540)); }
addEventListener('resize', fit); fit();
