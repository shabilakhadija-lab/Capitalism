const A = n => (window.EMBED && EMBED[n]) || `assets/sprites/${n}.webp`;
const SC = n => (window.EMBED && EMBED[n]) || `assets/scenes/${n}.webp`;
const TURNS = 20; // 5 tahun x 4 triwulan

const CHARS = [
  { id: 'p_senior', n: 'Si Senior', d: 'Jaringan lama. Sorotan naik lebih pelan.', sorot: .8, def: 'Pak Harun' },
  { id: 'p_ramah', n: 'Si Ramah', d: 'Murah senyum. Citra awal tinggi.', citra: 15, def: 'Pak Budi' },
  { id: 'p_ibu', n: 'Si Teliti', d: 'Rapi arsip. KPK naik lebih pelan.', heat: .8, def: 'Bu Sari', woman: true },
  { id: 'p_jenderal', n: 'Si Tegas', d: 'Disegani. Proyek hasil +20%.', hasil: 1.2, def: 'Pak Surya' },
  { id: 'p_orator', n: 'Si Orator', d: 'Jago bicara. Konpers 2x ampuh.', konpers: 2, def: 'Pak Joko' },
];

const JABATAN = [
  { n: 'CAMAT', gaji: .2, mult: .6, gedung: 'g_pendopo' },
  { n: 'BUPATI', gaji: .5, mult: 1.2, gedung: 'gedung_sate', syarat: 50, biaya: 8 },
  { n: 'GUBERNUR', gaji: 1.2, mult: 2.4, gedung: 'g_istana', syarat: 55, biaya: 30 },
  { n: 'MENTERI', gaji: 2.5, mult: 4, gedung: 'g_dpr', syarat: 60, biaya: 80 },
];

// money: [min,max] dikali pengali jabatan -> uang gelap
const KANTOR = [
  { id: 'kerja', g: 'bersih', n: 'Program Rakyat', img: 'meja', d: 'Citra +9, ekonomi +5, sorotan -4', fx: { citra: 9, eko: 5, sorot: -4 }, t: 'Jalan desa mulus, warga senang.' },
  { id: 'blusuk', g: 'bersih', n: 'Blusukan', img: 'mik', d: 'Citra +6, sorotan -8. Biaya kecil', cost: .4, fx: { citra: 6, sorot: -8 }, t: 'Foto makan di warteg jadi trending.' },
  { id: 'konpers', g: 'bersih', n: 'Konferensi Pers', img: 'konpers', d: 'Sorotan -11, citra +3', fx: { sorot: -11, citra: 3 }, t: '"Kami berkomitmen transparan."' },
  { id: 'lawyer', g: 'aman', n: 'Sewa Pengacara', img: 'palu', d: 'Endusan KPK -16. Bayar mahal', cost: 3, fx: { heat: -16 }, t: 'Pengacara top siap pasang badan.' },
  { id: 'shred', g: 'aman', n: 'Hancurkan Berkas', img: 'shredder', d: 'KPK -10. Awas, bisa bocor!', fx: { heat: -10 }, leak: .15, t: 'Berkas jadi mi kertas.' },
  { id: 'gratif', g: 'kotor', n: 'Terima "Hadiah"', img: 'jam', d: 'Uang gelap kecil. KPK +5', money: [2, 5], fx: { heat: 5, sorot: 2 }, t: 'Pengusaha "titip salam" lewat kotak jam.' },
  { id: 'izin', g: 'kotor', n: 'Jual Beli Izin', img: 'stempel', d: 'Uang gelap sedang. KPK +8, ekonomi -3', money: [5, 9], fx: { heat: 8, citra: -3, eko: -3, sorot: 3 }, t: 'Stempel cair setelah amplop cair.' },
  { id: 'markup', g: 'kotor', n: 'Proyek Mark-Up', img: 'kardus', d: 'Uang gelap BESAR. KPK +13, ekonomi -7', money: [10, 17], fx: { heat: 13, citra: -4, eko: -7, sorot: 6 }, t: 'Aspal setipis kulit lumpia, tagihan setebal kamus.' },
];

const BISNIS = [
  { id: 'pt', k: 'legal', n: 'PT Nusantara Jaya', img: 'pt_gedung', cost: 8, inc: 1.2, d: 'Untung +1,2 M bersih' },
  { id: 'kantor', k: 'legal', n: 'Properti Perkantoran', img: 'pt_kantor', cost: 30, inc: 4.5, d: 'Untung +4,5 M bersih' },
  { id: 'cangkang', k: 'cuci', n: 'Kantor Cangkang', img: 'cangkang', cost: 4, cap: 5, d: 'Cuci s/d 5 M per triwulan. KPK +1' },
  { id: 'nominee', k: 'cuci', n: 'Nominee / Pinjam Nama', img: 'nominee', cost: 12, cap: 9, d: 'Cuci +9 M. Bisa beli aset atas nama orang lain' },
  { id: 'offshore', k: 'cuci', n: 'Pulau Tax Haven', img: 'offshore', cost: 35, cap: 25, d: 'Cuci +25 M per triwulan' },
  { id: 'gudang', k: 'ilegal', n: 'Gudang Selundupan', img: 'gudang', cost: 8, inc: 3, heat: 2, eko: 1, d: '+3 M gelap. KPK +2' },
  { id: 'logging', k: 'ilegal', n: 'Pembalakan Liar', img: 'logging', cost: 16, inc: 6, heat: 3, eko: 2, d: '+6 M gelap. KPK +3, ekonomi -2' },
  { id: 'tambang', k: 'ilegal', n: 'Tambang Ilegal', img: 'tambang', cost: 26, inc: 10, heat: 4, eko: 2, d: '+10 M gelap. KPK +4, ekonomi -2' },
  { id: 'server', k: 'ilegal', n: 'Bank Bayangan', img: 'server', cost: 55, inc: 18, heat: 5, eko: 3, d: '+18 M gelap. KPK +5, ekonomi -3' },
];

// pamer = seberapa mencolok; joy = bahagia keluarga; poin = foya
const ASET = [
  { id: 'moge', n: 'Moge', cost: .8, joy: 6 }, { id: 'sedan', n: 'Sedan Mewah', cost: 2, joy: 7 },
  { id: 'arloji', n: 'Arloji Sultan', cost: 2.5, joy: 7 }, { id: 'alphard', n: 'Alphard', cost: 3, joy: 10 },
  { id: 'suv', n: 'SUV Gagah', cost: 3.5, joy: 9 }, { id: 'jip', n: 'Jip Offroad', cost: 3.5, joy: 8 },
  { id: 'cabrio', n: 'Cabriolet', cost: 5, joy: 12 }, { id: 'rumah_joglo', n: 'Rumah Joglo', cost: 9, joy: 14 },
  { id: 'sport', n: 'Mobil Sport', cost: 13, joy: 18 }, { id: 'limo', n: 'Limusin Klasik', cost: 19, joy: 18 },
  { id: 'rumah_modern', n: 'Rumah Modern', cost: 24, joy: 22 }, { id: 'rumah_villa', n: 'Villa Tropis', cost: 40, joy: 26 },
  { id: 'rumah_istana', n: 'Istana Pribadi', cost: 90, joy: 40 },
];
const SIMPAN = [
  { id: 'brankas', n: 'Brankas Baja', cost: 3, d: 'Muat uang gelap +30 M tanpa bikin curiga' },
  { id: 'emas', n: 'Tukar Emas (10 M)', cost: 10, d: 'Uang gelap jadi emas. Tak terlacak LHKPN' },
  { id: 'jual', img: 'emas', n: 'Jual Emas (10 M)', d: 'Cairkan jadi uang gelap untuk belanja' },
];

// peta: x,y dalam persen
const KOTA = [
  { n: 'Bukittinggi', img: 'jamgadang', x: 15, y: 34, d: 'Sowan ke tokoh adat: citra +8', fx: { citra: 8 } },
  { n: 'Palembang', img: 'ampera', x: 25, y: 49, d: 'Resmikan jembatan: citra +4, komisi 3 M', fx: { citra: 4, heat: 4 }, gelap: 3 },
  { n: 'Pontianak', img: 'khatulistiwa', x: 48, y: 39, d: 'Pantau hutan: ekonomi +6, sorotan -5', fx: { eko: 6, sorot: -5 } },
  { n: 'Jakarta', img: 'monas', x: 25.5, y: 66, d: 'Lobi pusat: KPK -9, citra -2', fx: { heat: -9, citra: -2 }, cost: 2 },
  { n: 'Bandung', img: 'gedung_sate', x: 28.5, y: 80, d: 'Seminar antikorupsi: sorotan -9, citra +3', fx: { sorot: -9, citra: 3 } },
  { n: 'Semarang', img: 'sampookong', x: 33.5, y: 68, d: 'Temui saudagar: "sumbangan" 5 M', fx: { heat: 6, sorot: 2 }, gelap: 5 },
  { n: 'Yogyakarta', img: 'tugu_jogja', x: 35.5, y: 83, d: 'Makan lesehan: citra +7, keluarga +4', fx: { citra: 7, kel: 4 } },
  { n: 'Surabaya', img: 'tugu_sby', x: 41, y: 72, d: 'Buka pasar rakyat: ekonomi +7, citra +3', fx: { eko: 7, citra: 3 } },
  { n: 'Bali', img: 'ulundanu', x: 48, y: 82, d: '"Rapat kerja" + liburan: keluarga +12', fx: { kel: 12, sorot: 3 }, cost: 1 },
];

const LUAR = [
  ['singapura', 'Singapura', 2], ['petronas', 'Kuala Lumpur', 2], ['beijing', 'Beijing', 4], ['tokyo', 'Tokyo', 5],
  ['sydney', 'Sydney', 6], ['moskow', 'Moskow', 7], ['jenewa', 'Jenewa', 8], ['colosseum', 'Roma', 8],
  ['bigben', 'London', 10], ['eiffel', 'Paris', 10], ['pbb', 'New York', 12], ['whitehouse', 'Washington DC', 12],
];

const WHO = [
  { id: 'ibu', n: 'Ibunda', img: 'f_ibu' }, { id: 'pasangan', n: 'Istri', img: 'f_istri' },
  { id: 'putri', n: 'Putri', img: 'f_putri' }, { id: 'putra', n: 'Putra', img: 'f_putra' },
];
const POSTS = {
  ibu: [['emas', 'Arisan sama jeng-jeng, bawa oleh-oleh kecil ✨'], ['belanja', 'Belanja tipis-tipis buat pengajian']],
  pasangan: [['belanja', 'Me time di butik Paris. Suami terbaik!'], ['jam', 'Anniversary gift. Makasih, sayang!'], ['pesawat', 'First class itu beda ya, bestie']],
  putri: [['cabrio', 'POV: hadiah ulang tahun ke-17 #sultan'], ['gepokan', 'Unboxing uang jajan minggu ini hehe'], ['hotel', 'Staycation suite, papa yang bayar']],
  putra: [['sport', 'Mobil baru aku!! Ngebut dulu'], ['moge', 'Geber moge dikawal voorijder'], ['pesawat', 'Aku naik jet pribadi lho gaes']],
};

const MINTA = [
  { w: 'putra', a: 'sport', t: 'Pa/Ma, teman-temanku sudah punya mobil sport...', c: 13 },
  { w: 'pasangan', a: 'belanja', t: 'Tas limited edition cuma dijual bulan ini lho.', c: 3 },
  { w: 'putri', a: 'tiket', t: 'Mau nonton konser di luar negeri, kelas VVIP ya!', c: 2 },
  { w: 'ibu', a: 'paspor', t: 'Ibu pingin umrah plus jalan-jalan sekampung.', c: 5 },
  { w: 'pasangan', a: 'rumah_villa', t: 'Kita butuh villa buat healing tiap weekend.', c: 34 },
];

/* Kejadian acak. o = pilihan: [label, keterangan, efek] */
const EVENTS = [
  { n: 'KONTRAKTOR DATANG', img: 'koper', t: 'Kontraktor meninggalkan koper di ruang kerjamu. "Cuma oleh-oleh, Pak/Bu."', o: [
    ['Ambil kopernya', '+10 M gelap, KPK +10', { gelap: 10, heat: 10 }], ['Tolak & foto', 'Citra +8', { citra: 8 }]] },
  { n: 'WARTAWAN NGOTOT', img: 'mik', t: '"Dari mana uang mobil mewah keluarga Anda?"', o: [
    ['Jawab santai: warisan', 'Sorotan naik kalau asetmu mencolok', { warisan: 1 }], ['Pasang iklan di medianya', '-3 M bersih, sorotan -10', { bersih: -3, sorot: -10 }], ['No comment', 'Sorotan +8', { sorot: 8 }]] },
  { n: 'AUDIT BPK', img: 'berkas', t: 'Auditor datang memeriksa laporan proyek.', o: [
    ['Buka semua buku', 'KPK naik sesuai dosamu, citra +4', { audit: 1, citra: 4 }], ['"Berkasnya kebanjiran"', 'KPK +7, sorotan +9', { heat: 7, sorot: 9 }], ['Jamu di hotel bintang 5', '-4 M bersih, 50% aman, 50% heboh', { bersih: -4, judi: 1 }]] },
  { n: 'FLASHDISK MISTERIUS', img: 'flashdisk', t: 'Mantan staf mengancam membocorkan data keuanganmu.', o: [
    ['Bayar biar diam', '-7 M gelap, KPK +3', { gelap: -7, heat: 3, perluGelap: 7 }], ['Gertak balik', '50% aman, 50% data bocor', { judi: 1 }], ['Akui kesalahan kecil', 'Sorotan +10, KPK -6', { sorot: 10, heat: -6 }]] },
  { n: 'BANJIR BANDANG', img: 'demo_rusuh', scene: 'rusuh', t: 'Warga mengungsi. Kamera sudah siap.', o: [
    ['Turun & bantu sungguhan', '-4 M, citra +14, ekonomi +5', { bersih: -4, citra: 14, eko: 5 }], ['Foto bantuan berlogo wajahmu', 'Citra +3, sorotan +7', { citra: 3, sorot: 7 }], ['"Sunat" dana bantuan', '+6 M gelap, sorotan +16, KPK +12', { gelap: 6, sorot: 16, heat: 12, eko: -5 }]] },
  { n: 'ADIK IPAR MINTA PROYEK', img: 'legalitas', t: '"Masa keluarga sendiri nggak dikasih tender?"', o: [
    ['Kasih saja', '+5 M gelap, keluarga +8, sorotan +8', { gelap: 5, kel: 8, sorot: 8, eko: -3 }], ['Tolak halus', 'Keluarga -8, citra +4', { kel: -8, citra: 4 }]] },
  { n: 'TETANGGA KENA OTT', img: 'borgol', t: 'Pejabat sebelah diborgol KPK. Namamu ada di buku tamunya.', o: [
    ['Tiarap: stop bisnis ilegal', 'Semua usaha ilegal dimatikan, KPK -8', { tiarap: 1, heat: -8 }], ['Santai saja', 'KPK +9', { heat: 9 }]] },
  { n: 'PENGHARGAAN', img: 'lencana', t: 'Kamu dinominasikan "Pejabat Teladan". Ada biaya "administrasi".', o: [
    ['Beli penghargaannya', '-3 M, citra +12, sorotan +3', { bersih: -3, citra: 12, sorot: 3 }], ['Abaikan', 'Tidak ada apa-apa', {}]] },
];
const DEMO = { n: 'DEMO BESAR', scene: 'demo', t: 'Massa mengepung kantor. "SUARA RAKYAT!"', o: [
  ['Temui massa & dengarkan', 'Citra +10, sorotan -6, ekonomi +3', { citra: 10, sorot: -6, eko: 3 }], ['Kabur lewat pintu belakang', 'Citra -10, sorotan +10', { citra: -10, sorot: 10 }], ['Gelontorkan bansos', '-6 M bersih, citra +12', { bersih: -6, citra: 12 }]] };
