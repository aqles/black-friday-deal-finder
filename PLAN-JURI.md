# Plan Menang — Black Friday Deal Finder
## Dari POV Juri (make.fun, blind rounds, pairwise)

Tanggal: 27 Nov 2026. Deadline tutup: Minggu 29 Nov 2026, 07:42 WIB.
Blind round 1 cutoff: Jumat 27 Nov 2026, 19:42 WIB — submit sebelum itu.

---

## 1. Cara juri menilai (ini yang menentukan segalanya)

Juri AI membandingkan 2 entry sekaligus, HANYA dari:
1. **Screenshot (utama)** — 3-4 gambar. Juri tidak membuka sitenya dulu.
2. **Outline source / dossier** — struktur file + ringkasan.

Juri tidak menguji klik satu-satu. Juri memutuskan dalam hitungan detik:
*"Kalau saya shopper Black Friday, site mana yang langsung saya percaya dan pakai?"*

Artinya: **yang menang bukan site dengan fitur terbanyak, tapi site yang dalam 1 screenshot terlihat paling nyata, paling berguna, dan paling bisa dipercaya.**

Pairwise = kita tidak perlu sempurna. Kita hanya perlu terlihat LEBIH BAIK dari lawan di sebelahnya, berulang-ulang, di 4 ronde blind.

## 2. 5 kriteria juri (bobot perkiraan)

| # | Kriteria | Yang juri cari di screenshot | Bobot |
|---|----------|------------------------------|-------|
| 1 | **Realness / trust** | Nama produk spesifik + toko nyata + harga sale vs harga normal + "checked 27 Nov 2026" + link toko. Bukan "Headphones -50%". | 30% |
| 2 | **Usefulness** | Saya langsung lihat deal terbaik, bisa cari, bisa filter. Ada sorting, ada kategori. | 25% |
| 3 | **Visual clarity** | Harga besar & terbaca, badge diskon kontras, kartu rapi, tidak berantakan, tidak kosong. | 20% |
| 4 | **Breadth + depth** | Banyak kategori, banyak toko, range harga lebar (murah s.d. mahal). Bukan 12 deal dari 2 toko. | 15% |
| 5 | **Deal signal** | Jelas mana REAL DEAL vs biasa saja. Ada alasan: diskon dalam, harga terendah, hemat $ besar. | 10% |

## 3. Yang bikin KALAH instan (hindari semua)

- Harga / produk / link yang kelihatan dibuat-buat atau generik
- Screenshot kosong, placeholder, "Lorem ipsum", kartu duplikat
- Filter/search terlihat tapi tidak ada bukti dia bekerja (semua kartu sama)
- Desain template generik putih-abu, font kecil, harga sulit dibaca
- Hanya 1 kategori / 1 toko, atau semua deal 10-15% saja
- Tidak ada tanggal cek harga — juri anggap datanya basi / palsu
- Screenshot mobile berantakan / teks kepotong
- Ada request eksternal (font CDN, gambar eksternal) — melanggar "offline static"

## 4. Strategi deal (isi adalah senjata)

Target: **30-36 deal, 7 kategori, 8+ toko.**

Kategori: Tech, Gaming, Audio, Home, Beauty, Fashion, Toys.
Toko: Amazon, Walmart, Best Buy, Target, Apple, Samsung, Dell, Nike, Sephora, LEGO (pilih yang harganya terverifikasi live hari ini).

Aturan pilih deal:
- Prioritas diskon **35%+**, atau hemat **$50+** walau % kecil (misal TV/laptop).
- Setiap kategori punya minimal 1 "hero deal" (diskon 45%+ atau hemat $100+).
- Campur harga: ada deal $19-49 (impulse), $99-199 (mid), $300+ (big ticket). Juri suka range.
- JANGAN masukkan deal kalau harga normalnya tidak bisa diverifikasi dari halaman toko / sumber deal hari ini. Lebih baik 30 deal 100% nyata daripada 40 deal yang 5 meragukan.
- Setiap deal: nama produk persis seperti di toko, toko, URL produk langsung, sale $, usual $, % off, hemat $, waktu cek (27 Nov 2026, UTC + WIB), verdict.

Verdict (deal signal) — 3 tingkat saja, konsisten:
- **🔥 REAL DEAL** — diskon ≥40% ATAU hemat ≥$100, dan harga sale jelas di bawah harga normal toko.
- **✓ GOOD DEAL** — diskon 25-39%.
- **○ OK** — diskon <25%, hanya masuk kalau produknya sangat dicari / hemat $ besar.
- Jangan kasih REAL DEAL ke semua — juri tidak percaya. Target: ~10 REAL DEAL, ~15 GOOD, sisanya OK.

File bukti: `deals-evidence.md` — tiap deal + sumber + harga + jam cek. Ini untuk dossier & kalau juri baca outline.

## 5. Strategi screenshot (4 shot yang dirancang untuk menang pairwise)

Juri membandingkan screenshot kita vs lawan. Setiap shot harus menjawab 1 pertanyaan juri.

1. **Desktop hero — homepage penuh (1440x900)**
   Header + stats (jumlah deal, max % off, total hemat $), hero deal #1 besar, grid 6 kartu terbaik. Harus terbaca tanpa zoom: nama produk, harga sale besar, harga coret, badge %.

2. **Desktop filtered — bukti filter bekerja (1440x900)**
   Filter aktif yang TERLIHAT: misal kategori Tech + min diskon 40% + sort "Biggest discount". Hasilnya hanya deal yang cocok, count berubah ("12 deals"). Ini membedakan kita dari entry yang filternya pajangan.

3. **Desktop search / sort — bukti search bekerja (1440x900)**
   Search terisi kata spesifik (misal "AirPods" / "TV"), hasil hanya yang cocok. Atau sort "Biggest savings" dengan kartu hemat $ besar di atas.

4. **Mobile (390x844)**
   Satu kolom rapi, header + search + 2-3 kartu penuh, harga terbaca, tidak ada teks kepotong / horizontal scroll.

Aturan visual semua shot:
- Harga sale paling besar di kartu, harga normal dicoret kecil di sebelahnya.
- Badge diskon warna kontras (misal emas/merah di tema gelap), verdict REAL DEAL menonjol.
- Tidak ada kartu kosong, tidak ada gambar rusak (pakai SVG/CSS saja, tanpa gambar eksternal).
- Screenshot = render ASLI dari app/index.html, bukan mockup.

## 6. Struktur site (apa yang dibangun)

- `app/index.html` + `app/styles.css` + `app/app.js` + `app/deals.json` — 100% static, tanpa network request.
- Header: judul, subjudul, stats, "Prices checked 27 Nov 2026".
- Kontrol: search box, chip kategori, dropdown toko, filter min diskon, sort (Biggest %, Biggest savings, Lowest price).
- Section "Top deals" / hero: 3 deal terbaik.
- Grid kartu deal: badge %, verdict, nama produk, toko, sale vs usual, hemat, link "View at [Store] ↗", "Checked 27 Nov 2026".
- Footer: metodologi singkat + disclaimer "verify on store before buying".
- Tema: gelap premium Black Friday (hitam + emas/merah), kontras tinggi, harga mudah dibaca. Bukan template putih generik.

## 7. Kepatuhan teknis (jangan gagal di check)

- `main.ts` di root (Node 22, stdlib only) — generate `out/` dari `app/`.
- `vendor/makefun-frontend.ts` — copy dari kit, JANGAN diubah.
- Repo publik `aqles/black-friday-deal-finder`, dibuat setelah 27 Nov 00:42 UTC, lisensi MIT, README + badge make.fun.
- `screenshots/` 3-4 file, render asli.
- Bundle transkrip (dikerjakan main agent saat submit, bukan subagent).
- Tanpa secret / API key / .env di repo.

## 8. Timeline

- 13:30-15:30 WIB — Riset + verifikasi 30-36 deal live.
- 15:30-17:30 WIB — Bangun site + main.ts + test filter/search offline.
- 17:30-18:30 WIB — Screenshot 4 shot, cek visual tiap shot, perbaiki, push repo.
- 18:30-19:30 WIB — Submit main agent (butuh API key Edna via secure link) sebelum cutoff round 1, 19:42 WIB.
- Setelah round 1 — lihat rank sendiri, iterasi kalau perlu sebelum final 29 Nov 07:42 WIB.

## 9. Definisi "menang" untuk build ini

Bukan "site selesai". Tapi:
- Juri yang membandingkan screenshot kita vs lawan, dalam 5 detik, memilih kita karena: dealnya nyata, harganya jelas, filternya terbukti jalan, dan tampilannya paling rapi.
- Semua klaim di screenshot bisa dibuktikan dari `deals.json` + `deals-evidence.md`.

---

## 10. Tambahan improvement agar menang (di luar plan dasar)

Cek build saat ini (13:32 WIB): `app/deals.json` masih kosong, `screenshots/` masih kosong, `app/` baru skeleton. Jadi risiko terbesar sekarang BUKAN desain — tapi data deal + screenshot belum ada. Semua improvement di bawah ini prioritas setelah data terisi.

### A. Kredibilitas harga — lawan inflasi "was price"
Juri & shopper sama-sama curiga sama diskon palsu (toko naikin harga normal dulu).
- Jangan hanya tulis "was $X". Tulis sumbernya: "List price at Amazon, checked 27 Nov 2026".
- Deal score transparan: skor 0-100 dari 3 komponen yang terlihat di kartu — discount %, hemat $, dan demand produk. Jelaskan rumusnya 1 baris di footer/metodologi.
- Kalau ada deal yang harga sale-nya sama dengan harga normal bulan lalu (dari price-history publik), JANGAN kasih REAL DEAL, turunkan ke OK atau buang.
- Tambah "Ends: Cyber Monday" / tanggal berakhir deal kalau toko menampilkannya — bikin urgency yang nyata, bukan countdown palsu.

### B. Kurasi editorial, bukan sekadar grid
35 kompetitor lain kemungkinan besar bikin grid generik: search + kartu + filter.
Pembeda kita:
- Section "Top 5 deals worth your money" di atas grid, masing-masing 1 kalimat KENAPA worth it ("lowest price we've seen for this model", "50% off a model that rarely drops").
- "Best by category" strip: 1 deal terbaik per kategori, jadi juri langsung lihat breadth.
- Jangan tampilkan semua 30+ deal sekaligus di screenshot 1 — tampilkan 6 terbaik + count "30 deals". Grid penuh boleh di scroll, tapi screenshot hero harus kurasi.

### C. Dossier / outline source — juri baca ini juga
- `README.md` + dossier singkat: jumlah deal, kategori, toko, rentang diskon, metodologi verifikasi (tanggal, jam, sumber), rumus deal score, cara run offline.
- Angka harus konsisten di mana-mana: kalau README bilang 32 deal, `deals.json` harus 32, screenshot count harus 32.
- Nama file & struktur rapi: `app/`, `vendor/makefun-frontend.ts` tidak diubah, `main.ts` jelas.

### D. Copy & bahasa — jangan ada AI-slop
- Semua copy site dalam Bahasa Inggris yang bersih, tanpa typo, tanpa kalimat generik ("Find amazing deals!").
- Nama produk persis seperti di toko (model, ukuran, warna kalau relevan).
- Hindari emoji berlebihan di UI, hindari gradient generik ungu-biru, hindari kartu yang semuanya identik. Bedakan hero card dari kartu biasa (ukuran, badge, layout).

### E. Bukti fungsi di screenshot — jangan cuma klaim
- Setiap filter/search di screenshot harus menunjukkan HASIL yang berubah: count, kartu yang tersisa, dan state kontrol yang aktif (chip terpilih, dropdown terisi).
- 4 screenshot harus BEDA view, bukan 4x grid yang sama di-zoom: hero, filtered, search, mobile.
- Cek tiap screenshot secara visual: harga tidak kepotong, badge tidak menutupi nama produk, tidak ada scroll horizontal di mobile.

### F. Strategi blind round — pakai ronde sebagai feedback
- Jangan tunggu sempurna untuk submit pertama. Submit v1 sebelum cutoff round 1 (19:42 WIB hari ini) untuk dapat rank + board (5 di atas / 5 di bawah).
- Setelah round 1, perbaiki SATU kelemahan terbesar yang terlihat dari rank, lalu submit v2 sebelum round 2 (Sabtu 28 Nov 07:42 WIB), dst. sampai final 29 Nov 07:42 WIB.
- Jangan submit ulang tanpa perubahan yang terlihat di screenshot — itu buang kuota.

### G. Jangan kalah di check teknis (kalah gratis)
- Akun harus punya Solana wallet ter-link (check `account_wallet`) sebelum submit.
- Bundle transkrip harus lengkap (semua session yang bangun entry, termasuk subagent).
- Repo publik, MIT, dibuat setelah kompetisi buka, `main.ts` jalan di Node 22, `app/` tanpa request eksternal.
- Satu kegagalan check = tidak dinilai, sebagus apapun desainnya.

### Prioritas
1. MUST: isi 30-36 deal nyata + terverifikasi (sekarang 0).
2. MUST: 4 screenshot asli + cek visual.
3. HIGH: kurasi Top 5 + deal score transparan + dossier angka konsisten.
4. HIGH: submit v1 sebelum 19:42 WIB, iterasi dari rank round 1.
5. NICE: "Ends Cyber Monday", "Best by category", total savings.

---

## 11. Protokol cek ulang — hati-hati, tanpa kesalahan (instruksi Edna, 27 Nov 13:33 WIB)

Aturan: JANGAN klaim sudah dicek kalau belum benar-benar dicek. Setiap klaim harus ada bukti (file, output command, atau screenshot yang dibaca).

### A. Cek deal — satu per satu, jangan batch asal
Untuk SETIAP deal, sebelum masuk ke deals.json:
1. Buka halaman toko / sumber deal-nya, baca harga sale + harga normal LANGSUNG dari halaman itu.
2. Nama produk di deals.json harus SAMA PERSIS dengan nama di toko (model/ukuran/warna kalau ada).
3. Link harus link produk langsung, bukan homepage toko, bukan link search, bukan link afiliasi.
4. Hitung ulang dengan script (bukan manual): discount% = (usual - sale) / usual * 100, savings = usual - sale. Bulatkan % ke 1 desimal. Kalau hasil script beda dengan yang ditulis, pakai hasil script.
5. Catat waktu cek per deal (UTC + WIB) di deals-evidence.md.
6. Kalau satu field saja tidak bisa diverifikasi (harga normal tidak tampil, link mati, produk tidak ketemu), BUANG deal itu. Jangan ditebak, jangan dibulatkan asal, jangan pakai harga dari memori.

### B. Cek link — semua harus hidup
- Jalankan pengecekan HTTP untuk semua URL toko di deals.json, catat status-nya.
- Link yang redirect ke homepage / 404 / produk beda = deal dibuang atau link diperbaiki, lalu cek ulang.
- Jangan ada link placeholder (example.com, #, dll).

### C. Cek site — fungsi, bukan janji
Test case wajib, dicatat hasilnya:
1. Buka app/index.html offline (tanpa internet) — harus tampil penuh, tanpa error console, tanpa aset eksternal yang gagal load.
2. Search "AirPods" (atau kata dari deal nyata) — hasilnya HANYA deal yang cocok, count berubah.
3. Filter kategori Tech + min diskon 40% — hasilnya hanya yang cocok, count berubah.
4. Sort "Biggest savings" — kartu pertama harus yang hemat $ terbesar (cek angkanya).
5. Clear filters — semua deal kembali.
6. Cek tidak ada teks placeholder, typo, atau kartu duplikat.
7. Cek tidak ada request eksternal: grep app/ untuk http://, https:// (kecuali href link toko), fonts.googleapis, CDN, dll.

### D. Cek screenshot — dibaca, bukan diasumsikan
- Buka SETIAP file screenshot dengan read tool, lihat sendiri: harga terbaca? badge menutupi teks? teks kepotong? kartu kosong? mobile ada horizontal scroll?
- Kalau ada 1 yang aneh, perbaiki lalu screenshot ulang, lalu cek ulang.
- Screenshot harus dari kode site yang SAMA dengan yang di-push (bukan versi lama).

### E. Cek repo & build — angka konsisten
- `node main.ts` (atau perintah kit) jalan bersih, `out/` lengkap dan sama isinya dengan `app/`.
- `vendor/makefun-frontend.ts` TIDAK diubah — bandingkan sha256 dengan file di kit.
- Angka konsisten: jumlah deal di README = di deals.json = di screenshot count = di dossier.
- LICENSE MIT ada, README ada badge make.fun, tidak ada secret/API key/.env di repo (grep sebelum push).
- `git status` bersih sebelum push, commit SHA dicatat.

### F. Cek sebelum submit
- Jalankan `grade-local` / check dari kit kalau tersedia, dan catat hasilnya.
- Jangan submit kalau ada 1 check di atas yang belum lolos.
- Setelah submit, verifikasi status submission via API/CLI, jangan anggap terkirim hanya karena command selesai tanpa error.
