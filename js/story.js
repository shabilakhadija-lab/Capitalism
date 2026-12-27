/* Mode cerita: tokoh, hubungan, adegan bercabang, konsekuensi tertunda, epilog. */
const NAMA_REKAN = { p_senior: 'Pak Wiryo', p_ramah: 'Pak Tono', p_ibu: 'Bu Ratna', p_jenderal: 'Pak Bram', p_orator: 'Mas Dimas' };
const PERAN = { mentor: ['p_senior', 'p_ramah'], bendahara: ['p_ibu', 'p_ramah', 'p_orator'], rival: ['p_jenderal', 'p_orator', 'p_ramah'], dewan: ['p_ramah', 'p_orator', 'p_senior', 'p_jenderal', 'p_ibu'] };
const JUDUL = { mentor: 'Mensesneg', bendahara: 'Menteri Keuangan', rival: 'Ketum oposisi', dewan: 'Ketua DPR', sp: 'Pasangan', putri: 'Anak sulung', putra: 'Anak bungsu', ibu: 'Ibunda', warti: 'Pedagang pasar', darto: 'Petani', raka: 'Mahasiswa', nadia: 'Wartawan' };

function rekan() {
  const sisa = CHARS.map(c => c.id).filter(id => id !== S.c), out = {};
  for (const [peran, urut] of Object.entries(PERAN)) {
    const id = urut.find(x => sisa.includes(x)) || sisa[0];
    out[peran] = id; sisa.splice(sisa.indexOf(id), 1);
  }
  return out;
}
function tokoh(k) {
  const w = ch().woman;
  if (k === 'me') return { n: S.nama, img: S.c };
  if (PERAN[k]) { const id = rekan()[k]; return { n: NAMA_REKAN[id], img: id }; }
  return {
    sp: { n: w ? 'Mas Adi' : 'Rini', img: w ? 'f_suami' : 'f_istri' }, putri: { n: 'Kayla', img: 'f_putri' },
    putra: { n: 'Bagas', img: 'f_putra' }, ibu: { n: 'Ibunda', img: 'f_ibu' },
    warti: { n: 'Bu Warti', img: 'r_warti' }, darto: { n: 'Pak Darto', img: 'r_darto' },
    raka: { n: 'Raka', img: 'r_raka' }, nadia: { n: 'Nadia', img: 'r_nadia' },
  }[k];
}
/* {p}=Pak/Bu {o}=Papa/Mama {nama} {sp} dan nama rekan */
const isi = t => t.replace(/\{(\w+)\}/g, (_, k) => k === 'p' ? (ch().woman ? 'Bu' : 'Pak') : k === 'o' ? (ch().woman ? 'Mama' : 'Papa') : tokoh(k === 'nama' ? 'me' : k).n);
const rel = k => S.rel[k] ?? (k === 'rival' ? 35 : 50);
const ada = f => !!S.flags[f];
const punya = id => S.aset.some(a => a.id === id);

/* Pilihan: t=teks, fx=efek, g=uang gelap (dikali jabatan), rel=hubungan, set=tanda,
   q=[adegan, jeda triwulan], r=balasan, end=akhir khusus */
const C = (t, o = {}) => ({ t, ...o });
const SCENES = {
/* ---------- BABAK 1: KURSI BARU ---------- */
prolog: { judul: 'BABAK 1 • KURSI BARU', bg: 'bg_kantor', lines: [
  ['n', 'Januari 2030. Hari pertamamu di Istana. Ruangan masih bau cat, kursinya masih terbungkus plastik.'],
  ['mentor', 'Selamat datang, {p} Presiden. Saya Mensesneg. Sebelum ini saya sudah melayani tujuh atasan.'],
  ['mentor', 'Tiga pensiun dengan tenang. Empat... pensiun di Sukamiskin.'],
  ['bendahara', 'Saya pegang kas negara, {p}. Buku saya rapi. Tinggal {p} mau rapinya yang mana.'],
  ['sp', '(telepon) Gimana Istananya? Ingat ya, anak-anak mau sekolah di tempat bagus. Jangan pulang cuma bawa gaji.']],
  c: [C('"Ajari saya cara mainnya, {mentor}."', { rel: { mentor: 12, bendahara: 5 }, set: 'murid', r: [['mentor', 'Pelajaran pertama: jangan pernah serakah di depan kamera.']] }),
    C('"Saya mau kerja yang benar."', { fx: { citra: 5 }, rel: { bendahara: 8, mentor: -6, sp: -5 }, set: 'janji', r: [['mentor', 'Semua bilang begitu di hari pertama, {p}. Kita lihat di hari ke-seratus.']] }),
    C('"Yang penting semua kebagian."', { g: 2, fx: { heat: 3 }, rel: { mentor: 5, bendahara: -4 }, r: [['bendahara', 'Baik. Amplop selamat datang sudah ada di laci, {p}.']] })] },

warti1: { bg: 'bg_pasar', lines: [
  ['n', 'Blusukan pertama. Atap pasar bocor, lantainya becek.'],
  ['warti', '{p}! Sudah lima tahun kami dagang di bawah terpal. Kalau hujan, cabai saya berenang.'],
  ['warti', 'Waktu kampanye, semua janji mau bangun. Habis dilantik, semua lupa jalan ke sini.']],
  c: [C('Bangun ulang dengan anggaran jujur', { fx: { bersih: -4, citra: 10, eko: 6 }, rel: { warti: 25 }, set: 'pasar_jujur', q: ['pasar_baik', 3], r: [['warti', 'Sungguh, {p}? Saya sampai mau nangis. Tempe saya gratis buat {p} seumur hidup.']] }),
    C('Bangun, tapi nilai proyek "dibulatkan"', { g: 7, fx: { heat: 7, citra: 4 }, rel: { warti: 8, bendahara: 5 }, set: 'pasar_mark', q: ['pasar_ambruk', 4], r: [['bendahara', 'Atap baja di kertas, baja ringan di lapangan. Selisihnya saya catat di buku kedua.']] }),
    C('Jual lahan pasar untuk mal', { g: 10, fx: { heat: 6, sorot: 8, citra: -10 }, rel: { warti: -30, rival: -5 }, set: 'gusur', q: ['warti_gusur', 3], r: [['warti', 'Digusur? Terus anak saya makan apa, {p}? Mal?']] })] },

sp_gaya: { bg: 'bg_rumah', lines: [
  ['n', 'Rumah. Jam sembilan malam.'],
  ['sp', 'Tadi aku arisan sama istri-istri dan suami-suami pejabat. Cuma aku yang datang pakai tas tahun lalu.'],
  ['sp', 'Mereka nanya, "Jabatannya sudah, kok gayanya belum?"']],
  c: [C('Belikan tas baru, asal jangan difoto', { fx: { bersih: -2, kel: 10 }, rel: { sp: 15 }, set: 'manja', r: [['sp', 'Janji nggak diunggah. Paling... close friends aja.']] }),
    C('"Kita harus kelihatan biasa dulu."', { fx: { kel: -6 }, rel: { sp: -8 }, set: 'hemat', r: [['sp', 'Biasa. Aku nikah sama pejabat, hidupnya tetap biasa.']] }),
    C('Jelaskan jujur: uang kita cuma dari gaji', { fx: { kel: -3, heat: -3 }, rel: { sp: 4, ibu: 8 }, set: 'terbuka', r: [['sp', '...Ya sudah. Setidaknya aku bisa tidur nyenyak.']] })] },

darto1: { bg: 'bg_kantor', lines: [
  ['n', 'Seorang petani menunggu sejak pagi di gerbang Istana.'],
  ['darto', 'Maaf, {p}. Ada alat berat di sawah kami. Katanya sudah ada izin tambang.'],
  ['darto', 'Sawah itu warisan kakek saya. Kalau bukit di atasnya dikeruk, air kami habis.'],
  ['rival', '(berbisik) Investornya teman saya, {p}. Tanda tangan saja. Bagiannya besar.']],
  c: [C('Tanda tangani izin tambang', { g: 14, fx: { heat: 10, eko: -6, sorot: 4 }, rel: { darto: -35, rival: 15 }, set: 'izin_tambang', q: ['longsor', 5], r: [['darto', 'Jadi begitu. Saya doakan {p} tidak pernah kehilangan tanah tempat berpijak.']] }),
    C('Tolak izinnya', { fx: { citra: 8, eko: 4 }, rel: { darto: 30, rival: -15, nadia: 8 }, set: 'bela_darto', q: ['darto_panen', 6], r: [['darto', 'Gusti... terima kasih, {p}. Kami tidak akan lupa.'], ['rival', 'Sayang sekali. Saya catat ini.']] }),
    C('"Saya kaji dulu." (minta setoran dari dua pihak)', { g: 6, fx: { heat: 8, citra: -3 }, rel: { darto: -8, rival: 3 }, set: 'dua_kaki', q: ['dua_kaki', 4], r: [['mentor', 'Berdiri di dua perahu itu seni, {p}. Sampai perahunya berpisah.']] })] },

raka1: { bg: 'bg_malam', lines: [
  ['n', 'Forum kampus. Kamu diundang bicara soal integritas.'],
  ['raka', 'Saya Raka, {p}. Pertanyaan saya satu: berani nggak buka rincian anggaran ke publik?'],
  ['n', 'Ratusan ponsel merekam. Ruangan mendadak hening.']],
  c: [C('"Berani. Minggu depan saya unggah."', { fx: { citra: 10, sorot: -6, heat: 3 }, rel: { raka: 25, bendahara: -12 }, set: 'transparan', r: [['bendahara', '(WA) {p} serius?! Saya harus bikin versi ketiga dari buku itu.']] }),
    C('Jawab berputar 10 menit tanpa isi', { fx: { citra: -3 }, rel: { raka: -8 }, r: [['raka', 'Terima kasih pidatonya, {p}. Pertanyaan saya masih utuh, belum tersentuh.']] }),
    C('Suruh panitia matikan mikrofonnya', { fx: { sorot: 14, citra: -8 }, rel: { raka: -30, nadia: -6 }, set: 'bungkam', q: ['raka_viral', 2], r: [['raka', 'Mik saya boleh mati, {p}. Ponsel teman-teman saya tidak.']] })] },

/* ---------- BABAK 2: JARING LABA-LABA ---------- */
buku: { judul: 'BABAK 2 • JARING LABA-LABA', bg: 'bg_kantor', lines: [
  ['n', 'Lembur. Bendahara mengunci pintu sebelum bicara.'],
  ['bendahara', 'Ada dua buku, {p}. Satu untuk auditor. Satu lagi untuk kenyataan.'],
  ['bendahara', 'Yang kenyataan saya simpan di flashdisk. Bukan mengancam. Cuma... asuransi.'],
  ['bendahara', 'Anak saya mau kuliah kedokteran. Mahal sekali.']],
  c: [C('Tanggung biaya kuliah anaknya', { fx: { bersih: -5, heat: 2 }, rel: { bendahara: 30 }, set: 'kuliah', r: [['bendahara', '{p}... saya tidak akan melupakan ini. Sumpah.']] }),
    C('"Serahkan flashdisk itu pada saya."', { fx: { heat: -4 }, rel: { bendahara: -20 }, set: 'rampas', r: [['bendahara', 'Ini, {p}. (Kamu tidak tahu dia sudah membuat salinannya.)']] }),
    C('Hentikan buku kedua mulai sekarang', { fx: { heat: -10, kel: -4 }, rel: { bendahara: 10, mentor: -8 }, set: 'tobat_buku', r: [['bendahara', 'Jujur saja, {p}, baru kali ini saya lega.']] })] },

tawaran: { bg: 'bg_malam', lines: [
  ['rival', 'Kita ini sebenarnya cocok, {p}. Daripada saling jegal, bagaimana kalau saling isi?'],
  ['rival', 'Proyek jalan tol: saya pegang kontraktor, {p} pegang tanda tangan. Bagi dua.']],
  c: [C('Sepakat bagi dua', { g: 16, fx: { heat: 11, eko: -5 }, rel: { rival: 30, mentor: -5 }, set: 'sekutu', r: [['rival', 'Senang berbisnis. Oh ya, pertemuan ini saya... tidak rekam. Tenang saja.']] }),
    C('Tolak dengan senyum', { fx: { citra: 3 }, rel: { rival: -10, mentor: 6 }, r: [['rival', 'Penolakan yang sopan. Tetap saja penolakan.']] }),
    C('Rekam diam-diam sebagai kartu truf', { fx: { heat: 3 }, rel: { rival: -5, mentor: 8 }, set: 'rekaman_rival', r: [['mentor', 'Nah, sekarang {p} mulai paham permainan ini.']] })] },

nadia1: { bg: 'bg_malam', lines: [
  ['n', 'Sebuah kafe. Kartu pers tergantung di lehernya.'],
  ['nadia', 'Saya Nadia. Saya sedang menulis soal proyek-proyek di bawah {p}.'],
  ['nadia', 'Saya tidak cari sensasi. Saya cari angka yang tidak cocok. Dan saya sudah ketemu beberapa.']],
  c: [C('Beri wawancara terbuka', { fx: { sorot: -8, heat: 4 }, rel: { nadia: 20 }, set: 'wawancara', r: [['nadia', 'Jarang ada yang mau duduk selama ini. Akan saya tulis apa adanya.']] }),
    C('Tawarkan kontrak iklan medianya', { fx: { bersih: -4, sorot: -12 }, rel: { nadia: -15 }, set: 'suap_pers', r: [['nadia', 'Bos saya mungkin terima. Saya tidak. Catatan ini saya simpan sendiri.']] }),
    C('"Hati-hati, Mbak. Jalanan malam sepi."', { fx: { sorot: 6, citra: -4 }, rel: { nadia: -30 }, set: 'ancam', q: ['ancaman_balik', 2], r: [['nadia', 'Terima kasih. Kalimat itu juga sudah terekam.']] })] },

palu: { bg: 'ruang_rapat', lines: [
  ['dewan', '{p} Presiden, anggaran tahun depan sudah di meja. Tapi palu DPR berat sekali, ya.'],
  ['dewan', 'Teman-teman fraksi bilang, palu baru bisa diangkat kalau ada "vitamin".']],
  c: [C('Siapkan vitamin untuk semua fraksi', { fx: { bersih: -7, heat: 7, eko: -3 }, rel: { dewan: 30 }, set: 'vitamin', r: [['dewan', 'Sidang dibuka, sidang ditutup, anggaran sah. Tujuh menit!']] }),
    C('Tolak, dan bawa ke publik', { fx: { citra: 12, sorot: 5, eko: -4 }, rel: { dewan: -35, raka: 12, nadia: 10 }, set: 'lawan_dewan', q: ['dewan_balas', 3], r: [['dewan', '{p} baru saja mencari musuh berjumlah lima puluh orang.']] }),
    C('Janjikan proyek titipan untuk mereka', { g: 4, fx: { heat: 5, eko: -5 }, rel: { dewan: 15 }, set: 'titipan', r: [['dewan', 'Proyek lampu jalan di daerah tanpa listrik. Brilian, {p}!']] })] },

halal: { bg: 'bg_rumah', lines: [
  ['n', 'Kayla belum tidur. Laptopnya masih menyala.'],
  ['putri', '{o}, di kampus lagi ramai. Ada akun yang bikin daftar harta pejabat.'],
  ['putri', 'Aku lihat nama {o}. Teman-temanku nanya... uang kuliahku itu dari mana?'],
  ['putri', 'Jawab jujur ya. Uang kita halal, kan?']],
  c: [C('Jujur: "Tidak semuanya."', { fx: { kel: -10, heat: -3 }, rel: { putri: 10 }, set: 'jujur_anak', r: [['putri', '...Makasih sudah nggak bohong. Tapi aku butuh waktu, {o}.']] }),
    C('"Halal. Kamu fokus belajar saja."', { fx: { kel: 3 }, rel: { putri: 5 }, set: 'bohong_anak', r: [['putri', 'Oke. Aku percaya sama {o}. Aku bakal bela {o} di kampus.']] }),
    C('Marahi: "Tidak usah ikut campur!"', { fx: { kel: -8, sorot: 3 }, rel: { putri: -30 }, set: 'bentak', q: ['putri_pergi', 3], r: [['putri', 'Berarti jawabannya sudah jelas.']] })] },

/* ---------- BABAK 3: RETAKAN ---------- */
mentor_ott: { judul: 'BABAK 3 • RETAKAN', bg: 'bg_malam', lines: [
  ['n', 'Pukul 02.14. Ponselmu bergetar.'],
  ['mentor', 'Dengar baik-baik. Mereka di depan rumah saya. Waktu saya tidak banyak.'],
  ['mentor', 'Penyidik akan tawarkan keringanan kalau saya menyebut nama. Saya sudah tua, {p}.'],
  ['mentor', 'Siapa yang akan menghidupi keluarga saya kalau saya diam?']],
  c: [C('"Keluarga {mentor} saya yang tanggung."', { fx: { bersih: -10, heat: -6 }, rel: { mentor: 35 }, set: 'jaga_mentor', r: [['mentor', 'Kalau begitu, saya mendadak pelupa. Jaga diri, Nak.']] }),
    C('Putuskan telepon, buang SIM card', { fx: { heat: 14 }, rel: { mentor: -35 }, set: 'buang_mentor', r: [['n', 'Esok paginya, daftar saksi bertambah satu: namamu.']] }),
    C('"Katakan saja yang sebenarnya."', { fx: { heat: 9, citra: 3 }, rel: { mentor: 10 }, set: 'ikhlas', r: [['mentor', 'Hm. Ternyata kamu lain dari tujuh yang sebelumnya.']] })] },

kecelakaan: { bg: 'bg_malam', lines: [
  ['putra', '(menangis) {o}... aku nabrak gerobak. Bapak penjualnya jatuh. Banyak yang video-in.'],
  ['n', 'Di video yang beredar, pelat nomor kendaraanmu terlihat jelas.']],
  c: [C('Datang, minta maaf, tanggung semua biaya', { fx: { bersih: -3, citra: 7, sorot: 6 }, rel: { putra: 15, warti: 12 }, set: 'tanggung', r: [['warti', 'Itu suami saya, {p}. Jarang ada pejabat yang datang sendiri.'], ['putra', 'Maaf ya, {o}. Aku jalan kaki saja sebulan.']] }),
    C('"Atur" supaya sopir yang mengaku', { g: -4, fx: { heat: 8, sorot: 12 }, rel: { putra: -5, nadia: -10 }, set: 'kambing', r: [['putra', 'Jadi Pak Jono yang dibilang salah? Padahal aku yang nyetir...']] }),
    C('Kirim Bagas "sekolah" ke luar negeri', { fx: { bersih: -8, sorot: 8, citra: -8, kel: -6 }, rel: { putra: -20, sp: -10 }, set: 'ungsi', r: [['sp', 'Masalahnya hilang. Anaknya juga ikut hilang dari meja makan.']] }),
    C('Serahkan ke proses hukum seperti warga biasa', { fx: { citra: 5, sorot: 9, kel: -8 }, rel: { putra: -8, ibu: 10, warti: 8 }, set: 'tanggung', r: [['ibu', 'Berat, ya. Tapi begitu caranya anak belajar.']] })] },

aksi: { bg: 'demo', lines: [
  ['n', 'Ribuan mahasiswa di depan gerbang. Raka berdiri di atas mobil komando.'],
  ['raka', 'Kami tidak minta istana! Kami minta tahu ke mana uang kami pergi!'],
  ['rival', '(telepon) Mau saya bantu? Ada "massa tandingan". Ricuh sedikit, mereka yang disalahkan.']],
  c: [C('Temui Raka, buka dialog', { fx: { citra: 10, sorot: -8, heat: 4 }, rel: { raka: 25 }, set: 'dialog', r: [['raka', '{p} turun sendiri? Baik. Kami duduk, tapi kami tetap mencatat.']] }),
    C('Pakai massa tandingan', { fx: { sorot: 18, citra: -14, heat: 8, eko: -10 }, rel: { raka: -35, rival: 8 }, set: 'ricuh', r: [['n', 'Gas air mata. Kaca pecah. Malam itu semua berita menyebut namamu.']] }),
    C('Bagikan sembako saat demo', { fx: { bersih: -5, citra: 5, sorot: 3 }, rel: { raka: -10, warti: 6 }, r: [['raka', 'Beras bisa habis seminggu, {p}. Pertanyaan kami tidak.']] })] },

takut: { bg: 'bg_kantor', lines: [
  ['bendahara', '{p}, saya dapat surat panggilan. Kamis depan.'],
  ['bendahara', 'Saya tidak bisa tidur. Kalau saya ditahan, siapa yang jemput anak saya?']],
  c: [C('Siapkan pengacara terbaik untuknya', { fx: { bersih: -7, heat: -5 }, rel: { bendahara: 25 }, r: [['bendahara', 'Terima kasih sudah tidak meninggalkan saya sendirian.']] }),
    C('"Ingat, tanda tangan di buku itu tanda tanganmu."', { fx: { heat: -2 }, rel: { bendahara: -30 }, set: 'tekan', r: [['bendahara', 'Saya... mengerti. Sangat mengerti, {p}.']] }),
    C('"Jujurlah. Saya tidak akan menyalahkanmu."', { fx: { heat: 12 }, rel: { bendahara: 20 }, set: 'restu', r: [['bendahara', '{p} orang aneh. Tapi mungkin yang paling berani.']] })] },

ibu_sakit: { bg: 'bg_rumah', lines: [
  ['ibu', 'Duduk sini, Nak. Ibu cuma masuk angin, tidak usah panggil dokter mahal.'],
  ['ibu', 'Dulu tahun 98, bapakmu antre minyak dari subuh. Ibu jual cincin kawin buat beli beras.'],
  ['ibu', 'Ibu tidak pernah minta kamu kaya. Ibu minta kamu bisa pulang tanpa menunduk.']],
  c: [C('"Saya akan bereskan semuanya, Bu."', { fx: { heat: -5, kel: 6 }, rel: { ibu: 20 }, set: 'janji_ibu', r: [['ibu', 'Bereskan itu bukan sembunyikan, ya.']] }),
    C('Ajak Ibu liburan mewah supaya lupa', { fx: { bersih: -5, kel: 8, sorot: 5 }, rel: { ibu: -10, sp: 8 }, r: [['ibu', 'Hotelnya bagus. Tapi Ibu tetap tidak bisa tidur.']] }),
    C('"Zaman sudah beda, Bu."', { fx: { kel: -5 }, rel: { ibu: -20 }, set: 'bantah_ibu', r: [['ibu', 'Zaman beda. Penjara masih sama.']] })] },

/* ---------- BABAK 4: PERHITUNGAN ---------- */
artikel: { judul: 'BABAK 4 • PERHITUNGAN', bg: 'bg_malam', lines: [
  ['nadia', 'Tulisan saya terbit Senin, {p}. Ini kesempatan terakhir untuk hak jawab.'],
  ['nadia', 'Saya punya aliran dana, nama perusahaan, dan tanggalnya.']],
  c: [C('Beri klarifikasi apa adanya', { fx: { heat: 6, sorot: -6, citra: 4 }, rel: { nadia: 20 }, set: 'hakjawab', r: [['nadia', 'Versi {p} akan saya muat utuh. Itu janji saya.']] }),
    C('Borong semua saham medianya', { g: -20, fx: { sorot: -14, heat: 8 }, rel: { nadia: -20 }, set: 'borong', r: [['nadia', 'Medianya bisa dibeli. Blog saya tidak dijual.']] }),
    C('Biarkan saja terbit', { fx: { sorot: 14 }, r: [['n', 'Senin pagi, namamu jadi trending nomor satu. Lalu turun setelah ada artis cerai.']] })] },

warga: { bg: 'bg_pasar', lines: [
  ['n', 'Penyelidik turun ke pasar dan desa. Mereka bertanya pada orang-orang kecil.'],
  ['warti', 'Ada bapak-bapak rompi tanya soal {p}. Saya harus jawab apa?'],
  ['darto', 'Ke desa saya juga. Mereka bawa peta.']],
  c: [C('"Ceritakan apa yang kalian alami."', { calc: 'warga', r: [] }),
    C('Bagi amplop supaya mereka diam', { fx: { bersih: -6, heat: 6, sorot: 8 }, rel: { warti: -10, darto: -10 }, set: 'amplop_warga', r: [['darto', 'Amplopnya saya foto dulu, {p}. Buat kenang-kenangan.']] })] },

khianat: { bg: 'bg_kantor', lines: [['n', 'Semua orang punya harga, atau punya alasan. Hari ini tagihannya datang.']],
  c: [C('Hadapi', { calc: 'khianat', r: [] })] },

malam_akhir: { bg: 'bg_rumah', lines: [
  ['n', 'Malam menjelang akhir periode. Seluruh keluarga berkumpul.'],
  ['sp', 'Aku sudah cek. Ada penerbangan jam empat pagi. Koper sudah siap.'],
  ['putri', 'Kalau kita pergi, aku nggak akan bisa pulang lagi, kan?'],
  ['ibu', 'Ibu tidak ikut. Ibu mau dikubur di tanah sendiri.']],
  c: [C('Tetap di sini dan hadapi', { fx: { citra: 4 }, rel: { ibu: 10, putri: 8 }, set: 'bertahan', r: [['me', 'Kita pulang lewat pintu depan, atau tidak sama sekali.']] }),
    C('Siapkan jalur kabur, berjaga-jaga', { g: -12, fx: { heat: -8, sorot: 7 }, rel: { sp: 12, ibu: -15, putri: -10 }, set: 'kabur', r: [['sp', 'Paspor di brankas. Semoga tidak perlu dipakai.']] }),
    C('Datangi KPK dan akui semuanya', { set: 'mengaku', end: 'jujur', r: [['me', 'Besok pagi saya ke sana. Dengan buku yang satunya.'], ['ibu', 'Nah. Itu anak Ibu.']] })] },

pamit: { bg: 'bg_kantor', lines: [
  ['n', 'Hari terakhir periode pertama. Entah siapa yang akan menduduki kursi itu besok.'],
  ['dewan', 'Lima tahun, {p}. Ada pesan untuk sejarah?']],
  c: [C('"Jangan sampai krisis itu terulang."', { fx: { citra: 5, eko: 4 }, r: [['n', 'Kalimat yang bagus. Kamu sendiri yang tahu seberapa kamu menepatinya.']] }),
    C('"Brankasnya sudah saya kosongkan."', { fx: { sorot: 3 }, r: [['dewan', 'Hahaha! ...{p} serius, ya?']] })] },

/* ---------- KONSEKUENSI ---------- */
pasar_baik: { bg: 'bg_pasar', lines: [['warti', 'Pasarnya ramai, {p}! Omzet naik dua kali. Ini nasi uduk, jangan ditolak.']],
  c: [C('Makan bersama pedagang', { fx: { citra: 8, eko: 5, sorot: -5 }, rel: { warti: 10 }, r: [['n', 'Fotomu makan lesehan beredar. Kali ini bukan settingan.']] })] },
pasar_ambruk: { bg: 'bg_pasar', lines: [['n', 'BRAK! Atap pasar ambruk diterpa angin. Dua belas lapak hancur.'], ['warti', 'Katanya baja, {p}! Kok lemasnya kayak kerupuk kena kuah?']],
  c: [C('Ganti rugi dan bangun ulang', { fx: { bersih: -8, citra: 3, sorot: 6 }, rel: { warti: 5 }, r: [['warti', 'Kali ini saya ikut lihat tukangnya, ya.']] }),
    C('Salahkan kontraktor dan cuaca', { fx: { sorot: 14, citra: -10, heat: 7 }, rel: { warti: -25 }, r: [['nadia', '(headline) "Angin 20 km/jam Robohkan Proyek Miliaran."']] })] },
warti_gusur: { bg: 'bg_pasar', lines: [['n', 'Hari penggusuran. Bu Warti duduk di atas peti cabai, tidak mau bergeser.'], ['warti', 'Silakan angkut saya sekalian, {p}.']],
  c: [C('Batalkan dan kembalikan lahan', { fx: { bersih: -10, citra: 8 }, rel: { warti: 20 }, set: 'batal_gusur', r: [['warti', 'Masih ada hatinya ternyata.']] }),
    C('Lanjutkan penggusuran', { fx: { sorot: 14, citra: -12, eko: -6 }, rel: { warti: -30, raka: -10 }, r: [['n', 'Video Bu Warti ditonton tujuh juta kali.']] })] },
dua_kaki: { bg: 'bg_kantor', lines: [['darto', 'Kata investor, {p} sudah terima uang mereka. Kata {p}, sawah kami aman. Yang mana?'], ['rival', '(telepon) Investor saya mulai tidak sabar.']],
  c: [C('Kembalikan uang investor', { fx: { bersih: -6, heat: -4 }, rel: { darto: 20, rival: -10 }, set: 'bela_darto', r: [['darto', 'Saya terima permintaan maafnya, walau belum diucapkan.']] }),
    C('Menghilang dari keduanya', { fx: { sorot: 9, heat: 9 }, rel: { darto: -15, rival: -15 }, r: [['n', 'Dua pihak yang marah ternyata bisa sangat kompak.']] })] },
longsor: { bg: 'rusuh', lines: [['n', 'Hujan semalam. Bukit bekas tambang longsor, menimbun sawah dan sebelas rumah.'], ['darto', 'Rumah saya di bawah situ, {p}. Sekarang cuma atapnya yang kelihatan.']],
  c: [C('Cabut izin dan bangun rumah pengganti', { fx: { bersih: -10, citra: 6, eko: 3 }, rel: { darto: 18 }, set: 'cabut', r: [['darto', 'Sawahnya tidak bisa {p} ganti. Tapi ini sebuah awal.']] }),
    C('"Ini murni bencana alam."', { fx: { sorot: 15, citra: -12, heat: 8 }, rel: { darto: -20, nadia: -8, raka: -12 }, set: 'cuci_tangan', r: [['raka', '(unggahan) Alam tidak punya stempel izin, {p}.']] })] },
darto_panen: { bg: 'bg_pasar', lines: [['darto', 'Panen raya, {p}! Kalau waktu itu sawah kami dikeruk, hari ini tidak ada beras ini.']],
  c: [C('Panen bersama warga', { fx: { citra: 12, eko: 8, sorot: -8 }, rel: { darto: 10 }, r: [['n', 'Harga beras di daerahmu stabil saat daerah lain melonjak.']] })] },
raka_viral: { bg: 'bg_malam', lines: [['n', 'Video mikrofon dimatikan itu meledak. Tagar #MikMati di mana-mana.']],
  c: [C('Minta maaf secara terbuka', { fx: { sorot: -8, citra: 5 }, rel: { raka: 12 }, r: [['raka', 'Maaf diterima. Pertanyaannya masih menunggu.']] }),
    C('Sewa buzzer untuk menyerang balik', { fx: { bersih: -3, sorot: 9, citra: -5 }, rel: { raka: -15 }, r: [['n', 'Buzzer-mu salah salin teks. Semua mengunggah instruksinya sekalian.']] })] },
ancaman_balik: { bg: 'bg_malam', lines: [['nadia', 'Rekaman ancaman itu sudah di tangan dewan pers, {p}. Mau dengar ulang?']],
  c: [C('Minta maaf dan tarik ucapan', { fx: { sorot: 8, citra: -3 }, rel: { nadia: 10 }, r: [['nadia', 'Saya catat permintaan maafnya. Di paragraf dua.']] }),
    C('Sebut rekaman itu buatan AI', { fx: { sorot: 16, heat: 7 }, rel: { nadia: -15 }, r: [['n', 'Ahli forensik menyatakan rekamannya asli. Disiarkan langsung.']] })] },
dewan_balas: { bg: 'ruang_rapat', lines: [['dewan', 'Kami gulirkan Hak Angket untuk memeriksa {p}. Sekadar silaturahmi.']],
  c: [C('Buka semua data di sidang terbuka', { fx: { citra: 8, heat: 6 }, rel: { dewan: -5, nadia: 8 }, r: [['n', 'Separuh anggota pansus mendadak sakit saat datanya dibacakan.']] }),
    C('Berdamai lewat makan malam tertutup', { fx: { bersih: -6, heat: 5 }, rel: { dewan: 30 }, r: [['dewan', 'Pansus dibubarkan. Rendangnya enak sekali.']] })] },
putri_pergi: { bg: 'bg_rumah', lines: [['sp', 'Kayla tidak pulang tiga hari. Dia menginap di sekretariat mahasiswa.'], ['putri', '(pesan) Aku ikut Raka. Aku mau ada di sisi yang benar.']],
  c: [C('Jemput, minta maaf, dengarkan', { fx: { kel: 10, heat: -3 }, rel: { putri: 30, raka: 8 }, set: 'damai_putri', r: [['putri', 'Aku pulang. Tapi aku nggak akan pura-pura nggak tahu.']] }),
    C('Blokir kartu dan rekeningnya', { fx: { kel: -12, sorot: 8 }, rel: { putri: -25 }, set: 'blokir', r: [['putri', 'Nggak apa-apa. Uang itu memang bukan punyaku.']] })] },
};
const JADWAL = { 1: ['prolog'], 2: ['warti1'], 3: ['sp_gaya'], 4: ['darto1'], 5: ['raka1'], 6: ['buku'], 7: ['tawaran'], 8: ['nadia1'], 9: ['palu'], 10: ['halal'],
  11: ['mentor_ott'], 12: ['kecelakaan'], 13: ['aksi'], 14: ['takut'], 15: ['ibu_sakit'], 16: ['artikel'], 17: ['warga'], 18: ['khianat'], 19: ['malam_akhir'], 20: ['pamit'] };

/* Akibat yang bergantung pada hubungan */
const CALC = {
  warga() {
    const rata = (rel('warti') + rel('darto')) / 2;
    if (rata >= 60) { apply({ heat: -14, citra: 10, sorot: -6 }); return [['warti', 'Saya bilang: {p} yang bangunkan kami. Mereka sampai tutup buku catatannya.'], ['darto', 'Saya bilang hal yang sama. Orang baik itu dibela, {p}.']]; }
    if (rata >= 40) { apply({ heat: 3 }); return [['warti', 'Saya bilang saya cuma jual cabai.'], ['darto', 'Saya bilang apa adanya. Tidak lebih, tidak kurang.']]; }
    apply({ heat: 14, sorot: 8 }); return [['warti', 'Saya sudah cerita semuanya. Sampai harga atapnya.'], ['darto', 'Saya kasih mereka foto, tanggal, dan nomor pelat.']];
  },
  khianat() {
    const out = [];
    const cek = (k, batas, fx, baik, buruk) => { if (rel(k) < batas) { apply(fx); S.flags['khianat_' + k] = true; out.push([k, buruk]); } else out.push([k, baik]); };
    cek('bendahara', 45, { heat: 18 }, 'Di depan penyidik saya bilang: saya lupa sandi flashdisk-nya. Selamanya.', 'Maaf, {p}. Salinan flashdisk-nya sudah saya serahkan pagi tadi.');
    cek('rival', 45, { heat: ada('rekaman_rival') ? 0 : 9, sorot: ada('rekaman_rival') ? 0 : 8 }, 'Tenang. Kalau {p} jatuh, saya ikut terseret.', ada('rekaman_rival') ? 'Saya mau buka suara, tapi... {p} punya rekaman itu. Baiklah, saya diam.' : 'Saya baru saja memberi keterangan. Ini bukan urusan pribadi. Oke, sedikit pribadi.');
    cek('mentor', 35, { heat: 10 }, 'Dari balik jeruji saya titip salam. Ingatan saya tetap buruk.', 'Saya sudah sebut namamu, Nak. Kamu yang meninggalkan saya duluan.');
    return out;
  },
};

/* ---------- mesin dialog ---------- */
const Story = (() => {
  let scene, id, lines, i, after, done, timer, full, typing = false, kiri, kanan;
  const el = s => document.querySelector(s);
  const bgUrl = n => (/^(bg_|k_|demo|rusuh)/.test(n) ? SC(n) : A(n));
  function open(sceneId, cb) {
    scene = SCENES[sceneId]; id = sceneId; done = cb; lines = scene.lines; i = 0; after = false; kiri = null; kanan = null;
    el('#sBg').src = bgUrl(scene.bg); el('#sBg').classList.toggle('obj', scene.bg === 'ruang_rapat');
    el('#sChap').textContent = scene.judul || ''; el('#sL').className = el('#sR').className = 'por';
    el('#story').classList.add('on'); if (scene.judul) Snd.sfx.stempel();
    show();
  }
  function show() {
    el('#sChoices').innerHTML = '';
    const [who, raw] = lines[i]; full = isi(raw);
    const box = el('#sName');
    if (who === 'n') { box.textContent = ''; el('#sBox').classList.add('nar'); }
    else {
      el('#sBox').classList.remove('nar');
      const t = tokoh(who); box.textContent = t.n;
      const side = who === 'me' ? '#sL' : '#sR', por = el(side);
      por.src = A(t.img); por.className = 'por on';
      el('#sL').classList.toggle('dim', side !== '#sL'); el('#sR').classList.toggle('dim', side !== '#sR');
    }
    clearInterval(timer); typing = true; let n = 0; el('#sText').textContent = ''; el('#sNext').style.visibility = 'hidden';
    timer = setInterval(() => { n += 2; el('#sText').textContent = full.slice(0, n); if (n % 8 === 0) Snd.sfx.ketik(); if (n >= full.length) ready(); }, 28);
  }
  function ready() {
    clearInterval(timer); typing = false; el('#sText').textContent = full;
    if (!after && i === lines.length - 1) choices(); else el('#sNext').style.visibility = 'visible';
  }
  function choices() {
    el('#sChoices').innerHTML = scene.c.map((c, k) => {
      const perlu = -((c.fx && c.fx.bersih) || 0) - ((c.fx && c.fx.gelap) || 0) - (c.g < 0 ? c.g : 0);
      const miskin = perlu > 0 && S.bersih + S.gelap < perlu;
      return `<button class="btn" data-k="${k}" ${miskin ? 'disabled' : ''}>${isi(c.t)}${perlu > 0 ? `<small>perlu ${rp(perlu)}</small>` : ''}</button>`;
    }).join('');
  }
  function choose(k) {
    const c = scene.c[k]; let extra = [];
    if (c.fx) apply(c.fx);
    if (c.g) { apply({ gelap: c.g > 0 ? c.g * jab().mult * (ch().hasil || 1) : c.g }); if (c.g > 0) { Snd.sfx.uang(); rain('gepokan'); } }
    for (const [who, v] of Object.entries(c.rel || {})) {
      S.rel[who] = clamp(rel(who) + v);
      toast(`${tokoh(who).n}: ${v > 0 ? 'hubungan membaik' : 'kecewa padamu'}`);
    }
    if (c.set) S.flags[c.set] = true;
    if (c.q) S.queue.push({ id: c.q[0], t: S.turn + c.q[1] });
    if (c.calc) extra = CALC[c.calc]();
    S.jurnal.unshift({ q: S.turn, id, t: isi(c.t) }); S.jurnal.length = Math.min(30, S.jurnal.length);
    S.pending.shift(); save(); render();
    scene.ending = c.end || null; after = true; lines = [...(c.r || []), ...extra]; i = 0;
    if (lines.length) show(); else close();
  }
  function tap() {
    if (typing) return ready();
    if (el('#sChoices').innerHTML) return;
    Snd.sfx.klik();
    if (i < lines.length - 1) { i++; show(); } else close();
  }
  function close() { el('#story').classList.remove('on'); const d = done; done = null; const end = scene.ending; if (d) d(end); }

  /* mainkan semua adegan yang tertunda, lalu lanjutkan */
  function run(then) {
    if (!S.pending.length) return then && then();
    open(S.pending[0], end => {
      if (end) return ending(end);
      if (S.heat >= 100) return ending('ott');
      if (S.sorot >= 100) return ending('viral');
      if (S.eko <= 0) return ending('krisis');
      save(); render(); run(then);
    });
  }
  /* dipanggil di awal tiap triwulan */
  function siapkan() {
    const due = S.queue.filter(x => x.t <= S.turn).map(x => x.id);
    S.queue = S.queue.filter(x => x.t > S.turn);
    S.pending.push(...due, ...(JADWAL[S.turn] || []).filter(x => !S.jurnal.some(j => j.id === x)));
  }
  el('#story').addEventListener('click', e => {
    const b = e.target.closest('button[data-k]');
    e.stopPropagation();
    if (b) { if (!b.disabled) { Snd.sfx.klik(); choose(+b.dataset.k); } } else tap();
  });
  const active = () => el('#story').classList.contains('on');
  const reset = () => { clearInterval(timer); el('#story').classList.remove('on'); done = null; };
  return { run, siapkan, active, reset };
})();

/* ---------- epilog ---------- */
function epilog(kind) {
  const jatuh = kind === 'ott' || kind === 'viral';
  const list = [
    ['sp', rel('sp') >= 55 ? (jatuh ? 'Setia menjenguk tiap Selasa, membawa sayur asem.' : 'Masih di sisimu, dan akhirnya berhenti membandingkan tas.') : (jatuh ? 'Mengajukan cerai sebelum sidang pertama.' : 'Tinggal serumah, bicara seperlunya.')],
    ['putri', ada('blokir') || rel('putri') < 35 ? 'Mengganti nama belakangnya. Kini pengacara antikorupsi.' : ada('jujur_anak') || ada('damai_putri') ? 'Lulus, dan bilang kejujuranmu yang terlambat tetap berarti.' : ada('bohong_anak') && jatuh ? 'Masih ingat jawabanmu malam itu. Belum mau bicara.' : 'Menjadi influencer. Masih suka pamer.'],
    ['putra', ada('ungsi') ? 'Menetap di luar negeri. Menelepon hanya saat uang habis.' : ada('tanggung') ? 'Belajar bertanggung jawab. Sekarang naik sepeda.' : 'Koleksi kendaraannya tinggal miniatur.'],
    ['ibu', kind === 'jujur' ? 'Bangga. Menunggumu di teras sampai kamu pulang.' : jatuh ? 'Jatuh sakit melihat berita. Masih mendoakanmu.' : rel('ibu') >= 60 ? 'Tidur nyenyak, percaya anaknya pulang tanpa menunduk.' : 'Lebih sering diam saat kamu berkunjung.'],
    ['warti', rel('warti') >= 60 ? 'Lapaknya kini tiga. Fotomu dipajang di atas timbangan.' : rel('warti') < 30 ? 'Pindah jualan di trotoar. Namamu jadi bahan sumpah serapah.' : 'Tetap jual cabai. Pejabat datang dan pergi.'],
    ['darto', ada('cuci_tangan') || rel('darto') < 30 ? 'Kehilangan sawah. Kini buruh di kota.' : ada('bela_darto') ? 'Sawahnya jadi lumbung padi percontohan.' : 'Masih menunggu ganti rugi yang dijanjikan.'],
    ['raka', rel('raka') >= 60 ? 'Menjadi stafmu yang paling cerewet, lalu pejabat yang bersih.' : ada('ricuh') ? 'Pincang sejak malam itu. Tidak berhenti bersuara.' : 'Maju di pemilihan. Lawannya gentar.'],
    ['nadia', ada('ancam') || jatuh ? 'Liputannya tentangmu memenangkan penghargaan.' : ada('borong') ? 'Mendirikan media sendiri. Berkasmu masih di lacinya.' : 'Masih mencari angka yang tidak cocok.'],
    ['bendahara', ada('khianat_bendahara') ? 'Menjadi saksi mahkota dan menulis buku laris.' : ada('kuliah') ? 'Anaknya jadi dokter. Ia pensiun dan menanam anggrek.' : 'Mengundurkan diri diam-diam.'],
  ];
  modal('<h2>NASIB MEREKA</h2>' + list.map(([k, t]) => `<div class="card"><img src="${A(tokoh(k).img)}"><div class="c">${tokoh(k).n}<div class="d">${isi(t)}</div></div></div>`).join('') + '<button class="btn gold" data-a="close">TUTUP</button>');
}
