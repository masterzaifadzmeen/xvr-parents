# XVR Parents

Dashboard ibu bapa Tingkatan 2 (batch EXAVIOUR 2026 - 2030), SBP Integrasi Rawang, sesi 2027.
HTML, CSS dan JavaScript biasa. Tiada framework, tiada build step.

## Struktur

| Fail | Fungsi |
|---|---|
| `index.html` | Dashboard: kiraan hari ke PB, peringatan yuran, dua butang |
| `kalendar/index.html` | Kalendar PB, lawatan, cuti dan hari lahir |
| `yuran/index.html` | Checklist peribadi yuran dan bajet |
| `data/kalendar.js` | Semua tarikh. **Ubah tarikh di sini sahaja** |
| `data/yuran.js` | Harga yuran dan butiran akaun |
| `gambar/` | Logo, ikon Home Screen dan gambar preview |

## Cuba di komputer sendiri

```
python3 -m http.server 8000
```

Kemudian buka http://localhost:8000

## Deploy

Setiap perubahan yang masuk ke `main` terus naik ke https://exaviour2630.web.app melalui GitHub Actions (`.github/workflows/deploy.yml`). Kunci disimpan dalam secret `FIREBASE_SERVICE_ACCOUNT`. Jangan sesekali letak kunci itu dalam repo.

## Peraturan kerja

1. Jangan ubah `main` terus. Buat branch baru, kemudian buka pull request.
2. Pull request perlu diluluskan sebelum masuk ke `main`, sebab `main` ialah page yang ibu bapa guna.
3. Perubahan nombor akaun dalam `data/yuran.js` mesti disertakan rujukan surat rasmi dan disemak dua orang.
4. Jangan letak nama murid, nombor telefon atau maklumat peribadi dalam repo ini. Sejarah Git kekal walaupun fail dipadam.

## Perkara penting dalam kod

- Catatan bayaran disimpan dalam `localStorage` telefon ibu bapa, kunci `yuran-t2-2027`. Jangan tukar kunci atau id yuran (`makan1`, `makan2`, `makan3`, `koperasi`, `majalah`, `pibg`, `pkkbt`), nanti catatan mereka hilang.
- Catatan terikat pada alamat website. Kalau alamat bertukar, catatan lama tidak ikut.
- Font: Alatsi. Warna: maroon `#6b1f2a`, emas `#e0a43a`, krim `#fbf7ef`, ungu hari lahir `#5b4080`.
- Paparan utama dirancang untuk skrin iPhone.

## Belum selesai

- [ ] Akaun dan bulan bayaran PKKBT
- [ ] Sahkan semua akaun, harga dan tarikh akhir untuk 2027 (data sekarang berdasarkan surat 2026)
- [ ] Masa dan tempat Sambutan Hari Lahir EXAVIOUR
