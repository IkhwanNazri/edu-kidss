# Gaya visual: keyword Ikhwan (25 Dis 2026)

Ikhwan nak rupa macam senarai ini, tapi disesuaikan untuk mobile dan ringan.
Status: diterapkan pada semua 64 game lewat `gaya.js` dan `w3.js`. Semuanya satu laluan lukis, tiada post-processing. Belum diuji pada phone sebenar.

| # | Keyword | Apa yang dibuat |
|---|---|---|
| 1 | Noise displacement | Betul: daun pokok digumpalkan sekali masa bina (`gumpal`); ombak dalam vertex shader |
| 2 | Procedural modeling | Betul: model dibina dengan kod (hutan `alam.js` guna gambar) |
| 3 | Instanced foliage | Betul: pokok, rumput, semak; goyang kena angin (`angin`) |
| 4 | PBR materials | Betul: MeshStandard dan MeshPhysical. Hutan guna Lambert supaya ringan |
| 5 | Shadow mapping | Betul: satu lampu berbayang |
| 6 | Water shader | Betul: `air`, dua lapis normal bergerak |
| 7 | Volumetric light | Tiruan: satah cahaya lutsinar (`sinar`) di luar dan tingkap bilik |
| 8 | Sky lighting | Betul: env map + HemisphereLight; langit ada cahaya matahari dan jerebu |
| 9 | Bloom + color grading | Grading betul dalam tone mapping; bloom tiruan (`glow`) |
| 10 | Procedural noise | Betul: tekstur noise dikongsi dari real.js |
| 11 | Normal mapping | Betul: tanah dan air |
| 12 | Ambient occlusion | Tiruan: gelap ikut arah normal + bayang sentuh. SSAO tidak dibuat (berat) |
| 13 | Roughness map | Betul: dari real.js |
| 14 | Soft directional shadows | Betul: PCFSoft, tepi dilebarkan |
| 15 | Subsurface scattering | Tiruan: tepi hangat pada bahan standard |
| 16 | Planar reflection | Tidak dibuat (lukis dua kali). Diganti env map + warna langit ikut sudut pada air |
| 17 | Water caustics | Tiruan: corak kaustik bergerak dalam bahan air |
| 18 | Fresnel rim light | Betul |
| 19 | Volumetric fog | Tiruan: fog biasa + jerebu di kaki langit |
| 20 | Emissive bloom | Tiruan: sprite cahaya pada matahari dan robot |
| 21 | ACES filmic tone mapping | Betul, warna dikekalkan ceria |
| 22 | Subdivision surface | Geometri licin sejak bina, bukan masa main |
| 23 | Walk cycle | Betul: badan condong dan pusing, kaki terangkat, kepala mengimbang |
| 24 | Fur shader | Betul: 5 lapis dalam satu draw call, haiwan 3D sahaja (haiwan bergambar 2.5D tidak perlu) |
| 25 | Soft shadow | Sama dengan 5 dan 14 |

Phone perlahan: `adapt` dalam w3.js buang bulu, glow dan sinar dulu (`EK.gaya.rendah()`), kemudian turunkan ketajaman 2 ke 1.5, matikan bayang, dan akhir sekali 1.25. Jangan benarkan bawah 1.25: ikhwan nampak kabur di phone.
Kelajuan (penglukis perisian, jumlah 65 skrin): kira-kira 3% lebih lambat daripada versi sebelum gaya.
