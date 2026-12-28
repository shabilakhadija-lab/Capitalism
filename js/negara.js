/* Urusan negara: APBN & pajak, pembangunan, DPR/MPR, UU/UUD, trending medsos, pemilu. */
const PARTAI = [
  { id: 'kita', n: 'Partai Bintang Timur', kursi: 180, warna: '#ffc93c' },
  { id: 'samudra', n: 'Partai Samudra', kursi: 130, warna: '#3a8fd8', rel: 55 },
  { id: 'fajar', n: 'Partai Fajar Rakyat', kursi: 110, warna: '#e0672f', rel: 45 },
  { id: 'rimba', n: 'Partai Rimba Hijau', kursi: 90, warna: '#3fae62', rel: 50 },
  { id: 'karang', n: 'Partai Karang Teguh', kursi: 70, warna: '#9a6ad8', rel: 34 },
];
const DPD = 152, MAYORITAS_DPR = 291, MAYORITAS_MPR = 367;
const GUBERNUR = { Bukittinggi: 'fajar', Palembang: 'samudra', Pontianak: 'rimba', Jakarta: 'karang', Bandung: 'fajar', Semarang: 'kita', Yogyakarta: 'kita', Surabaya: 'karang', Bali: 'samudra' };
const partai = id => PARTAI.find(p => p.id === id);

const BELANJA = [
  { id: 'didik', n: 'Pendidikan', per: 75, citra: 1, eko: .6 }, { id: 'sehat', n: 'Kesehatan', per: 55, citra: 1.4, eko: .2 },
  { id: 'infra', n: 'Infrastruktur', per: 70, citra: .4, eko: 1.5 }, { id: 'bansos', n: 'Bansos', per: 60, citra: 2.2, eko: -.2 },
  { id: 'subsidi', n: 'Subsidi BBM', per: 70, citra: 1.8, eko: 0 }, { id: 'tahan', n: 'Pertahanan', per: 60, citra: .2, eko: 0 },
  { id: 'aparat', n: 'Gaji Aparat', per: 130, citra: .3, eko: 0 },
];
const PAJAK = [
  { id: 'ppn', n: 'PPN', min: 8, max: 18, step: 1 }, { id: 'pph', n: 'PPh Orang Kaya', min: 20, max: 45, step: 5 }, { id: 'badan', n: 'PPh Badan', min: 14, max: 32, step: 2 },
];
const PROYEK = [
  { id: 'sekolah', n: '1.000 Sekolah', img: 'gedung_sate', T: 40, lama: 2, citra: 9, eko: 2 },
  { id: 'net', n: 'Internet Desa', img: 'server', T: 50, lama: 2, citra: 6, eko: 6 },
  { id: 'rs', n: 'Rumah Sakit Daerah', img: 'pt_kantor', T: 60, lama: 3, citra: 11, eko: 2 },
  { id: 'rumah', n: 'Rumah Rakyat', img: 'rumah_joglo', T: 80, lama: 3, citra: 13, eko: 3 },
  { id: 'waduk', n: 'Bendungan & Irigasi', img: 'g_pendopo', T: 90, lama: 4, citra: 6, eko: 9 },
  { id: 'tol', n: 'Jalan Tol & Jembatan', img: 'ampera', T: 150, lama: 4, citra: 8, eko: 11 },
  { id: 'kereta', n: 'Kereta Cepat', img: 'tiket', T: 300, lama: 6, citra: 12, eko: 15 },
  { id: 'ibukota', n: 'Ibu Kota Baru', img: 'g_istana', T: 450, lama: 8, citra: 10, eko: 14 },
];
const UU = [
  { id: 'invest', n: 'UU Karpet Merah Investasi', d: 'Ekonomi naik terus, buruh marah', r: 6, fx: { eko: 12, citra: -8 } },
  { id: 'ite', n: 'UU Ketertiban Digital', d: 'Blokir konten lebih aman', r: 12, fx: { citra: -6, sorot: 8 } },
  { id: 'revkpk', n: 'Revisi UU KPK', d: 'Endusan KPK melambat 35%. Publik murka', r: 16, fx: { citra: -14, sorot: 18 } },
  { id: 'amnesti', n: 'UU Pengampunan Pajak', d: 'Separuh uang gelapmu jadi bersih. Kas +200 T', r: 8, fx: { citra: -5 } },
  { id: 'rampas', n: 'UU Perampasan Aset', d: 'Citra meroket, tapi uang gelap makin berbahaya', r: 10, fx: { citra: 18, sorot: -10 } },
  { id: 'gizi', n: 'UU Makan Gratis Sekolah', d: 'Rakyat senang, kas terkuras tiap triwulan', r: 0, fx: { citra: 14 } },
];
/* pasal UUD yang bisa dirancang sendiri: [label, seberapa radikal] */
const UUD = [
  { id: 'periode', n: 'Masa jabatan Presiden', o: [['1 periode', 4], ['2 periode', 0], ['3 periode', 22], ['4 periode', 30], ['Tanpa batas', 42]], a: 1 },
  { id: 'pilih', n: 'Presiden dipilih oleh', o: [['Rakyat', 0], ['MPR', 24]], a: 0 },
  { id: 'kpk', n: 'Kedudukan KPK', o: [['Independen', 0], ['Di bawah Presiden', 24], ['Dibubarkan', 40]], a: 0 },
  { id: 'pers', n: 'Pers & medsos', o: [['Bebas', 0], ['Diatur negara', 14], ['Dikendalikan', 30]], a: 0 },
  { id: 'defisit', n: 'Batas utang tahunan', o: [['Ketat (3%)', 0], ['Longgar (6%)', 10], ['Tanpa batas', 22]], a: 0 },
  { id: 'dekret', n: 'Dekret Presiden', o: [['Tidak ada', 0], ['Boleh, 1x setahun', 26]], a: 0 },
];

/* ---------- keadaan ---------- */
const negaraBaru = () => ({
  periode: 1, kas: 150, utang: 0, pajak: { ppn: 12, pph: 35, badan: 22 }, belanja: { didik: 2, sehat: 2, infra: 2, bansos: 1, subsidi: 2, tahan: 1, aparat: 2 },
  draf: null, apbnTh: 0, partai: Object.fromEntries(PARTAI.slice(1).map(p => [p.id, p.rel])), menteri: {}, proyek: [], selesai: 0,
  uu: {}, uud: Object.fromEntries(UUD.map(u => [u.id, u.a])), drafUud: null, dekretTh: 0, trends: [], blokir: 0, blokirT: 0, alih: 0, makzul: 0, kota: 'Jakarta',
});
const tahun = () => 2030 + Math.floor((S.turn - 1) / 4);
const batas = () => S.periode * 20;
const T = v => Math.round(v).toLocaleString('id-ID') + ' T';
function pendapatan(p = S.pajak) {
  return (270 * p.ppn / 12 + 150 * Math.pow(p.pph / 35, .7) + 200 * Math.pow(p.badan / 22, .7) + 380) * (.6 + S.eko / 175);
}
const belanja = (b = S.belanja) => BELANJA.reduce((t, x) => t + x.per * b[x.id], 0) + (S.uu.gizi ? 60 : 0);

/* ---------- parlemen ---------- */
const relP = id => id === 'kita' ? 100 : Math.max(S.partai[id], S.menteri[id] ? 45 + 18 * S.menteri[id] : 0);
/* suara setuju dari tiap partai; radikal menurunkan kerelaan */
function hitung(radikal, mpr) {
  const rinci = PARTAI.map(p => {
    const eff = relP(p.id) - (p.id === 'kita' ? Math.max(0, radikal - 35) : radikal);
    return { p, ya: Math.round(p.kursi * Math.max(0, Math.min(1, (eff - 25) / 35))) };
  });
  if (mpr) rinci.push({ p: { n: 'DPD (utusan daerah)', kursi: DPD, warna: '#aaa' }, ya: Math.round(DPD * Math.max(0, Math.min(1, (S.citra - radikal / 2 - 25) / 40))) });
  const ya = rinci.reduce((t, r) => t + r.ya, 0), perlu = mpr ? MAYORITAS_MPR : MAYORITAS_DPR;
  return { rinci, ya, perlu, total: mpr ? 732 : 580, lolos: ya >= perlu };
}
function sidang(judul, h, sesudah) {
  Snd.sfx.stempel();
  modal(`<h2>${h.total === 732 ? 'SIDANG MPR' : 'PARIPURNA DPR'}</h2><p>${judul}</p>` +
    h.rinci.map((r, i) => `<div class="vote"><span>${r.p.n}</span><i><b style="width:${r.ya / r.p.kursi * 100}%;background:${r.p.warna};animation-delay:${i * .35}s"></b></i><em>${r.ya}/${r.p.kursi}</em></div>`).join('') +
    `<div class="hasil ${h.lolos ? 'ok' : 'no'}" style="animation-delay:${h.rinci.length * .35 + .4}s">${h.ya} SETUJU (perlu ${h.perlu}) • ${h.lolos ? 'DISAHKAN!' : 'DITOLAK!'}</div><button class="btn gold" data-a="close">KETOK PALU</button>`);
  setTimeout(() => (h.lolos ? Snd.sfx.good : Snd.sfx.bad)(), h.rinci.length * 350 + 500);
  sesudah && sesudah(h.lolos);
}

/* ---------- medsos ---------- */
const AKUN = ['@warga_bersuara', '@emak_melek', '@bang_kritis', '@mahasiswa_ngopi', '@netizen62', '@pakde_sambat', '@anak_senja', '@info_cegatan'];
const ISU = {
  pajak: ['#PajakMencekik', 'Gaji cepat habis, tagihan pajak terus datang.'], bbm: ['#BBMMahal', 'Mengantre bensin sambil memikirkan cicilan.'],
  harta: ['#HartaPresiden', 'Utas panjang mempertanyakan asal-usul istana kedua milik presiden.'], mewah: ['#KeluargaSultan', 'Anak pejabat memamerkan kemewahan, sementara rakyat berhemat untuk makan.'],
  utang: ['#UtangNegara', 'Anak yang baru lahir sudah ikut menanggung utang negara.'], proyek: ['#ProyekMangkrak', 'Tiang proyek terbengkalai kini dipakai warga untuk menjemur pakaian.'],
  korup: ['#BocorAnggaran', 'Jalan dibangun seadanya, tetapi keuntungan pejabat terus bertambah.'], uud: ['#JagaKonstitusi', 'UUD bukan naskah yang bisa diubah sesuka hati.'],
  bungkam: ['#Dibungkam', 'Unggahanku dihapus. Tolong baca sebelum unggahan ini ikut hilang.'], ambruk: ['#ProyekAmbruk', 'Baru saja diresmikan, bangunannya sudah roboh.'],
  dollar: ['#RupiahAnjlok', 'Orang tua bilang keadaan sekarang mengingatkan mereka pada 1998.'],
  puji: ['#KerjaNyata', 'Jalan di daerah kami sekarang sudah jauh lebih baik.'], didik: ['#SekolahBaru', 'Adikku akhirnya bisa belajar di ruang kelas yang layak.'],
  diplomasi: ['#PresidenDiForumDunia', 'Pidatonya bagus. Batik yang dikenakan juga menarik.'],
  artis: ['#ArtisCerai', 'Sidang pertama digelar. Warganet ramai membahasnya.'], kucing: ['#KucingIstana', 'Seekor kucing oren tiba-tiba masuk ke ruang konferensi pers.'], bola: ['#Timnas', 'Gol pada menit ke-90! Seluruh negeri ikut bergembira.'],
};
const POSITIF = ['puji', 'didik', 'diplomasi', 'kucing', 'bola'], RECEH = ['artis', 'kucing', 'bola'];
function viral(isu, jt) {
  const ada = S.trends.find(t => t.isu === isu);
  if (ada) { ada.jt += jt * .5; return; }
  S.trends.unshift({ isu, jt, umur: 0, akun: pick(AKUN), neg: !POSITIF.includes(isu) && isu !== 'artis' });
  if (S.trends.length > 6) S.trends.pop();
}
function trenBaru() {
  const r = (a, b) => Math.round(rnd(a, b) * 10) / 10;
  if (S.pajak.ppn > 12 || S.pajak.badan > 26) viral('pajak', r(2, 3 + (S.pajak.ppn - 12) * 2));
  if (S.belanja.subsidi < 2) viral('bbm', r(3, 8));
  if (pamer() > wajar()) viral('harta', r(2, 7));
  if (S.utang > 600) viral('utang', r(2, 5));
  if (S.heat > 40) viral('korup', r(1, S.heat / 10));
  if (S.eko < 45) viral('dollar', r(3, 8));
  if (S.proyek.some(p => p.macet)) viral('proyek', r(1, 4));
  if (Math.random() < .3) viral(pick(['korup', 'pajak', 'mewah', 'proyek']), r(1, 3));
  viral(pick(RECEH), r(1, 6));
}

/* ---------- akhir triwulan ---------- */
function negaraTurn(rep) {
  const masuk = pendapatan(), keluar = belanja(), saldo = masuk - keluar;
  S.kas += saldo;
  if (S.kas < 0) { S.utang += -S.kas; S.kas = 0; }
  rep.push(['dollar', `APBN: masuk ${T(masuk)}, keluar ${T(keluar)} → ${saldo >= 0 ? 'surplus' : 'defisit'} ${T(Math.abs(saldo))}`]);
  const limit = [40, 110, 1e9][S.uud.defisit];
  if (-saldo > limit) { apply({ eko: -4, sorot: 3 }); viral('utang', 4); rep.push(['berkas', 'Defisit melewati batas UUD. Investor waswas.']); }
  if (S.utang > 1200) apply({ eko: -2 });
  let dc = 0, de = 0;
  for (const b of BELANJA) { dc += (S.belanja[b.id] - 2) * b.citra; de += (S.belanja[b.id] - 2) * b.eko; }
  dc -= (S.pajak.ppn - 12) * 1.4 + (S.pajak.badan - 22) * .1;
  de -= (S.pajak.ppn - 12) * .8 + (S.pajak.badan - 22) * .35 + (S.pajak.pph - 35) * .06;
  if (S.uu.invest) de += 2;
  apply({ citra: dc * .7, eko: de * .7 });
  // pembangunan
  for (const p of [...S.proyek]) {
    const x = PROYEK.find(q => q.id === p.id), g = GUBERNUR[p.kota];
    p.macet = !p.tekan && g !== 'kita' && relP(g) < 50;
    p.jalan += p.macet ? .4 : 1;
    if (p.macet) rep.push(['garis_polisi', `${x.n} di ${p.kota} tersendat: gubernur dari ${partai(g).n} menjegal.`]);
    if (p.jalan >= x.lama) {
      S.proyek.splice(S.proyek.indexOf(p), 1); S.selesai++;
      const k = p.mark ? .6 : 1;
      apply({ citra: x.citra * k, eko: x.eko * k }); viral(x.id === 'sekolah' ? 'didik' : 'puji', 5);
      rep.push([x.img, `${x.n} di ${p.kota} DIRESMIKAN!`]);
      if (p.mark && Math.random() < .45) { viral('ambruk', 12); apply({ sorot: 10, heat: 7, citra: -10 }); rep.push(['rompi', `...tapi sebagian langsung AMBRUK. Kualitas "dihemat" terlalu banyak.`]); }
    }
  }
  // medsos
  let buruk = 0;
  for (const t of [...S.trends]) {
    t.umur++;
    if (t.neg) { buruk += 1.5 + Math.min(5, t.jt / 4); t.jt *= 1.5; }
    else if (POSITIF.includes(t.isu) && !RECEH.includes(t.isu)) apply({ citra: 2 });
    if (t.umur >= 3 || !t.neg) S.trends.splice(S.trends.indexOf(t), 1);
  }
  if (buruk) { apply({ sorot: buruk * [1, .75, .5][S.uud.pers], citra: -buruk / 3 }); rep.push(['idcard', 'Trending negatif dibiarkan dan makin liar.']); }
  if (S.blokirT >= 2 && S.uud.pers < 2) apply({ citra: -S.blokirT });
  S.blokirT = 0; S.alih = 0;
  // politik
  for (const id in S.partai) S.partai[id] = clamp(S.partai[id] - 2.5);
  const kawan = hitung(0).ya;
  if (S.citra < 20 && kawan < 290) {
    S.makzul++;
    if (S.makzul >= 2) return 'makzul';
    rep.push(['palu', 'AWAS: DPR menggulirkan pemakzulan! Naikkan citra atau rangkul partai.']);
  } else S.makzul = 0;
  return null;
}

/* ---------- pemilu ---------- */
function pemilu() {
  const maks = [1, 2, 3, 4, 99][S.uud.periode];
  if (S.periode >= maks) return ending('menang');
  const mpr = S.uud.pilih === 1;
  modal(`<h2>${mpr ? 'PEMILIHAN DI MPR' : 'PEMILU ' + tahun()}</h2><img src="${A('podium')}"><p>Masa jabatanmu habis. Konstitusi masih mengizinkan maju lagi.</p>
    <button class="btn" data-a="maju" data-v="0">Kampanye biasa</button>
    <button class="btn red" data-a="maju" data-v="1">Serangan fajar<small>60 M • peluang naik, KPK +14</small></button>
    <button class="btn" data-a="mundur">Tidak maju, pensiun</button>`);
}

/* ---------- aksi ---------- */
const bayarAP = () => { if (S.ap < 1) { ap(); return false; } S.ap--; return true; };
Object.assign(act, {
  maju(amplop) {
    if (amplop === '1') { if (!bayar(60)) return; apply({ heat: 14, sorot: 6 }); }
    closeModal();
    let menang, teks;
    if (S.uud.pilih === 1) { const h = hitung(amplop === '1' ? -10 : 5, true); menang = h.lolos; teks = `${h.ya} suara MPR (perlu ${h.perlu})`; }
    else { const s = Math.round(Math.max(5, Math.min(92, S.citra * .65 + hitung(0).ya / 580 * 30 - S.sorot * .2 + (amplop === '1' ? 13 : 0) + rnd(-5, 5)))); menang = s > 50; teks = `${s}% suara`; }
    if (!menang) { S.teksKalah = teks; return ending('kalah'); }
    S.periode++; S.turn++; S.ap = 4; Snd.sfx.good(); rain('lencana', 20); log(`Terpilih lagi: ${teks}.`, 'good'); save(); render();
    modal(`<h2>PERIODE ${S.periode}!</h2><img src="${A('g_istana')}"><p>Menang dengan ${teks}.</p><button class="btn gold" data-a="close">LANJUTKAN</button>`);
  },
  mundur() { closeModal(); ending('menang'); },
  pajak(id, d) {
    const x = PAJAK.find(p => p.id === id); S.draf ||= { pajak: { ...S.pajak }, belanja: { ...S.belanja } };
    S.draf.pajak[id] = Math.max(x.min, Math.min(x.max, S.draf.pajak[id] + x.step * d)); Snd.sfx.klik();
  },
  belanja(id, d) { S.draf ||= { pajak: { ...S.pajak }, belanja: { ...S.belanja } }; S.draf.belanja[id] = Math.max(0, Math.min(4, S.draf.belanja[id] + +d)); Snd.sfx.klik(); },
  batalDraf() { S.draf = null; },
  apbn() {
    if (!S.draf) return toast('Belum ada yang diubah.');
    if (S.apbnTh === tahun()) return toast('APBN hanya bisa diajukan sekali setahun.');
    S.apbnTh = tahun();
    const d = S.draf, radikal = Math.abs(d.pajak.ppn - S.pajak.ppn) * 4 + 2;
    sidang(`RAPBN ${tahun()}`, hitung(radikal), ok => { if (ok) { S.pajak = d.pajak; S.belanja = d.belanja; S.draf = null; log('APBN baru disahkan.', 'good'); } });
  },
  uu(id) {
    const u = UU.find(x => x.id === id);
    if (S.uu[id]) return;
    if (!bayarAP()) return;
    sidang(u.n, hitung(u.r), ok => ok && sahkanUU(u));
  },
  dekret(id) {
    if (S.dekretTh === tahun()) return toast('Dekret tahun ini sudah dipakai.');
    S.dekretTh = tahun(); sahkanUU(UU.find(x => x.id === id)); apply({ sorot: 15, citra: -6 }); viral('uud', 8); Snd.sfx.stempel(); toast('Disahkan lewat dekret!');
  },
  uud(id) { const u = UUD.find(x => x.id === id); S.drafUud ||= { ...S.uud }; S.drafUud[id] = (S.drafUud[id] + 1) % u.o.length; Snd.sfx.klik(); },
  batalUud() { S.drafUud = null; },
  amandemen() {
    const r = radikalUud();
    if (r === null) return toast('Rancang dulu pasalnya.');
    if (!bayarAP()) return;
    const d = S.drafUud;
    viral('uud', 3 + r / 4); apply({ sorot: r / 5 });
    sidang('Amandemen UUD 1945', hitung(r, true), ok => { if (ok) { S.uud = d; S.drafUud = null; apply({ citra: -r / 6 }); log('UUD diamandemen.', 'bad'); } });
  },
  rangkul(id, cara) {
    const p = partai(id);
    if (cara === 'menteri') {
      const n = Object.values(S.menteri).reduce((a, b) => a + b, 0);
      if (n >= 4) { S.menteri = {}; apply({ citra: -4 }); return toast('Reshuffle! Semua jatah menteri dibagi ulang.'); }
      S.menteri[id] = (S.menteri[id] || 0) + 1; apply({ eko: -2 }); Snd.sfx.good(); return toast(`${p.n} dapat kursi menteri.`);
    }
    if (!bayarAP()) return;
    if (cara === 'lobi') { S.partai[id] = clamp(S.partai[id] + 14); Snd.sfx.klik(); toast(`Makan malam dengan ${p.n}.`); }
    if (cara === 'dana') { S.kas = Math.max(0, S.kas - 30); S.partai[id] = clamp(S.partai[id] + 28); apply({ heat: 6, sorot: 2 }); Snd.sfx.uang(); toast(`Dana aspirasi cair untuk ${p.n}.`); }
    if (cara === 'sandera') { S.partai[id] = 85; apply({ heat: 4, sorot: 10, citra: -5 }); viral('bungkam', 4); Snd.sfx.bad(); toast(`Berkas kasus ketum ${p.n} "ditemukan".`); }
  },
  lokasi(k) { S.kota = k; Snd.sfx.klik(); },
  bangun(id, mark) {
    const x = PROYEK.find(q => q.id === id);
    if (S.proyek.length >= 3) return toast('Maksimal 3 proyek berjalan.');
    if (S.proyek.some(p => p.id === id && p.kota === S.kota)) return toast('Proyek ini sudah berjalan di sana.');
    if (!bayarAP()) return;
    if (x.T > S.kas) { S.utang += x.T - S.kas; S.kas = 0; toast('Kas kurang: ditutup utang.'); } else S.kas -= x.T;
    S.proyek.push({ id, kota: S.kota, jalan: 0, mark: mark === '1' });
    if (mark === '1') { const v = x.T * rnd(.18, .3) * (ch().hasil || 1); S.gelap += v; apply({ heat: 5 + x.T / 35, sorot: 2 }); viral('korup', 1.5); Snd.sfx.uang(); rain('kardus'); toast(`Komisi proyek +${rp(v)}`); }
    else { apply({ citra: 2 }); Snd.sfx.stempel(); toast(`${x.n} mulai dibangun.`); }
    log(`Membangun ${x.n} di ${S.kota}.`, mark === '1' ? 'bad' : 'good');
  },
  tekan(i) { if (!bayarAP()) return; S.proyek[i].tekan = true; S.proyek[i].macet = false; apply({ heat: 4, sorot: 6 }); Snd.sfx.bad(); toast('Gubernur tiba-tiba sangat kooperatif.'); },
  blokir(i) {
    const t = S.trends[i]; if (!t) return;
    const maks = 2 + S.uud.pers * 2;
    if (S.blokirT >= maks) return toast(`Tim siber hanya sanggup ${maks} blokir per triwulan.`);
    S.blokirT++; S.blokir++;
    S.trends.splice(i, 1);
    const risiko = Math.max(0, (S.uu.ite ? .1 : .28) - S.uud.pers * .1);
    if (t.isu !== 'bungkam' && Math.random() < risiko) { viral('bungkam', t.jt + 6); apply({ sorot: 7 }); Snd.sfx.bad(); toast('Blokir ketahuan! Makin viral (#Dibungkam).'); }
    else { Snd.sfx.stempel(); toast(`${ISU[t.isu][0]} lenyap dari linimasa.`); }
  },
  buzzer(i) {
    const t = S.trends[i]; if (!t || !bayar(6)) return;
    t.neg = false; t.buzz = true; apply({ citra: 2, heat: 1 }); Snd.sfx.klik(); toast('Buzzer bergerak: "Saya warga biasa, saya puas!"');
  },
  klarifikasi(i) {
    const t = S.trends[i]; if (!t || !bayarAP()) return;
    S.trends.splice(i, 1);
    if (S.heat > 55) { apply({ sorot: 6 }); viral('korup', 5); Snd.sfx.bad(); toast('Klarifikasimu dibantah bukti baru.'); }
    else { apply({ citra: 4, sorot: -5 }); Snd.sfx.good(); toast('Klarifikasi diterima publik.'); }
  },
  alihkan() {
    if (S.alih) return toast('Isu sudah dialihkan triwulan ini.');
    if (!bayar(10)) return;
    S.alih = 1; S.trends.forEach(t => { if (t.neg) t.jt *= .35; }); viral('artis', 18); apply({ sorot: -7 }); Snd.sfx.foto(); toast('Gosip artis dilepas. Netizen teralihkan.');
  },
});
function sahkanUU(u) {
  S.uu[u.id] = true; apply(u.fx); log(`${u.n} disahkan.`);
  if (u.id === 'amnesti') { const v = S.gelap / 2; S.gelap -= v; S.bersih += v; S.legit += v; S.kas += 200; }
}
const radikalUud = () => {
  if (!S.drafUud) return null;
  const ubah = UUD.filter(u => S.drafUud[u.id] !== S.uud[u.id]);
  return ubah.length ? ubah.reduce((t, u) => t + u.o[S.drafUud[u.id]][1], 0) + 6 * (ubah.length - 1) : null;
};

/* ---------- tampilan ---------- */
const stepper = (a, id, val, ubah) => `<div class="step">${btn(a, id, '−', '', false, -1)}<b class="${ubah ? 'ubah' : ''}">${val}</b>${btn(a, id, '+', '', false, 1)}</div>`;
const VIEW_NEGARA = {
  negara() {
    const d = S.draf || { pajak: S.pajak, belanja: S.belanja };
    const masuk = pendapatan(d.pajak), keluar = belanja(d.belanja);
    let h = `<div class="stat"><div><small>KAS NEGARA</small>${T(S.kas)}</div><div><small>UTANG BARU</small>${T(S.utang)}</div><div><small>PENDAPATAN/TW</small>${T(masuk)}</div><div class="${keluar > masuk ? 'merah' : ''}"><small>BELANJA/TW</small>${T(keluar)}</div></div>
      <h3>Pajak</h3>${PAJAK.map(p => `<div class="row"><span>${p.n}</span>${stepper('pajak', p.id, d.pajak[p.id] + '%', d.pajak[p.id] !== S.pajak[p.id])}</div>`).join('')}
      <h3>Belanja APBN</h3>${BELANJA.map(b => `<div class="row"><span>${b.n}<small>${T(b.per * d.belanja[b.id])}</small></span>${stepper('belanja', b.id, '■'.repeat(d.belanja[b.id]) + '□'.repeat(4 - d.belanja[b.id]), d.belanja[b.id] !== S.belanja[b.id])}</div>`).join('')}
      ${btn('apbn', '', S.apbnTh === tahun() ? 'APBN TAHUN INI SUDAH DIAJUKAN' : 'AJUKAN APBN KE DPR', 'gold', !S.draf || S.apbnTh === tahun())}${S.draf ? btn('batalDraf', '', 'BATALKAN DRAF') : ''}`;
    h += `<h3>Proyek Berjalan (${S.proyek.length}/3)</h3>` + (S.proyek.map((p, i) => { const x = PROYEK.find(q => q.id === p.id);
      return card(x.img, `${x.n} • ${p.kota}`, `${Math.min(100, Math.round(p.jalan / x.lama * 100))}% ${p.macet ? '• DIJEGAL GUBERNUR' : ''}${p.mark ? ' • di-mark-up' : ''}`, p.macet ? btn('tekan', i, 'TEKAN', 'red') : '', p.macet ? 'dirty' : ''); }).join('') || '<p class="hint">Belum ada. Bangun sesuatu untuk rakyat di bawah ini.</p>');
    h += `<h3>Bangun Untuk Rakyat</h3><p class="hint">1) Pilih daerah. Warna = partai gubernurnya. 2) Pilih proyek (1 agenda).</p><div class="chips">${KOTA.map(k => `<button class="btn ${S.kota === k.n ? 'gold' : ''}" data-a="lokasi" data-v="${k.n}"><i style="background:${partai(GUBERNUR[k.n]).warna}"></i>${k.n}</button>`).join('')}</div>`;
    h += PROYEK.map(x => card(x.img, x.n, `${T(x.T)} • ${x.lama} TW • citra +${x.citra}, ekonomi +${x.eko}`, `<div class="duo">${btn('bangun', x.id, 'JUJUR', 'green', !S.ap, 0)}${btn('bangun', x.id, 'MARK-UP', 'red', !S.ap, 1)}</div>`)).join('');
    return h;
  },
  senayan() {
    const h0 = hitung(0);
    let h = `<div class="kursi">${PARTAI.map(p => `<b style="flex:${p.kursi};background:${p.warna}">${p.kursi}</b>`).join('')}</div>
      <p class="hint">Perkiraan pendukungmu: ${h0.ya}/580 kursi DPR (mayoritas ${MAYORITAS_DPR}). Kursi menteri terpakai: ${Object.values(S.menteri).reduce((a, b) => a + b, 0)}/4.</p>`;
    h += PARTAI.slice(1).map(p => `<div class="card partai" style="border-color:${p.warna}"><div class="c">${p.n}<div class="d">${p.kursi} kursi • menteri: ${S.menteri[p.id] || 0}</div>${bar('', relP(p.id), relP(p.id) >= 55 ? '#3fae62' : '#e0392f')}
      <div class="quad">${btn('rangkul', p.id, 'Jatah Menteri', 'gold', false, 'menteri')}${btn('rangkul', p.id, 'Lobi', '', !S.ap, 'lobi')}${btn('rangkul', p.id, 'Dana 30 T', '', !S.ap, 'dana')}${btn('rangkul', p.id, 'Sandera Kasus', 'red', !S.ap, 'sandera')}</div></div></div>`).join('');
    const r = radikalUud(), d = S.drafUud || S.uud, pr = r === null ? null : hitung(r, true);
    h += `<h3>Rancang Ulang UUD 1945</h3><p class="hint">Ketuk pasal untuk mengubahnya, lalu bawa ke sidang MPR. Makin radikal, makin sulit.</p>` +
      UUD.map(u => `<button class="pasal ${d[u.id] !== S.uud[u.id] ? 'ubah' : ''}" data-a="uud" data-v="${u.id}"><span>${u.n}</span><b>${u.o[d[u.id]][0]}</b></button>`).join('') +
      (pr ? `<p class="hint">Perkiraan: ${pr.ya}/732 suara (perlu ${pr.perlu}) ${pr.lolos ? '✓' : '×'}</p>` : '') +
      btn('amandemen', '', 'SIDANG AMANDEMEN (1 agenda)', 'gold', r === null || !S.ap) + (S.drafUud ? btn('batalUud', '', 'BATALKAN RANCANGAN') : '');
    h += `<h3>Undang-Undang</h3>` + UU.map(u => card('palu', u.n, u.d + (S.uu[u.id] ? '' : ` • perkiraan ${hitung(u.r).ya} suara`),
      S.uu[u.id] ? btn('uu', u.id, '✓ SAH', 'green', true) : `<div class="duo">${btn('uu', u.id, 'AJUKAN', 'gold', !S.ap)}${S.uud.dekret ? btn('dekret', u.id, 'DEKRET', 'red', S.dekretTh === tahun()) : ''}</div>`)).join('');
    return h;
  },
  medsos() {
    let h = `<p class="hint">Trending negatif yang dibiarkan akan membesar. Blokir ${S.blokirT}/${2 + S.uud.pers * 2} terpakai. Total diblokir: ${S.blokir}.</p>` + btn('alihkan', '', 'ALIHKAN ISU: lepas gosip artis (10 M)', 'gold', !!S.alih);
    h += S.trends.map((t, i) => `<div class="tren ${t.neg ? 'neg' : 'pos'}"><div class="t-h"><b>#${i + 1} ${ISU[t.isu][0]}</b><em>${(Math.round(t.jt * 10) / 10).toLocaleString('id-ID')} jt</em></div>
      <p>${t.akun}: ${t.buzz ? 'Saya warga biasa, saya sangat puas dengan Presiden!' : ISU[t.isu][1]}</p>
      <div class="quad">${btn('blokir', i, 'BLOKIR', 'red')}${t.neg ? btn('buzzer', i, 'BUZZER 6 M') + btn('klarifikasi', i, 'KLARIFIKASI', 'green', !S.ap) : ''}</div></div>`).join('') || '<p class="hint">Linimasa sepi. Mencurigakan.</p>';
    return h;
  },
};
