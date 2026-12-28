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
/* {p}=Pak/Bu {bapak}=Bapak/Ibu {bd}=sapaan bendahara {o}=Papa/Mama {nama} {sp} dan nama rekan */
const isi = t => t.replace(/\{(\w+)\}/g, (_, k) => k === 'p' ? (ch().woman ? 'Bu' : 'Pak') : k === 'o' ? (ch().woman ? 'Mama' : 'Papa') : k === 'bapak' ? (ch().woman ? 'Ibu' : 'Bapak') : k === 'bd' ? (tokoh('bendahara').img === 'p_ibu' ? 'Ibu' : 'Bapak') : tokoh(k === 'nama' ? 'me' : k).n);
const rel = k => S.rel[k] ?? (k === 'rival' ? 35 : 50);
const ada = f => !!S.flags[f];
const punya = id => S.aset.some(a => a.id === id);

/* Pilihan: t=teks, fx=efek, g=uang gelap (dikali jabatan), rel=hubungan, set=tanda,
   q=[adegan, jeda triwulan], r=balasan, end=akhir khusus */
const C = (t, o = {}) => ({ t, ...o });
const SCENES = {
/* ---------- BABAK 1: KURSI BARU ---------- */
prolog: { judul: 'BABAK 1 • KURSI BARU', bg: 'bg_kantor', lines: [
  ['n', 'Januari 2030. Hari pertamamu di Istana. Cat di ruangan itu bahkan belum kering. Sebagian kursi masih terbungkus plastik.'],
  ['mentor', 'Selamat datang, {p} Presiden. Saya Mensesneg. Sebelum {bapak}, saya sudah mendampingi tujuh presiden.'],
  ['mentor', 'Tiga mengakhiri masa jabatan dengan tenang. Empat lainnya berakhir di penjara.'],
  ['bendahara', 'Saya mengelola keuangan negara, {p}. Semua catatan sudah tersusun. Tinggal bagaimana {bapak} ingin menjalankannya.'],
  ['sp', '(telepon) Bagaimana keadaan Istana? Ingat, anak-anak ingin sekolah di tempat yang bagus. Jangan sampai kita hanya mengandalkan gaji.']],
  c: [C('"Tolong beri tahu saya bagaimana keadaan di sini, {mentor}."', { rel: { mentor: 12, bendahara: 5 }, set: 'murid', r: [['mentor', 'Pelajaran pertama: jangan sampai tindakan kita menjadi bahan pemberitaan.']] }),
    C('"Saya mau kerja yang benar."', { fx: { citra: 5 }, rel: { bendahara: 8, mentor: -6, sp: -5 }, set: 'janji', r: [['mentor', 'Semua orang mengatakan hal yang sama pada hari pertama, {p}. Kita lihat apakah {bapak} masih berpegang pada janji itu seratus hari lagi.']] }),
    C('"Pastikan semua pihak mendapat bagian."', { g: 2, fx: { heat: 3 }, rel: { mentor: 5, bendahara: -4 }, r: [['bendahara', 'Baik, {p}. Ada sedikit tanda sambutan di laci meja {bapak}.']] })] },

warti1: { bg: 'bg_pasar', lines: [
  ['n', 'Ini kunjungan pertamamu ke pasar. Atapnya bocor dan lantainya becek.'],
  ['warti', '{p}! Sudah lima tahun kami berjualan di bawah terpal. Kalau hujan turun, dagangan saya kebanjiran.'],
  ['warti', 'Waktu kampanye, semua calon berjanji akan memperbaiki pasar ini. Setelah terpilih, tidak ada yang datang lagi.']],
  c: [C('Bangun kembali pasar dengan anggaran yang transparan', { fx: { bersih: -4, citra: 10, eko: 6 }, rel: { warti: 25 }, set: 'pasar_jujur', q: ['pasar_baik', 3], r: [['warti', 'Benarkah, {p}? Saya sampai terharu. Mulai sekarang, tempe dari kios saya gratis untuk {bapak}!']] }),
    C('Bangun pasar, tetapi naikkan nilai anggarannya', { g: 7, fx: { heat: 7, citra: 4 }, rel: { warti: 8, bendahara: 5 }, set: 'pasar_mark', q: ['pasar_ambruk', 4], r: [['bendahara', 'Di laporan tertulis atap baja, tetapi yang dipasang justru bahan yang lebih murah. Selisih dananya masuk ke catatan terpisah.']] }),
    C('Alihkan lahan pasar untuk pembangunan mal', { g: 10, fx: { heat: 6, sorot: 8, citra: -10 }, rel: { warti: -30, rival: -5 }, set: 'gusur', q: ['warti_gusur', 3], r: [['warti', 'Kalau pasar ini digusur, bagaimana saya menghidupi anak-anak, {p}? Apa mereka bisa makan dari mal?']] })] },

sp_gaya: { bg: 'bg_rumah', lines: [
  ['n', 'Di rumah, pukul sembilan malam.'],
  ['sp', 'Tadi aku ikut arisan bersama keluarga pejabat. Cuma aku yang masih memakai tas tahun lalu.'],
  ['sp', 'Mereka bertanya, "Suamimu sudah jadi pejabat, kenapa penampilanmu masih biasa saja?"']],
  c: [C('Belikan tas baru, asal jangan difoto', { fx: { bersih: -2, kel: 10 }, rel: { sp: 15 }, set: 'manja', r: [['sp', 'Aku janji tidak akan mengunggahnya. Paling hanya kubagikan ke teman dekat.']] }),
    C('"Kita harus tetap hidup sederhana."', { fx: { kel: -6 }, rel: { sp: -8 }, set: 'hemat', r: [['sp', 'Sederhana terus. Aku menikah dengan pejabat, tapi hidup kita tetap seperti ini.']] }),
    C('Jelaskan jujur: uang kita cuma dari gaji', { fx: { kel: -3, heat: -3 }, rel: { sp: 4, ibu: 8 }, set: 'terbuka', r: [['sp', '...Ya sudah. Setidaknya aku bisa tidur nyenyak.']] })] },

darto1: { bg: 'bg_kantor', lines: [
  ['n', 'Seorang petani sudah menunggu sejak pagi di gerbang Istana.'],
  ['darto', 'Maaf, {p}. Ada alat berat yang mulai bekerja di dekat sawah kami. Katanya, perusahaan sudah mendapat izin tambang.'],
  ['darto', 'Sawah itu warisan kakek saya. Kalau bukit di atasnya dikeruk, sumber air kami bisa hilang.'],
  ['rival', '(berbisik) Investor itu teman saya, {p}. {bapak} tinggal menandatangani izinnya. Keuntungan untuk kita besar.']],
  c: [C('Tanda tangani izin tambang', { g: 14, fx: { heat: 10, eko: -6, sorot: 4 }, rel: { darto: -35, rival: 15 }, set: 'izin_tambang', q: ['longsor', 5], r: [['darto', 'Jadi begitu. Saya doakan {p} tidak pernah kehilangan tanah tempat berpijak.']] }),
    C('Tolak izinnya', { fx: { citra: 8, eko: 4 }, rel: { darto: 30, rival: -15, nadia: 8 }, set: 'bela_darto', q: ['darto_panen', 6], r: [['darto', 'Gusti... terima kasih, {p}. Kami tidak akan lupa.'], ['rival', 'Sayang sekali. Saya catat ini.']] }),
    C('"Saya pelajari dulu." (minta setoran dari dua pihak)', { g: 6, fx: { heat: 8, citra: -3 }, rel: { darto: -8, rival: 3 }, set: 'dua_kaki', q: ['dua_kaki', 4], r: [['mentor', 'Berusaha menyenangkan dua pihak sekaligus memang sulit, {p}. Cepat atau lambat, salah satunya akan tahu.']] })] },

raka1: { bg: 'bg_malam', lines: [
  ['n', 'Kamu menghadiri forum di sebuah kampus untuk berbicara tentang integritas.'],
  ['raka', 'Nama saya Raka, {p}. Saya hanya ingin bertanya: apakah {bapak} berani membuka rincian anggaran kepada masyarakat?'],
  ['n', 'Ratusan orang mengangkat ponsel untuk merekam. Ruangan mendadak sunyi.']],
  c: [C('"Berani. Minggu depan saya unggah."', { fx: { citra: 10, sorot: -6, heat: 3 }, rel: { raka: 25, bendahara: -12 }, set: 'transparan', r: [['bendahara', '(pesan) {p}, {bapak} serius? Kalau begitu, saya harus menyiapkan laporan yang sebenarnya.']] }),
    C('Berikan jawaban panjang tanpa menjawab pertanyaan', { fx: { citra: -3 }, rel: { raka: -8 }, r: [['raka', 'Terima kasih atas penjelasannya, {p}. Namun, pertanyaan saya belum juga dijawab.']] }),
    C('Minta panitia mematikan mikrofon Raka', { fx: { sorot: 14, citra: -8 }, rel: { raka: -30, nadia: -6 }, set: 'bungkam', q: ['raka_viral', 2], r: [['raka', 'Mikrofon saya boleh dimatikan, {p}. Tapi teman-teman saya tetap merekam.']] })] },

/* ---------- BABAK 2: JARING LABA-LABA ---------- */
buku: { judul: 'BABAK 2 • JARING LABA-LABA', bg: 'bg_kantor', lines: [
  ['n', 'Malam semakin larut. Menteri Keuangan mengunci pintu sebelum mulai bicara.'],
  ['bendahara', 'Ada dua laporan keuangan, {p}. Satu untuk pemeriksaan. Satu lagi berisi catatan yang sebenarnya.'],
  ['bendahara', 'Catatan yang sebenarnya saya simpan di flashdisk. Bukan untuk mengancam {bapak}. Saya hanya ingin berjaga-jaga.'],
  ['bendahara', 'Anak saya ingin kuliah kedokteran. Biayanya sangat besar.']],
  c: [C('Tawarkan untuk membiayai kuliah anaknya', { fx: { bersih: -5, heat: 2 }, rel: { bendahara: 30 }, set: 'kuliah', r: [['bendahara', '{p}... saya tidak akan melupakan ini. Sumpah.']] }),
    C('"Serahkan flashdisk itu pada saya."', { fx: { heat: -4 }, rel: { bendahara: -20 }, set: 'rampas', r: [['bendahara', 'Ini flashdisk-nya, {p}. (Kamu tidak tahu bahwa ia sudah membuat salinannya.)']] }),
    C('Hentikan buku kedua mulai sekarang', { fx: { heat: -10, kel: -4 }, rel: { bendahara: 10, mentor: -8 }, set: 'tobat_buku', r: [['bendahara', 'Jujur saja, {p}, baru kali ini saya lega.']] })] },

tawaran: { bg: 'bg_malam', lines: [
  ['rival', 'Sebenarnya kita bisa bekerja sama, {p}. Daripada terus berselisih, bagaimana kalau kita saling membantu?'],
  ['rival', 'Saya punya kontraktor untuk proyek jalan tol. {bapak} tinggal menyetujui proyeknya. Keuntungannya kita bagi dua.']],
  c: [C('Sepakat bagi dua', { g: 16, fx: { heat: 11, eko: -5 }, rel: { rival: 30, mentor: -5 }, set: 'sekutu', r: [['rival', 'Senang bisa bekerja sama. Oh ya, pertemuan ini tidak saya rekam. {bapak} tidak perlu khawatir.']] }),
    C('Tolak dengan senyum', { fx: { citra: 3 }, rel: { rival: -10, mentor: 6 }, r: [['rival', '{bapak} menolak dengan sopan. Namun, tetap saja jawabannya tidak.']] }),
    C('Rekam diam-diam sebagai kartu truf', { fx: { heat: 3 }, rel: { rival: -5, mentor: 8 }, set: 'rekaman_rival', r: [['mentor', 'Nah, sekarang {p} mulai mengerti bagaimana orang-orang di sekitar kekuasaan bekerja.']] })] },

nadia1: { bg: 'bg_malam', lines: [
  ['n', 'Di sebuah kafe, seorang wartawan duduk dengan kartu pers tergantung di lehernya.'],
  ['nadia', 'Nama saya Nadia. Saya sedang menyelidiki sejumlah proyek selama pemerintahan {bapak}.'],
  ['nadia', 'Saya tidak sedang mencari sensasi. Saya memeriksa data anggaran. Ada beberapa angka yang tidak sesuai.']],
  c: [C('Beri wawancara terbuka', { fx: { sorot: -8, heat: 4 }, rel: { nadia: 20 }, set: 'wawancara', r: [['nadia', 'Tidak banyak pejabat yang bersedia diwawancarai selama ini. Saya akan menulis hasilnya sesuai fakta.']] }),
    C('Tawarkan kerja sama iklan kepada medianya', { fx: { bersih: -4, sorot: -12 }, rel: { nadia: -15 }, set: 'suap_pers', r: [['nadia', 'Pemimpin redaksi mungkin tertarik. Namun, saya tidak. Semua catatan ini tetap saya simpan.']] }),
    C('"Sebaiknya Mbak berhati-hati kalau pulang malam."', { fx: { sorot: 6, citra: -4 }, rel: { nadia: -30 }, set: 'ancam', q: ['ancaman_balik', 2], r: [['nadia', 'Terima kasih atas peringatannya. Perkataan {bapak} tadi juga sudah terekam.']] })] },

palu: { bg: 'ruang_rapat', lines: [
  ['dewan', '{p} Presiden, anggaran tahun depan sudah siap dibahas. Namun, sepertinya persetujuan DPR tidak akan mudah didapat.'],
  ['dewan', 'Beberapa anggota fraksi meminta imbalan sebelum menyetujui anggaran.']],
  c: [C('Berikan imbalan kepada semua fraksi', { fx: { bersih: -7, heat: 7, eko: -3 }, rel: { dewan: 30 }, set: 'vitamin', r: [['dewan', 'Sidang dibuka, sidang ditutup, anggaran disahkan. Hanya tujuh menit!']] }),
    C('Tolak, dan bawa ke publik', { fx: { citra: 12, sorot: 5, eko: -4 }, rel: { dewan: -35, raka: 12, nadia: 10 }, set: 'lawan_dewan', q: ['dewan_balas', 3], r: [['dewan', '{p}, keputusan ini bisa membuat {bapak} berhadapan dengan lima puluh anggota DPR.']] }),
    C('Janjikan proyek titipan untuk mereka', { g: 4, fx: { heat: 5, eko: -5 }, rel: { dewan: 15 }, set: 'titipan', r: [['dewan', 'Proyek lampu jalan di daerah yang bahkan belum memiliki aliran listrik. Ide yang luar biasa, {p}!']] })] },

halal: { bg: 'bg_rumah', lines: [
  ['n', 'Kayla masih terjaga. Laptopnya masih menyala.'],
  ['putri', '{o}, di kampus sedang ramai dibicarakan. Ada akun yang mengunggah daftar kekayaan para pejabat.'],
  ['putri', 'Aku melihat nama {o} di daftar itu. Teman-temanku mulai bertanya, dari mana uang kuliahku berasal.'],
  ['putri', 'Tolong jawab jujur. Uang yang kita pakai selama ini berasal dari sumber yang benar, kan?']],
  c: [C('Jujur: "Tidak semuanya."', { fx: { kel: -10, heat: -3 }, rel: { putri: 10 }, set: 'jujur_anak', r: [['putri', '...Makasih sudah nggak bohong. Tapi aku butuh waktu, {o}.']] }),
    C('"Uangnya halal. Kamu tidak perlu memikirkan hal itu. Fokus saja pada kuliahmu."', { fx: { kel: 3 }, rel: { putri: 5 }, set: 'bohong_anak', r: [['putri', 'Oke. Aku percaya sama {o}. Aku bakal bela {o} di kampus.']] }),
    C('Marahi: "Tidak usah ikut campur!"', { fx: { kel: -8, sorot: 3 }, rel: { putri: -30 }, set: 'bentak', q: ['putri_pergi', 3], r: [['putri', 'Kalau begitu, aku sudah tahu jawabannya.']] })] },

/* ---------- BABAK 3: RETAKAN ---------- */
mentor_ott: { judul: 'BABAK 3 • RETAKAN', bg: 'bg_malam', lines: [
  ['n', 'Pukul 02.14. Ponselmu tiba-tiba berdering.'],
  ['mentor', 'Dengarkan saya baik-baik. Penyidik sudah berada di depan rumah. Saya tidak punya banyak waktu.'],
  ['mentor', 'Penyidik menawarkan keringanan hukuman jika saya bersedia menyebut nama-nama yang terlibat. Saya sudah tua, {p}.'],
  ['mentor', 'Siapa yang akan menanggung kebutuhan keluarga saya jika saya memilih diam?']],
  c: [C('"Saya akan membantu keluarga Anda, {mentor}."', { fx: { bersih: -10, heat: -6 }, rel: { mentor: 35 }, set: 'jaga_mentor', r: [['mentor', 'Kalau begitu, saya tidak ingat apa-apa. Jaga diri baik-baik, Nak.']] }),
    C('Akhiri telepon dan buang kartu SIM', { fx: { heat: 14 }, rel: { mentor: -35 }, set: 'buang_mentor', r: [['n', 'Keesokan paginya, namamu masuk dalam daftar saksi.']] }),
    C('"Katakan saja yang sebenarnya."', { fx: { heat: 9, citra: 3 }, rel: { mentor: 10 }, set: 'ikhlas', r: [['mentor', 'Hm. Ternyata kamu berbeda dari tujuh presiden sebelumnya.']] })] },

kecelakaan: { bg: 'bg_malam', lines: [
  ['putra', '(menangis) {o}... aku menabrak gerobak. Penjualnya sampai terjatuh. Banyak orang merekam kejadian itu.'],
  ['n', 'Dalam video yang beredar, nomor kendaraanmu terlihat jelas.']],
  c: [C('Datangi korban, minta maaf, dan tanggung biaya pengobatan serta kerugiannya', { fx: { bersih: -3, citra: 7, sorot: 6 }, rel: { putra: 15, warti: 12 }, set: 'tanggung', r: [['warti', 'Itu suami saya, {p}. Tidak banyak pejabat yang mau datang sendiri untuk meminta maaf.'], ['putra', 'Maaf, {o}. Mulai besok aku akan berjalan kaki selama sebulan.']] }),
    C('Minta sopir mengaku sebagai pengemudi', { g: -4, fx: { heat: 8, sorot: 12 }, rel: { putra: -5, nadia: -10 }, set: 'kambing', r: [['putra', 'Jadi Pak Jono yang harus menanggung kesalahan ini? Padahal aku yang mengemudi.']] }),
    C('Kirim Bagas ke luar negeri dengan alasan melanjutkan sekolah', { fx: { bersih: -8, sorot: 8, citra: -8, kel: -6 }, rel: { putra: -20, sp: -10 }, set: 'ungsi', r: [['sp', 'Masalahnya mungkin selesai. Namun, sejak itu Bagas tidak pernah lagi makan bersama keluarga.']] }),
    C('Serahkan ke proses hukum seperti warga biasa', { fx: { citra: 5, sorot: 9, kel: -8 }, rel: { putra: -8, ibu: 10, warti: 8 }, set: 'tanggung', r: [['ibu', 'Memang berat. Namun, anak harus belajar bertanggung jawab atas perbuatannya.']] })] },

aksi: { bg: 'demo', lines: [
  ['n', 'Ribuan mahasiswa berkumpul di depan gerbang Istana. Raka berdiri di atas mobil komando.'],
  ['raka', 'Kami tidak meminta apa-apa dari Istana! Kami hanya ingin tahu ke mana uang rakyat digunakan!'],
  ['rival', '(telepon) Perlu bantuan? Saya bisa mengerahkan kelompok tandingan. Kalau terjadi keributan, mahasiswa yang akan disalahkan.']],
  c: [C('Temui Raka, buka dialog', { fx: { citra: 10, sorot: -8, heat: 4 }, rel: { raka: 25 }, set: 'dialog', r: [['raka', '{bapak} bersedia menemui kami langsung? Baik. Kami mau berdialog, tetapi semua tuntutan tetap harus dicatat.']] }),
    C('Pakai massa tandingan', { fx: { sorot: 18, citra: -14, heat: 8, eko: -10 }, rel: { raka: -35, rival: 8 }, set: 'ricuh', r: [['n', 'Gas air mata. Kaca pecah. Malam itu semua berita menyebut namamu.']] }),
    C('Bagikan bantuan bahan pokok kepada peserta demonstrasi', { fx: { bersih: -5, citra: 5, sorot: 3 }, rel: { raka: -10, warti: 6 }, r: [['raka', 'Beras mungkin habis dalam seminggu, {p}. Namun, pertanyaan kami tidak akan hilang.']] })] },

takut: { bg: 'bg_kantor', lines: [
  ['bendahara', '{p}, saya menerima surat panggilan. Saya diminta datang Kamis depan.'],
  ['bendahara', 'Saya tidak bisa tidur. Kalau saya ditahan, siapa yang akan mengurus anak saya?']],
  c: [C('Siapkan pengacara terbaik untuknya', { fx: { bersih: -7, heat: -5 }, rel: { bendahara: 25 }, r: [['bendahara', 'Terima kasih sudah tidak meninggalkan saya sendirian.']] }),
    C('"Ingat, nama dan tanda tangan di laporan itu milik {bd} sendiri."', { fx: { heat: -2 }, rel: { bendahara: -30 }, set: 'tekan', r: [['bendahara', 'Saya mengerti, {p}. Saya benar-benar mengerti.']] }),
    C('"Jujurlah. Saya tidak akan menyalahkanmu."', { fx: { heat: 12 }, rel: { bendahara: 20 }, set: 'restu', r: [['bendahara', '{p}, sikap {bapak} tidak seperti kebanyakan pejabat. Mungkin justru itu yang membuat {bapak} berani.']] })] },

ibu_sakit: { bg: 'bg_rumah', lines: [
  ['ibu', 'Duduklah di sini, Nak. Ibu hanya kurang enak badan. Tidak perlu memanggil dokter mahal-mahal.'],
  ['ibu', 'Pada 1998, bapakmu harus mengantre minyak sejak subuh. Ibu bahkan menjual cincin kawin untuk membeli beras.'],
  ['ibu', 'Ibu tidak pernah meminta kamu menjadi orang kaya. Ibu hanya ingin kamu bisa pulang dengan kepala tegak.']],
  c: [C('"Saya akan bereskan semuanya, Bu."', { fx: { heat: -5, kel: 6 }, rel: { ibu: 20 }, set: 'janji_ibu', r: [['ibu', 'Bereskan itu bukan sembunyikan, ya.']] }),
    C('Ajak Ibu berlibur mewah agar ia melupakan masalah', { fx: { bersih: -5, kel: 8, sorot: 5 }, rel: { ibu: -10, sp: 8 }, r: [['ibu', 'Hotel itu memang bagus. Namun, Ibu tetap tidak bisa tidur nyenyak.']] }),
    C('"Zaman sudah beda, Bu."', { fx: { kel: -5 }, rel: { ibu: -20 }, set: 'bantah_ibu', r: [['ibu', 'Zamannya memang sudah berubah. Namun, penjara tetaplah penjara.']] })] },

/* ---------- BABAK 4: PERHITUNGAN ---------- */
artikel: { judul: 'BABAK 4 • PERHITUNGAN', bg: 'bg_malam', lines: [
  ['nadia', 'Laporan saya akan terbit hari Senin, {p}. Ini kesempatan terakhir bagi {bapak} untuk memberikan tanggapan.'],
  ['nadia', 'Saya memiliki catatan aliran dana, nama perusahaan yang terlibat, dan tanggal transaksinya.']],
  c: [C('Beri klarifikasi apa adanya', { fx: { heat: 6, sorot: -6, citra: 4 }, rel: { nadia: 20 }, set: 'hakjawab', r: [['nadia', 'Saya akan memuat seluruh penjelasan {bapak} tanpa mengubah isinya. Itu janji saya.']] }),
    C('Beli seluruh saham perusahaan medianya', { g: -20, fx: { sorot: -14, heat: 8 }, rel: { nadia: -20 }, set: 'borong', r: [['nadia', 'Perusahaan media itu mungkin bisa dibeli. Namun, tulisan saya tidak bisa dibeli.']] }),
    C('Biarkan saja terbit', { fx: { sorot: 14 }, r: [['n', 'Senin pagi, namamu menjadi topik paling banyak dibicarakan. Beberapa jam kemudian, perhatian publik beralih ke kabar perceraian seorang artis.']] })] },

warga: { bg: 'bg_pasar', lines: [
  ['n', 'Tim penyelidik mendatangi pasar dan desa. Mereka meminta keterangan dari warga.'],
  ['warti', 'Ada beberapa petugas yang bertanya tentang {p}. Apa yang harus saya sampaikan?'],
  ['darto', 'Mereka juga datang ke desa saya. Mereka membawa peta dan memeriksa lokasi.']],
  c: [C('"Ceritakan saja apa yang benar-benar kalian alami."', { calc: 'warga', r: [] }),
    C('Berikan uang agar mereka tidak memberi keterangan', { fx: { bersih: -6, heat: 6, sorot: 8 }, rel: { warti: -10, darto: -10 }, set: 'amplop_warga', r: [['darto', 'Amplop ini saya foto dulu, {p}. Biar ada buktinya.']] })] },

khianat: { bg: 'bg_kantor', lines: [['n', 'Setiap orang punya kepentingan dan alasan masing-masing. Hari ini, semua keputusan mulai membawa akibat.']],
  c: [C('Hadapi', { calc: 'khianat', r: [] })] },

malam_akhir: { bg: 'bg_rumah', lines: [
  ['n', 'Malam sebelum masa jabatan berakhir. Seluruh keluarga berkumpul di ruang tengah.'],
  ['sp', 'Aku sudah mencari jadwal penerbangan. Ada pesawat pukul empat pagi. Koper kita sudah siap.'],
  ['putri', 'Kalau kita pergi sekarang, mungkin aku tidak bisa pulang lagi, ya?'],
  ['ibu', 'Ibu tidak akan ikut. Ibu ingin menghabiskan hidup dan dimakamkan di tanah kelahiran sendiri.']],
  c: [C('Tetap di sini dan hadapi', { fx: { citra: 4 }, rel: { ibu: 10, putri: 8 }, set: 'bertahan', r: [['me', 'Kita akan menghadapi semuanya. Kita tidak akan melarikan diri.']] }),
    C('Siapkan jalur kabur, berjaga-jaga', { g: -12, fx: { heat: -8, sorot: 7 }, rel: { sp: 12, ibu: -15, putri: -10 }, set: 'kabur', r: [['sp', 'Paspor sudah kusimpan di brankas. Semoga kita tidak perlu menggunakannya.']] }),
    C('Datangi KPK dan akui semuanya', { set: 'mengaku', end: 'jujur', r: [['me', 'Besok pagi saya akan datang ke KPK dan membawa laporan yang sebenarnya.'], ['ibu', 'Nah. Itu anak Ibu.']] })] },

pamit: { bg: 'bg_kantor', lines: [
  ['n', 'Hari terakhir masa jabatan. Besok, orang lain mungkin akan menempati kursi yang sama.'],
  ['dewan', 'Lima tahun sudah berlalu, {p}. Apa pesan yang ingin {bapak} tinggalkan?']],
  c: [C('"Jangan sampai krisis itu terulang."', { fx: { citra: 5, eko: 4 }, r: [['n', 'Kalimat yang bagus. Kamu sendiri yang tahu seberapa kamu menepatinya.']] }),
    C('"Brankas itu sudah saya kosongkan."', { fx: { sorot: 3 }, r: [['dewan', 'Hahaha! ...{p} serius, ya?']] })] },

/* ---------- KONSEKUENSI ---------- */
pasar_baik: { bg: 'bg_pasar', lines: [['warti', 'Pasar sekarang ramai, {p}! Pendapatan kami bahkan meningkat dua kali lipat. Silakan, ini nasi uduk untuk {bapak}.']],
  c: [C('Makan bersama pedagang', { fx: { citra: 8, eko: 5, sorot: -5 }, rel: { warti: 10 }, r: [['n', 'Foto {bapak} makan bersama pedagang di lantai pasar tersebar. Kali ini, tidak ada yang mengatur adegannya.']] })] },
pasar_ambruk: { bg: 'bg_pasar', lines: [['n', 'Atap pasar roboh diterpa angin. Dua belas lapak rusak berat.'], ['warti', 'Katanya menggunakan baja, {p}! Kenapa atapnya bisa roboh seperti ini?']],
  c: [C('Ganti rugi dan bangun ulang', { fx: { bersih: -8, citra: 3, sorot: 6 }, rel: { warti: 5 }, r: [['warti', 'Kali ini saya ingin ikut mengawasi proses pembangunannya.']] }),
    C('Salahkan kontraktor dan keadaan cuaca', { fx: { sorot: 14, citra: -10, heat: 7 }, rel: { warti: -25 }, r: [['nadia', '(judul berita) "Angin 20 Km/Jam Merobohkan Proyek Bernilai Miliaran Rupiah."']] })] },
warti_gusur: { bg: 'bg_pasar', lines: [['n', 'Hari penggusuran tiba. Bu Warti duduk di atas peti cabai dan menolak pindah.'], ['warti', 'Kalau begitu, angkut saya juga bersama barang-barang ini, {p}.']],
  c: [C('Batalkan dan kembalikan lahan', { fx: { bersih: -10, citra: 8 }, rel: { warti: 20 }, set: 'batal_gusur', r: [['warti', 'Ternyata {bapak} masih punya hati nurani.']] }),
    C('Lanjutkan penggusuran', { fx: { sorot: 14, citra: -12, eko: -6 }, rel: { warti: -30, raka: -10 }, r: [['n', 'Video Bu Warti ditonton jutaan kali dan menjadi perbincangan luas.']] })] },
dua_kaki: { bg: 'bg_kantor', lines: [['darto', 'Investor bilang {bapak} sudah menerima uang mereka. Namun, {bapak} mengatakan sawah kami akan aman. Mana yang benar?'], ['rival', '(telepon) Investor saya mulai kehilangan kesabaran.']],
  c: [C('Kembalikan uang investor', { fx: { bersih: -6, heat: -4 }, rel: { darto: 20, rival: -10 }, set: 'bela_darto', r: [['darto', 'Saya menerima permintaan maaf {bapak}, meskipun {bapak} belum mengucapkannya.']] }),
    C('Menghilang dari keduanya', { fx: { sorot: 9, heat: 9 }, rel: { darto: -15, rival: -15 }, r: [['n', 'Ternyata, dua pihak yang merasa dirugikan bisa bekerja sama untuk menuntutmu.']] })] },
longsor: { bg: 'rusuh', lines: [['n', 'Hujan deras semalam menyebabkan bukit bekas tambang longsor. Material longsor menimbun sawah dan sebelas rumah warga.'], ['darto', 'Rumah saya tepat di bawah bukit itu, {p}. Sekarang hanya bagian atapnya yang terlihat.']],
  c: [C('Cabut izin dan bangun rumah pengganti', { fx: { bersih: -10, citra: 6, eko: 3 }, rel: { darto: 18 }, set: 'cabut', r: [['darto', 'Sawah kami memang tidak bisa diganti, {p}. Namun, setidaknya ini langkah awal untuk memperbaiki keadaan.']] }),
    C('"Ini murni bencana alam."', { fx: { sorot: 15, citra: -12, heat: 8 }, rel: { darto: -20, nadia: -8, raka: -12 }, set: 'cuci_tangan', r: [['raka', '(unggahan) Bencana ini bukan semata-mata karena alam. Ada izin yang dikeluarkan manusia, {p}.']] })] },
darto_panen: { bg: 'bg_pasar', lines: [['darto', 'Panen raya, {p}! Kalau sawah kami dulu ditambang, hari ini kami tidak akan bisa menghasilkan beras sebanyak ini.']],
  c: [C('Panen bersama warga', { fx: { citra: 12, eko: 8, sorot: -8 }, rel: { darto: 10 }, r: [['n', 'Harga beras di daerahmu tetap stabil ketika harga di daerah lain naik.']] })] },
raka_viral: { bg: 'bg_malam', lines: [['n', 'Video saat mikrofon Raka dimatikan menyebar luas. Tagar #MikMati ramai digunakan di media sosial.']],
  c: [C('Minta maaf secara terbuka', { fx: { sorot: -8, citra: 5 }, rel: { raka: 12 }, r: [['raka', 'Saya menerima permintaan maaf {bapak}. Namun, pertanyaan saya tetap belum terjawab.']] }),
    C('Bayar akun-akun media sosial untuk menyerang balik', { fx: { bersih: -3, sorot: 9, citra: -5 }, rel: { raka: -15 }, r: [['n', 'Akun-akun yang kamu bayar salah menyalin pesan. Instruksi yang kamu berikan ikut tersebar.']] })] },
ancaman_balik: { bg: 'bg_malam', lines: [['nadia', 'Rekaman ucapan {bapak} sudah saya serahkan kepada Dewan Pers, {p}. Perlu saya putar lagi?']],
  c: [C('Minta maaf dan tarik ucapan', { fx: { sorot: 8, citra: -3 }, rel: { nadia: 10 }, r: [['nadia', 'Permintaan maaf {bapak} akan saya cantumkan dalam laporan.']] }),
    C('Klaim bahwa rekaman itu hasil rekayasa AI', { fx: { sorot: 16, heat: 7 }, rel: { nadia: -15 }, r: [['n', 'Pemeriksaan forensik memastikan rekaman itu asli. Hasilnya disiarkan secara langsung.']] })] },
dewan_balas: { bg: 'ruang_rapat', lines: [['dewan', 'Kami akan menggunakan hak angket untuk menyelidiki pemerintahan {p}. Anggap saja ini bentuk pengawasan.']],
  c: [C('Buka semua data di sidang terbuka', { fx: { citra: 8, heat: 6 }, rel: { dewan: -5, nadia: 8 }, r: [['n', 'Beberapa anggota panitia khusus memilih meninggalkan ruangan saat data mulai dibacakan.']] }),
    C('Selesaikan masalah melalui pertemuan tertutup', { fx: { bersih: -6, heat: 5 }, rel: { dewan: 30 }, r: [['dewan', 'Panitia khusus dibubarkan. Makan malam tadi juga cukup menyenangkan.']] })] },
putri_pergi: { bg: 'bg_rumah', lines: [['sp', 'Kayla sudah tiga hari tidak pulang. Ia menginap di sekretariat organisasi mahasiswa.'], ['putri', '(pesan) Aku memilih bergabung dengan Raka. Aku ingin membela hal yang benar.']],
  c: [C('Jemput, minta maaf, dengarkan', { fx: { kel: 10, heat: -3 }, rel: { putri: 30, raka: 8 }, set: 'damai_putri', r: [['putri', 'Aku akan pulang. Namun, aku tidak akan berpura-pura tidak tahu apa yang terjadi.']] }),
    C('Blokir kartu dan rekeningnya', { fx: { kel: -12, sorot: 8 }, rel: { putri: -25 }, set: 'blokir', r: [['putri', 'Tidak apa-apa. Uang itu memang bukan hakku.']] })] },
};
const JADWAL = { 1: ['prolog'], 2: ['warti1'], 3: ['sp_gaya'], 4: ['darto1'], 5: ['raka1'], 6: ['buku'], 7: ['tawaran'], 8: ['nadia1'], 9: ['palu'], 10: ['halal'],
  11: ['mentor_ott'], 12: ['kecelakaan'], 13: ['aksi'], 14: ['takut'], 15: ['ibu_sakit'], 16: ['artikel'], 17: ['warga'], 18: ['khianat'], 19: ['malam_akhir'], 20: ['pamit'] };

/* Akibat yang bergantung pada hubungan */
const CALC = {
  warga() {
    const rata = (rel('warti') + rel('darto')) / 2;
    if (rata >= 60) { apply({ heat: -14, citra: 10, sorot: -6 }); return [['warti', 'Saya bilang bahwa {p} yang membantu memperbaiki kehidupan kami. Petugas itu sampai berhenti menulis.'], ['darto', 'Saya menyampaikan hal yang sama. Orang yang berbuat baik tentu akan dibela, {p}.']]; }
    if (rata >= 40) { apply({ heat: 3 }); return [['warti', 'Saya hanya bilang bahwa pekerjaan saya sehari-hari adalah berjualan cabai.'], ['darto', 'Saya menyampaikan semuanya sesuai kenyataan.']]; }
    apply({ heat: 14, sorot: 8 }); return [['warti', 'Saya sudah menceritakan semuanya, termasuk harga bahan untuk atap pasar.'], ['darto', 'Saya menyerahkan foto, tanggal kejadian, dan nomor kendaraan kepada mereka.']];
  },
  khianat() {
    const out = [];
    const cek = (k, batas, fx, baik, buruk) => { if (rel(k) < batas) { apply(fx); S.flags['khianat_' + k] = true; out.push([k, buruk]); } else out.push([k, baik]); };
    cek('bendahara', 45, { heat: 18 }, 'Di hadapan penyidik, saya bilang bahwa saya sudah lupa kata sandi flashdisk itu.', 'Maaf, {p}. Saya sudah menyerahkan salinan isi flashdisk itu kepada penyidik pagi tadi.');
    cek('rival', 45, { heat: ada('rekaman_rival') ? 0 : 9, sorot: ada('rekaman_rival') ? 0 : 8 }, 'Tenang saja. Kalau {p} terseret kasus ini, saya juga akan ikut diperiksa.', ada('rekaman_rival') ? 'Saya sebenarnya ingin memberikan keterangan. Namun, {p} masih menyimpan rekaman itu. Untuk sekarang, saya akan diam.' : 'Saya baru saja memberikan keterangan kepada penyidik. Ini bukan masalah pribadi. Walaupun, mungkin ada sedikit urusan pribadi juga.');
    cek('mentor', 35, { heat: 10 }, 'Salam dari balik penjara. Seperti yang {bapak} tahu, ingatan saya masih buruk.', 'Saya sudah menyebut nama kamu, Nak. Kamu lebih dulu meninggalkan saya.');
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
    ['sp', rel('sp') >= 55 ? (jatuh ? 'Setiap Selasa, ia datang menjengukmu sambil membawa sayur asem.' : 'Tetap mendampingimu. Ia juga tidak lagi membanding-bandingkan barang miliknya dengan orang lain.') : (jatuh ? 'Mengajukan gugatan cerai sebelum sidang pertamamu dimulai.' : 'Masih tinggal serumah, tetapi kalian hanya berbicara seperlunya.')],
    ['putri', ada('blokir') || rel('putri') < 35 ? 'Mengganti nama belakangnya dan kini bekerja sebagai pengacara yang menangani kasus korupsi.' : ada('jujur_anak') || ada('damai_putri') ? 'Lulus kuliah. Ia mengatakan bahwa kejujuranmu, meski terlambat, tetap berarti baginya.' : ada('bohong_anak') && jatuh ? 'Masih mengingat jawabanmu malam itu. Sampai sekarang, ia belum bersedia berbicara denganmu.' : 'Menjadi pemengaruh di media sosial. Ia masih gemar memamerkan kekayaannya.'],
    ['putra', ada('ungsi') ? 'Tinggal di luar negeri. Ia biasanya menelepon ketika uangnya mulai habis.' : ada('tanggung') ? 'Mulai belajar bertanggung jawab. Sekarang ia lebih sering bepergian dengan sepeda.' : 'Kini ia hanya memiliki koleksi miniatur kendaraan.'],
    ['ibu', kind === 'jujur' ? 'Bangga kepadamu. Ia selalu menunggu di teras sampai kamu pulang.' : jatuh ? 'Jatuh sakit setelah melihat berita tentangmu. Meski begitu, ia tetap mendoakanmu.' : rel('ibu') >= 60 ? 'Dapat tidur dengan tenang karena percaya anaknya akan pulang dengan kepala tegak.' : 'Lebih sering terdiam setiap kali kamu datang berkunjung.'],
    ['warti', rel('warti') >= 60 ? 'Kini ia memiliki tiga lapak. Foto {bapak} dipajang di atas timbangan.' : rel('warti') < 30 ? 'Terpaksa berjualan di trotoar. Ia sering menyebut namamu dengan penuh kemarahan.' : 'Masih berjualan cabai seperti biasa. Baginya, pejabat datang dan pergi.'],
    ['darto', ada('cuci_tangan') || rel('darto') < 30 ? 'Kehilangan sawah dan kini bekerja sebagai buruh di kota.' : ada('bela_darto') ? 'Sawahnya kini menjadi lahan percontohan untuk produksi padi.' : 'Masih menunggu ganti rugi yang pernah dijanjikan pemerintah.'],
    ['raka', rel('raka') >= 60 ? 'Menjadi stafmu yang paling kritis. Beberapa tahun kemudian, ia menjabat sebagai pejabat yang dikenal bersih.' : ada('ricuh') ? 'Mengalami cedera kaki sejak malam itu. Namun, ia tetap menyuarakan pendapatnya.' : 'Mencalonkan diri dalam pemilihan. Para pesaingnya mulai memperhitungkan kekuatannya.'],
    ['nadia', ada('ancam') || jatuh ? 'Laporan investigasinya tentangmu memenangkan penghargaan jurnalistik.' : ada('borong') ? 'Mendirikan perusahaan media sendiri. Berkas tentangmu masih tersimpan di mejanya.' : 'Masih tekun mencari data keuangan yang tidak sesuai.'],
    ['bendahara', ada('khianat_bendahara') ? 'Menjadi saksi dalam persidangan dan menulis buku yang laris di pasaran.' : ada('kuliah') ? 'Anaknya berhasil menjadi dokter. Ia sendiri pensiun dan menghabiskan waktu merawat anggrek.' : 'Mengundurkan diri tanpa banyak penjelasan.'],
  ];
  modal('<h2>NASIB MEREKA</h2>' + list.map(([k, t]) => `<div class="card"><img src="${A(tokoh(k).img)}"><div class="c">${tokoh(k).n}<div class="d">${isi(t)}</div></div></div>`).join('') + '<button class="btn gold" data-a="close">TUTUP</button>');
}
