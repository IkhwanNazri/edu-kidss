# EduKids Main: nota sambungan

App game pendidikan KSSR (Darjah 1-6) untuk phone. three.js r160, JavaScript biasa, satu fail HTML.

- Artifact: https://claude.ai/artifact/V4UawSd3x3unhssZRWvdKm (slug e33c1d1e-3022-4f02-ba6e-de3d432fd468)
- Versi masa nota ditulis: 1798472695-5285. Semak versi terkini dengan get_artifact sebelum kemas kini.
- 69 game, 19 pulau, 29 topik worksheet. Kod dalam branch claude/project-thread-gmzjv3 (dah gabung harimau-baru) sama dengan app hidup: bina dengan `python3 build.py`, terus terbitkan dist.html.
- Kod: repo IkhwanNazri/edu-kidss, folder main/. Tolak ke repo lepas setiap kemas kini besar.

## Cara bina
1. Ubah fail .js atau index.html
2. `python3 build.py` menghasilkan dist.html
3. Kemas kini artifact yang sama: dist.html sebagai index.html, dengan base_version terkini

## Fail penting
- core.js: simpanan, nama game (NM), susunan pulau (EK.PG), senarai id (Z0), kredit, tahap
- w3.js: enjin three.js dikongsi (tween, burst, hit, person, hero)
- gaya.js: gaya visual kongsi (EK.gaya). pasang() tukar shader untuk semua game: ACES, cahaya tepi, AO tiruan, bayang lembut. air({c,c2,s,ombak,op,ka}) bahan air, bulu(mesh) bulu haiwan, glow(warna,saiz,op), sinar(n,{...}), angin(bahan,k), gumpal(geom). rendah() buang bulu, glow dan sinar bila phone perlahan (dipanggil adapt dalam w3.js)
- kotak.js: SEMUA watak (hero, orang dalam game, potret, Reka Watak) dibina di sini, gaya kepala kotak ikut gambar Ikhwan. Tambah baju dalam BJ, rambut dalam RM, topi dalam TP. watak.js masih pegang bahan, benda di tangan, gerak, SIAP dan nama pilihan; bentuk badan, rambut dan topi lama di situ tak dipakai lagi (tinggal kuncinya untuk Reka Watak). kotak.js mesti dimuat sebelum watak.js. Baju labuh guna kaki nipis (senarai lb) supaya tak tembus kain masa berjalan
- utama.js: main page (skrin `utama`, dibuka dulu): watak pilihan budak, kawan, dan 3 kad Game (peta), Worksheet, Cerita. Butang rumah di peta balik ke sini. core.js simpan `induk` supaya butang balik pulang ke skrin utama terakhir
- cerita.js (cr): buku pop-up 3D. Tambah cerita dengan satu isi dalam CR; h ialah muka surat. Tiada suara pencerita lagi
- lagu.js: lagu peti muzik WebAudio (melodi domain awam sahaja; jangan guna Bintang Kecil versi Indonesia, ada hak cipta). Ada 7 lagu dalam LG, dimainkan satu demi satu secara rawak: setiap lagu 4 pusingan (UL), kemudian tukar. Tukar darjah atau skrin TIDAK tukar lagu (kehendak Ikhwan). Lagu hanya di main page dan peta
- pilih.js: paparan ikon di skrin pilih game (S.ikon, butang Peta/Ikon). Semua game satu darjah muat satu skrin; peta 3D tak dimuat dalam paparan ini. Uji: g_pilih.mjs <lebar> <tinggi>
- ikon.js: gambar kecil 69 game. Bila tambah game atau tukar model hias.js, jalankan g_ikon.mjs (hasil ikon.json) kemudian `python3 ikon.py ikon.json` dan build.py
- mercu.js: 11 mercu tanda ikut gambar Ikhwan (N B A D S Q F P K J T), ganti BN dalam bandar.js lewat EK.bandar.buat(k, ringan). Tambah mercu: satu fungsi dalam M; mesh dicantum ikut bahan. R W M C L masih model lama. Semak rupa: g_mercu.mjs
- suara5.js: b_<huruf> "telah dibina", b_rmh, b_htl (board.js); o_a0-2 budak mengadu, o_mk dan o_pg pesanan orang dewasa (asing.js)
- padu.js: watak tak tembus objek dalam semua game dunia. Imbas g.grp sendiri; benda yang patut boleh dilalui letak `userData`/sifat `tembus=1`, saiz sendiri `padu=jejari` atau senarai {x,z,r}, tutup terus `dunia:{padu:0}`
- tahap.js: menu tahap berkunci dan bintang (EK.tahap, EK.lulus, EK.thp), simpan dalam S.th. Dipakai hutan.js dan board.js
- hutan.js + hutan2.js (hn): Wira Hutan Bersih (dulu Jejak Hutan), 5 tahap. board.js (bo): Keliling Malaysia, 5 tahap dalam LV, animasi bina di papan (live) dan pada kad (kelas .bn)
- pov.js: meja, tangan budak, model barang
- meja.js: EK.buat(id,nama,{...}), rangka semua game baru. API g: say, bintang, ketuk, pilih, seret, alih, tw, tiap, tamat
- dunia.js: orang ketiga (pilihan `dunia:{...}` dalam EK.buat). Tambahan: angkat, letak, pergi, tanya, tolok, sampai, rayau, kmr (kamera), tuju, halang, had
- gambar.js: gambar haiwan dan hutan (webp base64). haiwan2d.js: harimau, gajah, zirafah bergambar (2.5D), kena cahaya dan bayang; duduk bila diam, jalan bila bergerak. EK.hwn(nama,1) beri model 3D lama
  Tambahan: katak (duduk, lompat), arnab, belalang (bergerak melompat, `lon`), kucing (satu gambar jalan)
- alam.js juga ada EK.kawan(g,{jejak}) kucing Oyen ikut pemain dan boleh dibelai, EK.hati(g,titik) hati naik
- zoo.js (zo) dan katak.js (ka) kini dunia hutan orang ketiga, bukan atas meja
- alam.js: EK.alam pokok, rumput, semakI, semak, batu, denai, tanah. Guna dalam game dunia dengan `alam:1`. Kini dalam hutan.js dan gunung.js
- dunia `pusing:1`: joystick tetap di penjuru kiri bawah, leret tempat lain untuk pusing kamera
- brg.js: EK.brg(nama) barang, EK.hwn(nama) haiwan
- home.js: peta pulau; EK.hias.<id> ialah model kecil di peta
- suara.js, suara2.js, suara3.js, suara_mod.js: klip suara dan EK.cakap

## Tambah game baru
1. Fail baru dengan EK.hias.<id> dan EK.buat('<id>', ...)
2. core.js: tambah dalam Z0, NM dan EK.PG
3. index.html: <script src> sebelum hias.js
Id mesti dua huruf dan tak sama dengan mana-mana id DOM.

## Kehendak Ikhwan
- Gaya visual: 25 keyword dalam GAYA-VISUAL.md, versi ringan untuk mobile. Dah diterapkan pada semua game lewat gaya.js; game baru dapat sendiri. Guna EK.gaya.air untuk air
- Semua guna three.js, 3D ceria dan interaktif, ada animasi
- Game kemas, susun, sukan, hutan, haiwan: orang ketiga, tiada tangan
- Game atas meja: tangan budak
- Tiada panel teks di bawah, tiada skrol di peta
- Suara baru dalam suara3.js (Ashraf = abang, Nurin = adik; vidIQ mod dialog, 1 kredit setiap 100 huruf). Kunci: zl_, zk_, z_ zoo; k_ katak; h_ hutan; gq_, gf_, g_ safari
- Balasan ringkas, Bahasa Melayu santai

## Ujian
Playwright: g_d.mjs (orang ketiga), g_m.mjs, g_n.mjs, g_10.mjs, g_h.mjs (peta). Contoh: `node g_d.mjs hn 360x640`
Persediaan: lib.mjs cari dist.html di /home/claude/main (buat symlink ke folder main/) dan three@0.160.0 serta playwright dalam node_modules tempat skrip dijalankan. Salin *.mjs dan k2.py ke folder kerja lain supaya gambar ujian tak masuk repo.

Tambahan: g_ut.mjs (main page), g_cr.mjs 0|1|2 (cerita), g_lg.mjs (lagu), g_bo.mjs dengan TH=1..5, semua.mjs (buka 69 game). Env HT=fail html. Skrip lama yang tunggu `#home.d3` mesti panggil EK.show('home') dulu sebab main page dibuka dulu.

## Belum selesai
- Cerita belum ada suara pencerita (perlu kredit vidIQ, tanya Ikhwan dulu)
- Belum diuji pada phone sebenar (kelancaran dan bunyi)
- Suku kata, ayat English dan nama haiwan belum ada suara
- Pembahagian darjah perlu disemak oleh cikgu

- Game baru jh, tm, tj belum ada suara sendiri (guna suara am)

## Game bandar dan jaga diri
- tempat.js: alat bersama (EK.org orang dewasa berjalan, EK.van, EK.polis, EK.jalanRaya, EK.bangunan, EK.gerai, EK.brt barang, EK.gelap)
- jaga.js (jh) Jaga Hutan, troli.js (tm) Teman Mak ke Pasar, sifat.js (tj) Tajam Tumpul, asing.js (oa) Jangan Ikut Orang
- Dalam oa, kena tangkap mesti berakhir dengan polis selamatkan dan cuba lagi
- oa ada suara sendiri (suara4.js, kunci o_*). `_uji` MEMATIKAN orang asing yang mengejar, jadi uji tangkapan dengan `g_oa.mjs A` dan `B`; suara dengan g_oa_suara.mjs
- Ujian tj: robot kadang-kadang terlajak di lantai licin bila komputer lembap; ulang ujian

## Dialog arahan (modal)
- g.say(teks, kunciSuara) = arahan baru, keluar sebagai modal besar di tengah dan permainan berhenti (W.jeda) sampai Okay. g.say(teks) tanpa kunci = maklum balas, kad di atas sahaja
- Arahan biasa ('gi4', 'jom', null, nombor) selepas 3 modal pertama tutup sendiri ikut panjang ayat
- g.tanya = panel soalan putih di bawah dengan jawapan besar. Ketuk kad di atas untuk buka semula arahan
- Ujian: `MD=1 node g_d.mjs <id> 390x780` uji dengan modal; tanpa MD modal dilangkau
- Pengguna tolak gaya "buku latihan" (rata, pucat). Kekalkan gaya ceria sekarang
- g.modal(teks, suara) = modal yang ditunggu (await) sampai Okay. g.lepasJoy() buang sentuhan lama joystick; panggil bila kunci permainan untuk babak
- Keliling Malaysia: TV dibuang. Semua kejadian guna kad() dalam board.js; giliran Abang Din tutup sendiri

## Worksheet (lembaran.js)
- Butang Worksheet di peta. 29 topik dalam senarai LS: [id, darjah (0 = semua), tajuk, arahan, markah, fungsi lukis]
- Soalan dijana ikut nombor set (rawak berbenih), jadi set sama beri soalan sama; skema lukis soalan sama dengan jawapan merah (p.j, p.g)
- PDF ditulis sendiri (tiada library). Simpan guna claude.use('downloads') dalam app, pautan biasa di hosting lain
- EK.ws.lukis(id,set,skema,hitamPutih,skala) dan EK.ws.pdf([canvas]) boleh guna untuk buat pek siap

## Studio Watak (folder ../studio)
- watak.js (kini dalam main/, studio guna fail yang sama): WATAK(THREE) pulangkan buat(pilihan), gerak(watak, pose, masa). Rangka sama dengan W.person (legs, b, h, arms, mood), jadi boleh ganti watak dalam game
- studio.js + templat.html: skrin studio. Bina: `cd studio && python3 build.py`, hasil studio.html
- DAH masuk dalam game: WATAK(T,{ringan:1}) guna bahan ringan dan cantum bahagian (kira-kira 30 lukisan, 17k segi tiga seorang)
- S.wk = nombor watak dipilih (ikut susunan SIAP dan EK.NW). W.hero() bina watak itu, W.wira() pulangkan pilihannya. Tangan dalam game meja ikut warna kulit dan lengan baju watak
- Tukar watak membina semula tempat (W.open periksa st.wk). Orang lain guna W.person gaya lama atau {wk:{...}}
- reka.js (skrin `wt`, Reka Watak): editor penuh dalam game. S.wo = pilihan watak reka sendiri (null kalau watak siap), S.wp = gerak di peta, S.wsim = 12 watak reka terakhir. W.wkey() = kunci watak semasa, dipakai untuk bina semula tempat dan potret
- Benda di tangan hanya nampak di peta (W.hero(0,1,1)); dalam game tangan kosong

## Hosting (Netlify)
- netlify.toml di akar repo: setiap push ke `main` naikkan main/dist.html sebagai laman utama site game. Jalankan `python3 build.py` dan commit dist.html sebelum push
- Site lama edu-kids.netlify.app (jualan ebook) dimuat naik manual. JANGAN sambung site itu ke repo ini: folder img/ tiada dalam repo dan halaman jualan akan diganti dengan game

## Arah skrin telefon (main/landskap.js)
- Setiap game ada arah sendiri. `LEBAR` = dunia joystick, main melintang (20 game). `BEBAS` = Mewarna, dua-dua arah. Yang lain menegak: semua menu, pilih game, pilih watak dan game meja, sebab barang atas meja jadi 40% lebih kecil bila melintang.
- Game baru: tambah id dalam `LEBAR` kalau ia dunia luas; kalau tidak ia menegak.
- Salah arah: skrin "Pusingkan/Tegakkan telefon", boleh langkau. Android cuba kunci arah sendiri; iPhone kena pusing sendiri.
- Kalau pengguna langkau dan guna menu melintang juga: menu utama kad di kanan; pilih game guna ikon (peta pulau hanya menegak); reka watak pilihan di kanan.
- CSS mesti ditambah hujung `body`, sebab gaya app ada dalam body.
- Belum diuji pada telefon sebenar.
- Skrin penuh: sentuhan pertama buang address bar (Android). Worksheet dikecualikan. `manifest.webmanifest` dan `ikon-*.png` untuk "Add to Home screen"; iPhone perlu cara itu.
- `build.py` hasilkan dua fail: `dist.html` (penuh, untuk artifact) dan `laman.html` (Netlify; fail suara dimuat selepas skrin pertama). Commit kedua-duanya.
- `potret.js`: gambar 16 watak sedia untuk pemilih. Jana semula kalau rupa watak berubah.
- `W.batal()` dan `lepasJoy()` dipanggil bila telefon dipusing, supaya jari lama tak tersangkut.

## Dance Brazil (watak.js)
- `POSE.brazil` + `BZ` (sudut tangan, susunan langkah). `lutut()` membengkokkan verteks kaki di pinggul, lutut dan buku lali; hanya jalan bila pose ada `dl`, dan kaki pulih bila tukar pose. Baju labuh guna gerak kaki yang dikecilkan.

## Wira Bomba (bomba.js, id bm, Darjah 3)
- 5 misi: padam api rumah, selamatkan kucing, tangga tinggi (sifir 3), tangkap ular, kebakaran pasar. Tahan butang SEMBUR (kelas `smb`) atau kekunci F; tangki diisi semula di pili bomba. Belum ada suara sendiri.
- `pakai` dalam pilihan dunia (dunia.js) menukar baju watak pemain untuk satu game. `EK.noise` kini boleh dipakai fail lain.
- Uji: `TH=1..5 node g_d.mjs bm 780x360`.

## Keluar game dan arah skrin
- Pepijat 27 Dis: lepas tamat game melintang, skrin "Tegakkan telefon" menutup menu dan butangnya tak berfungsi, sebab `show()` dalaman core.js tak lalu pembungkus landskap.js. Kini landskap.js membaca skrin sebenar (`semak` memanggil `ikut`), dan skrin dalam `MENU` tak pernah ditutup.
- Uji: `HT=<html> node g_arah.mjs`.

## Versi demo
- demo.json: `game` (id yang boleh dimain), `cerita`, `worksheet`, `tapak` (domain yang dibenarkan; kosong = mana-mana). Kemudian `python3 demo.py` (perlu terser) menghasilkan demo.html, yang tak dicommit.
- Kod game di luar senarai tidak dimasukkan langsung. Skrip akan beri AMARAN kalau ada kod game yang terpaksa ikut.
- demo.js: halang klik kanan, simpan, salin dan lihat kod. Ini hanya menyusahkan orang; kod dalam browser tak boleh dilindungi 100%.
- Senarai sekarang hanya contoh. Ikhwan akan beri senarai sebenar.
- Uji: `HT=demo.html node g_demo.mjs`.
- netlify.toml masih menaikkan game penuh (laman.html), bukan demo.

## Empat game misi (misi.js, gaung.js, kandang.js, najis.js, murni.js)
- `misi.js` ialah kerangka bersama: `EK.misi` (soal, papan, pergi, zon, tamat), `EK.ternak`, `EK.anjing`, `EK.babi`, `EK.satu`. Mesti dimuat sebelum bomba.js dan empat fail lain. Guna semula untuk game misi baru.
- `gg` Panjat Gaung (Darjah 4), 5 gaung: tambah, tolak, darab, bahagi, campur. Betul naik satu langkah, salah gelongsor dua langkah.
- `kd` Kemas Kandang (Darjah 1): mesin rumput, bina kandang, susun haiwan, kolam ikan.
- `nj` Asing Najis (Darjah 4): kutip haiwan (anjing dan babi tak boleh disentuh), kutip najis, sertu kasut, bersihkan surau. Ikut mazhab Syafi'i; kandungan BELUM disemak ustaz atau guru.
- `nn` Nilai Murni (Darjah 1): lintas jalan, buku cikgu, barang tercicir, kongsi bekal. Jangan guna id `nm` untuk game, sudah dipakai elemen DOM.
- Belum ada suara sendiri, guna klip umum. Belum diuji pada phone sebenar.
- Uji: `HT=dist.html TH=n node g_d.mjs <id> 780x360 105 9`.

## Butang berkilat dan ikon khas
- `kilat.css`: gaya semua butang, ikut `.butang-kilat` dalam repo laporan-pegawai-bertugas (`resources/css/app.css`). build.py dan demo.py masukkan di tempat `/*KILAT*/`, selepas gaya lain. Warna guna `--q1 --q2 --q3 --qb`. Butang baru: guna kelas sedia ada (`go`, `alt`, `ic`, `opts`), kilat masuk sendiri.
- `ikon-gambar/<id>.webp`: gambar ikon daripada ikhwan (kr, bs, po). ikon.py guna gambar ini ganti foto model. Buang bingkai putih dan latar hitam sebelum simpan.

## Prestasi telefon (28 Dis, aduan lag di iPhone)
Diukur dengan emulasi telefon sahaja, belum pada iPhone sebenar. Ukur semula: `MB=1 HT=dist.html node g_ukur.mjs <id game>`.
- `w3.js`: `HP` (pointer:coarse) = mod telefon. Bahan ringan (`G.ringan` dalam gaya.js), bayang dilukis selang satu bingkai.
- Mutu automatik `TJ=[2,2,1.75,1.5,1.25]`: langkah pertama buang kesan sahaja, ketajaman kekal. Jangan turun bawah 1.25. Tahap disimpan dalam localStorage `edukids-mutu` dan dicuba setahap lebih baik pada bukaan seterusnya.
- Memori GPU dibuang kecuali 3 tempat terakhir. Adegan lama dimuat semula sendiri bila dibuka. Audio dinyahkod disimpan 4 fail terakhir sahaja.
- Pulau darjah pada peta dibina bila perlu (`EK.home.semua()` bina semua, untuk penjana ikon).
- Kad main page ialah gambar siap (`kad.js`). Model kad berubah = jalankan `g_kad.mjs`.
- dt bingkai pertama pernah negatif dan membuat watak terbang pada peranti perlahan; kekalkan `Math.max(0, …)`.

## Ikon gambar Darjah 1
Gambar asal dalam `ikon-gambar/<id>.webp`, kemudian `ikon.py` jana `ikon.js` (senarai `EK.IKONG` = ikon yang sudah ada bingkai sendiri). Cari Barang (cb) belum ada gambar.
