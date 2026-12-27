# Presiden 2030

Game simulasi satir bergaya pixel. Intro Krismon 98, lalu kamu dilantik jadi Presiden Indonesia tahun 2030.
Urus negara, perkaya keluarga, dan jangan sampai ketahuan. Semua tokoh, partai, dan perusahaan adalah fiksi.

## Cara main

- **Android:** unduh `.apk` dari halaman Releases (terbitkan versi baru lewat Actions → Rilis APK → Run workflow).
- **Browser:** buka `dist/pejabat2030.html`.

Satu giliran = satu triwulan, 4 agenda per giliran, pemilu tiap 20 triwulan.

- **Negara:** pajak, APBN (perlu persetujuan DPR), proyek rakyat, gubernur partai lain.
- **DPR/MPR:** koalisi partai, undang-undang, amandemen UUD yang kamu rancang sendiri.
- **Medsos:** trending, blokir, buzzer, klarifikasi, alihkan isu.
- **Cerita:** kolega, keluarga, dan rakyat mengingat perlakuanmu.

## Isi folder

- `index.html`, `css/`, `js/` – game (`js/data.js` angka dan kejadian, `js/negara.js` urusan negara)
- `assets/` – sprite, adegan, font pixel
- `android/` – pembungkus Android dan skrip perakit APK
- `tools/build.py` – membuat ulang file tunggal di `dist/`

Musik dan efek suara disintesis langsung oleh browser.
