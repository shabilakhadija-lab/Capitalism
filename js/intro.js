/* Intro sinematik Krismon 98 -> Indonesia 2030 */
const Intro = (() => {
  const SHOTS = [
    ['k_cetak', 'JULI 1997. Nilai rupiah mulai merosot tajam. Pemerintah berada dalam tekanan.'],
    ['k_bank', 'NOVEMBER 1997. Belasan bank ditutup. Nasabah berbondong-bondong menarik simpanan mereka.'],
    ['k_pasar', 'AWAL 1998. Harga kebutuhan pokok melonjak. Warga kesulitan mendapatkan beras dan minyak goreng.'],
    ['k_stasiun', '1998. Nilai dolar sempat menembus Rp16.000. Banyak perusahaan melakukan PHK.'],
    ['k_reformasi', 'MEI 1998. Mahasiswa dan rakyat turun ke jalan. Tuntut pemberantasan KKN!'],
    ['rusuh', '21 MEI 1998. Presiden mundur. Era Reformasi dimulai.'],
  ];
  let token = 0, done;
  const $ = s => document.querySelector(s);
  const wait = ms => new Promise(r => setTimeout(r, ms));
  async function type(el, text, my, ms = 34) {
    el.textContent = '';
    for (let i = 0; i < text.length; i++) {
      if (my !== token) return;
      el.textContent += text[i]; if (i % 3 === 0) Snd.sfx.ketik(); await wait(ms);
    }
  }
  async function run(onDone) {
    const my = ++token; done = onDone; Snd.news();
    const img = $('#iImg'), cap = $('#iCap'), big = $('#iBig');
    big.innerHTML = ''; cap.textContent = ''; $('#iTicker').style.display = '';
    $('#iTick').textContent = 'KRISIS MONETER • RUPIAH ANJLOK • HARGA NAIK • BANK DILIKUIDASI • PHK MASSAL • REFORMASI • KRISMON 98';
    for (const [s, text] of SHOTS) {
      img.className = ''; img.src = SC(s); void img.offsetWidth;
      img.style.setProperty('--d', '5.2s'); img.className = 'go';
      type(cap, text, my); await wait(5200); if (my !== token) return;
    }
    img.className = ''; cap.textContent = ''; $('#iTicker').style.display = 'none';
    Snd.stop(); await wait(700); if (my !== token) return;
    Snd.sfx.bad(); const w = document.createElement('div'); w.className = 'warn'; big.appendChild(w);
    await type(w, 'JANGAN BIARKAN KRISIS INI TERULANG', my, 75);
    await wait(2600); if (my !== token) return;
    big.innerHTML = ''; await wait(500); if (my !== token) return;
    Snd.sfx.good(); Snd.play();
    big.innerHTML = `<img src="${A('peta')}" alt=""><div>INDONESIA</div><div class="y">2030</div>`;
    await wait(3400); if (my !== token) return;
    finish();
  }
  function finish() { token++; $('#iImg').className = ''; const d = done; done = null; if (d) d(); }
  return { run, finish };
})();
