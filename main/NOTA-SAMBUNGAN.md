# EduKids Main: nota sambungan

App game pendidikan KSSR (Darjah 1-6) untuk phone. three.js r160, JavaScript biasa, satu fail HTML.

- Artifact: https://claude.ai/artifact/V4UawSd3x3unhssZRWvdKm (slug e33c1d1e-3022-4f02-ba6e-de3d432fd468)
- Versi masa nota ditulis: 1798159087-bdfc. Semak versi terkini dengan get_artifact sebelum kemas kini.
- 60 game, 18 pulau. Terbaru: dr Kotak Deria (deria.js), bt Kilang Bentuk (bentuk.js), ml Kapal Melaka (melaka.js).
- Kod: repo IkhwanNazri/edu-kidss, folder main/. Tolak ke repo lepas setiap kemas kini besar.

## Cara bina
1. Ubah fail .js atau index.html
2. `python3 build.py` menghasilkan dist.html
3. Kemas kini artifact yang sama: dist.html sebagai index.html, dengan base_version terkini

## Fail penting
- core.js: simpanan, nama game (NM), susunan pulau (EK.PG), senarai id (Z0), kredit, tahap
- w3.js: enjin three.js dikongsi (tween, burst, hit, person, hero)
- pov.js: meja, tangan budak, model barang
- meja.js: EK.buat(id,nama,{...}), rangka semua game baru. API g: say, bintang, ketuk, pilih, seret, alih, tw, tiap, tamat
- dunia.js: orang ketiga (pilihan `dunia:{...}` dalam EK.buat). Tambahan: angkat, letak, pergi, tanya, tolok, sampai, rayau, kmr (kamera), tuju, halang, had, senyap (tiada bunyi tapak kaki). tanya: butang jadi menegak bila ada 3 pilihan dan perkataan lebih 7 huruf
- brg.js: EK.brg(nama) barang, EK.hwn(nama) haiwan
- home.js: peta pulau; EK.hias.<id> ialah model kecil di peta
- suara.js, suara2.js, suara_mod.js: klip suara dan EK.cakap

## Tambah game baru
1. Fail baru dengan EK.hias.<id> dan EK.buat('<id>', ...)
2. core.js: tambah dalam Z0, NM dan EK.PG
3. index.html: <script src> sebelum hias.js
Id mesti dua huruf dan tak sama dengan mana-mana id DOM.

## Kehendak Ikhwan
- Gaya visual sasaran: 25 keyword dalam GAYA-VISUAL.md, versi ringan untuk mobile. Belum diterapkan.
- Semua guna three.js, 3D ceria dan interaktif, ada animasi
- Game kemas, susun, sukan, hutan, haiwan: orang ketiga, tiada tangan
- Game atas meja: tangan budak
- Tiada panel teks di bawah, tiada skrol di peta
- Guna suara yang dah ada saja
- Balasan ringkas, Bahasa Melayu santai

## Ujian
Playwright: g_d.mjs (orang ketiga), g_m.mjs, g_n.mjs, g_10.mjs, g_h.mjs (peta). Contoh: `node g_d.mjs hn 360x640`
Persediaan: lib.mjs cari dist.html di /home/claude/main (buat symlink ke folder main/) dan three@0.160.0 serta playwright dalam node_modules tempat skrip dijalankan. Salin *.mjs dan k2.py ke folder kerja lain supaya gambar ujian tak masuk repo.

## Belum selesai
- Belum diuji pada phone sebenar (kelancaran dan bunyi)
- Suku kata, ayat English dan nama haiwan belum ada suara
- Pembahagian darjah perlu disemak oleh cikgu
- Semua baki idea lama dah siap. Setiap pulau muat paling banyak 4 game; tambah pulau baru dalam EK.PG kalau penuh.
