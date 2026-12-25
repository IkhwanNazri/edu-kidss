# Gaya visual: keyword Ikhwan (25 Dis 2026)

Ikhwan nak rupa macam senarai ini, tapi disesuaikan untuk mobile dan ringan.
Status: rujukan sahaja, belum diterapkan pada game. Lajur "Versi ringan" ialah cadangan Claude, belum diuji.

| # | Keyword | Versi ringan untuk mobile |
|---|---|---|
| 1 | Noise displacement | Gerakkan vertex sekali masa bina, atau sin mudah dalam vertex shader |
| 2 | Procedural modeling | Bina model dengan kod, kongsi geometri |
| 3 | Instanced foliage | InstancedMesh (dah ada: EK.pokokI, EK.rumputI) |
| 4 | PBR materials | MeshStandardMaterial; MeshPhysicalMaterial untuk objek utama sahaja |
| 5 | Shadow mapping | Satu lampu berbayang, peta 1024 ke 1536 |
| 6 | Water shader | Satu satah, dua lapis normal bergerak, tanpa render tambahan |
| 7 | Volumetric light | Kon lutsinar bergradien (cara Teater Bayang) |
| 8 | Sky lighting | Env map sedia ada + HemisphereLight |
| 9 | Bloom + color grading | Sprite cahaya aditif; warna diubah dalam tone mapping, elak post-processing |
| 10 | Procedural noise | Tekstur noise kecil dijana sekali dan dikongsi |
| 11 | Normal mapping | Tekstur 256 berulang, untuk permukaan besar |
| 12 | Ambient occlusion | Bayang sentuh V.blob atau warna vertex, bukan SSAO |
| 13 | Roughness map | Kongsi tekstur noise yang sama |
| 14 | Soft directional shadows | DirectionalLight + PCFSoft (dah ada) |
| 15 | Subsurface scattering | Tipu dengan cahaya tepi hangat pada kulit dan daun |
| 16 | Planar reflection | Env map; pantulan sebenar hanya jika satu objek dan resolusi rendah |
| 17 | Water caustics | Tekstur kaustik bergerak di dasar air |
| 18 | Fresnel rim light | Beberapa baris dalam onBeforeCompile |
| 19 | Volumetric fog | Fog biasa + beberapa satah kabus lutsinar |
| 20 | Emissive bloom | Bahan emissive + sprite cahaya di belakang |
| 21 | ACES filmic tone mapping | Bandingkan dengan tone mapping sendiri dalam w3.js dulu |
| 22 | Subdivision surface | Geometri licin sejak bina, bukan masa main |
| 23 | Walk cycle | Ayunan kaki dan tangan (dah ada dalam dunia.js), boleh diperhalus |
| 24 | Fur shader | 6 ke 8 lapis shell, haiwan utama sahaja |
| 25 | Soft shadow | Sama tetapan dengan 5 dan 14 |

Bila terapkan: cuba pada satu game dulu, ukur FPS pada phone sebenar, kemudian baru sebar. Kekalkan penurunan kualiti automatik (`adapt` dalam w3.js).
