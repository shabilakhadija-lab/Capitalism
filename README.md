# Pejabat 2030

Game simulasi satir bergaya pixel. Intro Krismon 98, lalu kamu menjabat di Indonesia tahun 2030.
Kumpulkan uang dan bahagiakan keluarga selama 5 tahun, tanpa ketahuan publik atau tercium KPK.
Semua tokoh dan perusahaan adalah fiksi.

## Cara main

- **Android:** unduh `.apk` dari halaman Releases (terbitkan versi baru lewat Actions → Rilis APK → Run workflow). Tampilan lanskap 16:9.
- **Paling mudah:** buka `dist/pejabat2030.html` di browser (satu file, bisa offline).
- **GitHub Pages:** Settings → Pages → Deploy from a branch → `main` / `(root)`.

Satu giliran = satu triwulan (20 triwulan), 3 agenda per giliran.

| Meter | Arti |
|---|---|
| KPK | 100 = OTT, aset disita |
| Sorotan | 100 = skandal terbongkar |
| Citra | syarat naik jabatan; kalau rendah, rawan demo |
| Keluarga | kalau rendah, mereka curhat ke luar |
| Ekonomi | 0 = krisis terulang |

## Mode cerita

Empat babak selama 20 triwulan: kolega, keluarga, dan warga punya cerita sendiri. Hubungan dengan mereka menentukan siapa yang membelamu atau berkhianat, dan akibat pilihan bisa muncul beberapa triwulan kemudian. Naskah ada di `js/story.js`.

## Isi folder

- `index.html`, `css/`, `js/` – game (`js/data.js` berisi angka, kejadian, dan harga)
- `assets/` – sprite, adegan, font pixel
- `android/` – pembungkus Android dan skrip perakit APK
- `tools/build.py` – membuat ulang file tunggal di `dist/`

Musik dan efek suara disintesis langsung oleh browser.
